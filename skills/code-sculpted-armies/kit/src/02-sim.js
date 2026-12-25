var roadW=128;  var Da = [12, 32, 53, 75, 96, 116], Le = (i, e) => Math.floor(e) * roadW + Math.floor(i), gi = (i, e, t = roadW) => i >= 0 && e >= 0 && i < roadW && e < t, Ie = (i, e, t) => Math.max(e, Math.min(i, t)), yn = (i, e) => i * i + e * e, $ = (i, e) => yn(i.x - e.x, i.z - e.z), ji = (i) => () => (i = Math.imul(1664525, i) + 1013904223 >>> 0, i / 4294967296), Hn = (i, e = roadW) => e / 2 + 3.65 * Math.sin((i - roadW/2) * 0.235) + 0.32 * Math.sin((i - roadW/2) * 0.56), Fa = (i, e, t = roadW) => Da.find((n) => Math.abs(i - n) < 2 && Math.abs(e - Hn(n, t)) < 3.12);
  var _n = (i, e) => 0.48 * Math.sin(i * 0.44 + e * 0.13) + 0.28 * Math.cos(e * 0.67 - i * 0.1) + 0.24 * Math.sin(0.98 * i + 0.71 * e);
  function tn(i, e) {
    return Math.round(i - e / 2) + e / 2;
  }
  function Vt(i, e) {
    let t = (e.size || 0) / 2;
    return Math.hypot(Math.max(0, Math.abs(i.x - e.x) - t), Math.max(0, Math.abs(i.z - e.z) - t));
  }
  function NA(i, e, t, n) {
    let s = Math.ceil(Math.max(Math.abs(i - t), Math.abs(e - n)) * 4), r = [];
    for (let o = 0; o <= s; o++) r.push({ x: i + (t - i) * (o / (s || 1)), z: e + (n - e) * (o / (s || 1)) });
    return r;
  }
  function UA(i, e, t, n) {
    let s = Math.abs(t - i) < Math.abs(n - e), r = Math.round(Math.abs(s ? n - e : t - i)), o = Math.sign(s ? n - e : t - i);
    return Array.from({ length: r + 1 }, (a, f) => ({ x: i + (s ? 0 : f * o), z: e + (s ? f * o : 0), rot: s ? 1 : 0 }));
  }
  function zA(i, e) {
    if(i.outpost!=null&&e<4)return {x:i.x+(e%2? .91:-.91),z:i.z+(e<2?-.88:.88)};return i.kind === "tower" && e >= 4 ? { x: i.x + [-1.02, 1.02, -0.1, 0.1][e - 4], z: i.z + (e === 6 ? -1.02 : e === 7 ? 1.02 : 0) } : i.kind === "tower" ? { x: i.x + (e % 2 - 0.5) * 1.3, z: i.z + (e < 2 ? -0.65 : 0.65) } : i.kind === "keep" && e >= 12 ? { x: i.x + (e % 2 ? 1.79 : -1.79), z: i.z + 0.68 } : i.kind === "keep" && e >= 8 ? { x: i.x + (e % 2 ? 0.71 : -0.71), z: i.z + (e < 10 ? 1.74 : -1.74) } : i.kind === "keep" && e >= 6 ? { x: i.x + (e === 6 ? -1.02 : 1.02), z: i.z } : i.kind === "keep" ? { x: i.x + (e % 3 - 1) * 1.42, z: i.z + (e < 3 ? -1.42 : 1.42) } : { x: i.x, z: i.z };
  }
  var FA = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]], La = class {
    constructor(e, t = []) {
      this.alliances = t, this.grid = e, this.height = e.length / roadW, this.occ = new Array(this.grid.length), this.g = new Float64Array(this.grid.length), this.parent = new Int32Array(this.grid.length), this.visited = new Int32Array(e.length), this.shoulders = new Uint8Array(e.length), this.generation = 0, this.flood = e.length>65535?new Uint32Array(e.length):new Uint16Array(e.length), this.heap = [], this.priority = [], this.hazards = /* @__PURE__ */ new WeakMap();
    }
    friendly(e, t) {
      return e === t || this.alliances[e] !== void 0 && this.alliances[e] === this.alliances[t];
    }
    mark(e, t = false) {
      this.regions = [], this.enclosed = void 0, this.breachable = void 0;
      for (let n = e.x - e.size / 2; n < e.x + e.size / 2; n++) for (let s = e.z - e.size / 2; s < e.z + e.size / 2; s++) this.occ[Le(n, s)] = t ? null : e;
    }
    region(e, t) {
      this.regions || (this.regions = []);
      let n = this.alliances[t] ?? t;
      this.regions[n] || (this.regions[n] = this.grid.length>65535?new Uint32Array(this.grid.length):new Uint16Array(this.grid.length));
      let s = this.regions[n], r = Le(e.x, e.z);
      if (!this.pass(e.x, e.z, t)) return 0;
      if (s[r]) return s[r];
      let o = this.flood, a = r + 1;
      o[0] = r;
      let f = 1;
      for (s[r] = a; f; ) {
        let c = o[--f], d = c % roadW, u = c + 1, l = c - 1, h = c - roadW, p = c + roadW;
        d < (roadW-1) && !s[u] && this.walkable(u, t) && (s[u] = a, o[f++] = u), d > 0 && !s[l] && this.walkable(l, t) && (s[l] = a, o[f++] = l), h >= 0 && !s[h] && this.walkable(h, t) && (s[h] = a, o[f++] = h), p < s.length && !s[p] && this.walkable(p, t) && (s[p] = a, o[f++] = p);
      }
      return a;
    }
    // One flood per alliance in which hostile buildings count as open, so a march to a place nobody can reach ends at once.
    breachRegion(cell, team) {
      const a = this.alliances[team] ?? team, all = this.breachable ??= [];
      const f = all[a] ??= new Int32Array(this.grid.length), stack = this.flood;
      if (f[cell]) return f[cell];
      const open = (j) => { if (this.walkable(j, team)) return true; const b = this.occ[j]; return b?.type === "building" && !this.friendly(b.team, team) };
      if (!open(cell)) return 0;
      let n = 1; stack[0] = cell; f[cell] = cell + 1;
      while (n) { const j = stack[--n], x = j % roadW;
        for (const k of [x < roadW - 1 ? j + 1 : -1, x > 0 ? j - 1 : -1, j - roadW, j + roadW]) if (k >= 0 && k < f.length && !f[k] && open(k)) { f[k] = cell + 1; stack[n++] = k } }
      return f[cell];
    }
    accessible(e, t, n) {
      let s = (e.size || 0) / 2;
      for (let r = Math.floor(e.x - s - 1); r <= Math.floor(e.x + s); r++) for (let o = Math.floor(e.z - s - 1); o <= Math.floor(e.z + s); o++) if (gi(r, o, this.height) && this.region({ x: r, z: o }, t) === n) return true;
      return false;
    }
    pass(e, t, n) {
      return gi(e, t, this.height) ? this.walkable(Le(e, t), n) : false;
    }
    walkable(e, t) {
      let n = this.occ[e];
      return this.grid[e] !== 1 && this.grid[e] !== 3 && (!n || n.kind === "farm" || n.kind === "gate" && this.friendly(n.team, t));
    }
    watchSpace({ x: e, z: t }, n) {
      return !this.occ[Le(e, t)] && this.pass(e - 0.96, t, n) && this.pass(e + 0.96, t, n) && this.pass(e, t - 0.96, n) && this.pass(e, t + 0.96, n);
    }
    fits(e, t, n, s) {
      if (!this.pass(e - s, t - s, n)) return false;
      let r = Math.floor(e + s) !== Math.floor(e - s);
      return r && !this.pass(e + s, t - s, n) ? false : Math.floor(t + s) === Math.floor(t - s) ? true : this.pass(e - s, t + s, n) && (!r || this.pass(e + s, t + s, n));
    }
    footing(e, t, n) {
      if (!this.pass(e.x, e.z, t)) return null;
      if (this.fits(e.x, e.z, t, n)) return { x: e.x, z: e.z };
      let s = Math.floor(e.x), r = Math.floor(e.z), o = Ie(e.x, s + n + 1e-4, s + 1 - n - 1e-4), a = Ie(e.z, r + n + 1e-4, r + 1 - n - 1e-4);
      return this.fits(o, e.z, t, n) ? { x: o, z: e.z } : this.fits(e.x, a, t, n) ? { x: e.x, z: a } : { x: o, z: a };
    }
    slide(e, t, n, s) {
      let { x: r, z: o, team: a } = e, f = r + t, c = o + n;
      !this.fits(f, c, a, s) && (this.fits(f, o, a, s) || (f = t > 0 ? Math.floor(f + s) - s - 1e-4 : Math.ceil(f - s) + s + 1e-4), this.fits(f, c, a, s) || (c = n > 0 ? Math.floor(c + s) - s - 1e-4 : Math.ceil(c - s) + s + 1e-4), !this.fits(f, c, a, s)) || (e.x = f, e.z = c);
    }
    wide(e, t, n, s) {
      if (!s) return this.clear(e, t, n);
      if (!this.fits(t.x, t.z, n, s)) return false;
      for (let r = 0; r < 4; r++) {
        let o = r & 1 ? s : -s, a = r & 2 ? s : -s;
        if (!this.clear({ x: e.x + o, z: e.z + a }, { x: t.x + o, z: t.z + a }, n)) return false;
      }
      return true;
    }
    clear(e, t, n) {
      if (!gi(e.x, e.z, this.height) || !this.pass(t.x, t.z, n)) return false;
      let s = Math.floor(t.x), r = Math.floor(t.z), o = Math.floor(e.x), a = Math.floor(e.z);
      if (o === s && a === r) return true;
      let f = Math.sign(t.x - e.x), c = Math.sign(t.z - e.z), d = 1 / Math.abs(t.x - e.x), u = 1 / Math.abs(t.z - e.z), l = f === 0 ? 1 / 0 : (f > 0 ? o + 1 - e.x : e.x - o) * d, h = c === 0 ? 1 / 0 : (c > 0 ? a + 1 - e.z : e.z - a) * u;
      for (; o !== s || a !== r; ) {
        if (a === r || o !== s && l < h - 1e-10) o += f, l += d;
        else if (o === s || h < l - 1e-10) a += c, h += u;
        else {
          if (!this.pass(o + f, a, n) || !this.pass(o, a + c, n)) return false;
          o += f, a += c, l += d, h += u;
        }
        if (!this.pass(o, a, n)) return false;
      }
      return true;
    }
    open(e, t, n = 10, s = () => true) {
      if (this.pass(e.x, e.z, t) && s(e)) return { x: e.x, z: e.z };
      for (let r = 1; r <= n; r++) {
        let o = 1 / 0, a = null;
        for (let f = -r; f <= r; f++) for (let c = -r; c <= r; c++) {
          if (Math.max(Math.abs(f), Math.abs(c)) !== r) continue;
          let d = { x: Math.floor(e.x) + f + 0.5, z: Math.floor(e.z) + c + 0.5 };
          if (!this.pass(d.x, d.z, t) || !s(d)) continue;
          let u = $(d, e);
          u < o && (o = u, a = d);
        }
        if (a) return a;
      }
      return null;
    }
    push(e, t) {
      let n = this.heap, s = this.priority, r = n.length;
      for (; r > 0; ) {
        let o = r - 1 >> 1;
        if (s[o] <= t) break;
        n[r] = n[o], s[r] = s[o], r = o;
      }
      n[r] = e, s[r] = t;
    }
    pop() {
      let e = this.heap, t = this.priority, n = e[0], s = e.pop(), r = t[e.length], o = 0;
      for (; o * 2 + 1 < e.length; ) {
        let a = o * 2 + 1;
        if (a + 1 < e.length && t[a + 1] < t[a] && a++, t[a] >= r) break;
        e[o] = e[a], t[o] = t[a], o = a;
      }
      return e.length && (e[o] = s, t[o] = r), n;
    }
    danger(e) {
      let t = Object.values(e);
      if (!t.length) return null;
      let n = this.hazards.get(e);
      if (n && t.length === n.list.length && t.every((r, o) => r.x === n.list[o].x && r.z === n.list[o].z && r.radius === n.list[o].radius)) return n.field;
      let s = n?.field || new Uint8Array(this.grid.length);
      s.fill(0);
      for (let r of t) {
        let o = r.radius;
        for (let a = Math.max(0, Math.ceil(r.z - o)); a <= r.z + o && a < this.height; a++) for (let f = Math.max(0, Math.ceil(r.x - o)); f <= r.x + o && f < roadW; f++) yn(f - r.x, a - r.z) < o * o && s[a * roadW + f]++;
      }
      return this.hazards.set(e, { list: t, field: s }), s;
    }
    exposed(e, t, n) {
      let s = t.x - e.x, r = t.z - e.z, o = s * s + r * r || 1;
      for (let a of this.hazards.get(n).list) {
        let f = Ie(((a.x - e.x) * s + (a.z - e.z) * r) / o, 0, 1);
        if (yn(a.x - e.x - f * s, a.z - e.z - f * r) < (a.radius + 1) ** 2) return true;
      }
      return false;
    }
    route(e, t, n, s, r = false, o = null, a = 0, f = false, c = null) {
      let d = o ? this.danger(o) : null, { g: u, parent: l, visited: h, heap: p } = this, A = Le(e.x, e.z);
      if (!gi(e.x, e.z, this.height) || !gi(t.x, t.z, this.height)) return null;
      let m = Math.max(0.01, n), x = (t.size || 0) / 2, b = (k, L) => Math.sqrt(yn(Math.max(0, Math.abs(k - t.x) - x), Math.max(0, Math.abs(L - t.z) - x)));
      if (b(e.x, e.z) <= m) return [];
      if (!x && !c && (!d || !this.exposed(e, t, o)) && this.wide(e, t, s, a) && (!f || this.wide(e, t, s, 0.92))) return [{ x: t.x, z: t.z }];
      let w = !x && this.pass(t.x, t.z, s);
      if (!x && !w && m < 0.5) return null;
      let y = Le(t.x, t.z), g = this.alliances[s] ?? s, T = this.regions?.[g], v = r && w && m < 0.5 && this.enclosed?.[g];
      if (r && w && m < 0.5 && !c && this.breachRegion(A, s) !== this.breachRegion(y, s)) return null;
      if (v && v[A] && !v[y] || !r && w && m < 0.5 && T?.[A] && T[y] !== T[A]) return null;
      this.generation >= 2147483646 && (h.fill(0), this.generation = 0);
      let S = ++this.generation;
      p.length = 0, h[A] = S, u[A] = 0, this.push(A, 0);
      let I = -1;
      for (; p.length; ) {
        let k = this.pop();
        if (h[k] === -S) continue;
        h[k] = -S;
        let L = k % roadW, F = k / roadW | 0;
        if (w && k === y || b(L + 0.5, F + 0.5) <= Math.max(m, x ? 0.51 : 0) && this.pass(L, F, s)) {
          I = k;
          break;
        }
        for (let [D, U] of FA) {
          let H = L + D, q = F + U, Y = q * roadW + H;
          if (!gi(H, q, this.height) || h[Y] === -S || c?.has(Y)) continue;
          if(h[Y]===S && u[k]+(D&&U?1.4142:1)>=u[Y])continue
          let X = this.walkable(Y, s), se = this.occ[Y];
          if (!X && !(r && se?.type === "building" && !this.friendly(se.team, s)) || D && U && (!this.walkable(Y - D, s) || !this.walkable(k + D, s) || c?.has(Y - D) || c?.has(k + D))) continue;
          let le = u[k] + (D && U ? 1.4142 : 1) + (X ? 0 : 4 + se.hp / 125);
          if (d && (le += d[Y] * 3.4), f) {
            if (h[Y] !== S) {
              let ye = 0;
              for (let [Pe, _] of FA) (!gi(H + Pe, q + _, this.height) || !this.walkable(Y + Pe + _ * roadW, s)) && (ye += Pe && _ ? 1 : 2);
              this.shoulders[Y] = ye;
            }
            le += this.shoulders[Y] * 0.19;
          }
          h[Y] === S && le >= u[Y] || (h[Y] = S, u[Y] = le, l[Y] = k, this.push(Y, le + b(H + 0.5, q + 0.5) * 1.008));
        }
      }
      if (I === -1) {
        if (r && !c && w && m < 0.5 && this.walkable(A, s)) {
          this.enclosed ??= [];
          let k = this.enclosed[g] ??= new Uint8Array(h.length);
          for (let L = 0; L < h.length; L++) k[L] = h[L] === -S;
        }
        return null;
      }
      let P = [];
      for (let k = I; k !== A; k = l[k]) {
        let L = k % roadW + 0.5, F = (k / roadW | 0) + 0.5;
        P.push({ x: L, z: F, block: this.pass(L, F, s) ? 0 : this.occ[k]?.id });
      }
      return P.reverse(), w && I === Le(t.x, t.z) ? (P.length && P.pop(), P.push({ x: t.x, z: t.z })) : P.length || P.push({ x: I % roadW + 0.5, z: (I / roadW | 0) + 0.5 }), P;
    }
  };
  var Wn = { river: { name: "Silverwater", about: "Hold six timber bridges across a winding river." }, woods: { name: "Amberwood", about: "Cut new routes through dense autumn woods." }, ridge: { name: "Crown Pass", about: "Guard five passes through a snowy mountain spine." }, mere: { name: "Mirror Mere", about: "Race around opposite shores of a wide blue lake." }, oasis: { name: "Sunspire Oasis", about: "Two palm lagoons flank a gold-rich desert crossing." }, fjord: { name: "Frostsound", about: "Two icy inlets narrow to a single land bridge." }, bloom: { name: "Orchard Vale", about: "Open blossom meadows favor mounted flanking runs." }, caldera: { name: "Ashen Crown", about: "Four entrances lead to the mineral-rich crater." } }, Na = 128 / 2, Ff = (i, e, t, n) => i.some((s) => yn(e - s.x, t - s.z) < n * n), OA = [14, 39, 64, 89, 114];
  function Xo(i,e,t=roadW>128?roadW:e.some(n=>n.z>=128)?256:128){
    if(roadW===224||roadW===288){
      const w=roadW,scale=w/128,originalHeight=t/scale;
      let base;
      try{roadUse(128);base=Xo(i,e.map(h=>({...h,x:h.x/scale,z:h.z/scale})),originalHeight)}
      finally{roadUse(w)}
      const expanded=new Uint8Array(w*t);
      for(let z=0;z<t;z++)for(let x=0;x<w;x++)
        expanded[z*w+x]=base[Math.floor((z+.5)/scale)*128+Math.floor((x+.5)/scale)];
      return expanded;
    }
    let n = new Uint8Array(roadW * t), s = e.length < 4 ? 12 : 19;
    for (let r = 0.5; r < t; r++) for (let o = 0.5; o < roadW; o++) {
      if (Ff(e, o, r, 14.8) || i !== "river" && e.some((p) => Math.abs(o - p.x - 14 * p.sign) < 2.5 && Math.abs(r - p.z + 2 * p.sign) < 5)) continue;
      let a = Le(o, r), f = o - Na, c = r - t / 2, d = Math.abs(f), u = Math.abs(c), l = Math.hypot(f, c), h = _n(d, u) + 0.4 * Math.sin(d * 0.27 - u * 0.19);
      switch (i) {
        case "river":
          Fa(o, r, t) ? n[a] = 2 : Math.abs(r - Hn(o, t)) < 1.62 && (n[a] = 1);
          break;
        case "ridge":
          Math.abs(c - 3.6 * Math.sin(f * 0.18)) < 3.8 + h * 1.65 && !OA.some((p) => Math.abs(o - p) < (p === Na ? 4 : 3)) && (n[a] = 3);
          break;
        case "mere":
          Math.hypot(f * 0.86, c * 1.1) < 17 + h * 1.5 + Math.sin(f * 0.28) * Math.sin(c * 0.22) * 2 && (n[a] = 1);
          break;
        case "oasis":
          Math.hypot((f - Math.sign(c) * 13) * 0.84, (u - 9) * 1.04) < 7.9 + h ? n[a] = 1 : Math.hypot((f + Math.sign(c) * 20) * 0.63, u - 12) < 4 + h * 1.3 && (n[a] = 3);
          break;
        case "fjord":
          d > 6 + h && Math.abs(c - 2.6 * Math.sin(0.22 * f)) < 2.4 + d * 0.17 + h * 2 && (n[a] = 1);
          break;
        case "caldera":
          Math.abs(l - s) < s * 0.19 + h && Math.min(d, u) > 3.3 && (n[a] = 3);
          break;
        case "woods":
          Math.hypot(d - 13, u - 13) < 2.4 + h && (n[a] = 3);
          break;
      }
      if (t > roadW && !n[a] && u > 25 && i !== "bloom") {
        let p = f * Math.sign(c);
        Math.hypot((p - 15) * 0.72, u - 47) < 5.8 + h * 1.6 && (n[a] = ["river", "mere", "fjord", "oasis"].includes(i) ? 1 : 3), Math.hypot((p + 25) * 0.7, u - 58) < 4.4 + h && (n[a] = i === "mere" ? 1 : 3), Math.hypot((p - 54) * 0.64, u - 36) < 5 + h && (n[a] = i === "fjord" ? 1 : 3);
      }
      !n[a] && (d > Na - 2 || u > t / 2 - 2) && h > 0.12 && (n[a] = 3);
    }
    return n;
  }
  function K0(i, e, t = Xo(i, e), n = []) {
    let s = t.length / roadW, r = s / 2, o = [], a = t.slice(), f = (h, p, A) => {
      let m = NA(h.x, h.z, p.x, p.z);
      for (let x = 0; x < m.length; x++) {
        let b = m[x];
        if (m.length > 32) {
          let w = x / (m.length - 1), y = Math.sin(Math.PI * w) * Math.sin(x * 0.081 + h.x * 0.27 + h.z * 0.19) * 2.8 / m.length, g = b.x + (p.z - h.z) * y, T = b.z - (p.x - h.x) * y;
          gi(g, T, s) && !a[Le(g, T)] && (b.x = g, b.z = T);
        }
        o.push({ x: b.x, z: b.z, radius: A });
      }
    };
    for (let h = 0.5; h < s; h++) for (let p = 0.5; p < roadW; p++) Ff(e, p, h, 15.3) && (a[Le(p, h)] = 3);
    let c = new La(a), wrLegs = [];
    function d(h, p, A) {
      let m = c.route(h, p, 0.1, 0), from = h, at = o.length;
      if (m) for (let x of m) f(h, x, A), h = x;
      m && wrLegs.push([from, p, o.slice(at)]);
    }
    let u = [];
    if (i === "river" || i === "ridge") {
      let h;
      for (let p of i === "river" ? Da : OA) {
        let A = i === "river" ? Hn(p, s) : r + 3.6 * Math.sin((p - Na) * 0.18), m = [-1, 1].map((x) => c.open({ x: p, z: A + 6 * x }, 0));
        if (d(m[0], m[1], 0.86), h) for (let x = 0; x < 2; x++) d(m[x], h[x], 0.44);
        h = m, u.push(...m);
      }
    } else if (i === "mere") {
      for (let h = 0; h < 24; h++) {
        let p = h * Math.PI / 12;
        u.push(c.open({ x: 64 + 24 * Math.cos(p), z: r + 20.5 * Math.sin(p) }, 0));
      }
      for (let h = 0; h < u.length; h++) d(u[h], u[(h + 1) % u.length], 0.55);
    } else u.push({ x: 64.5, z: r + 0.5 });
    let l = (h, p) => p.reduce((A, m) => yn(h.x - A.x, h.z - A.z) < yn(h.x - m.x, h.z - m.z) ? A : m);
    for (let h of n) {
      let p = { x: h.x, z: h.z + h.size / 2 + 2 };
      d(p, l(p, u), 0.67), f({ x: h.x - 3.25, z: p.z }, { x: h.x + 3.25, z: p.z }, 0.92), u.push(p);
    }
    for (let h of e) {
      let p = (x, b) => ({ x: h.x + h.sign * x, z: h.z + h.sign * b });
      for (let [x, b, w, y, g] of [[3, -0.5, 15.5, -0.5, 0.87], [-3.6, 3.7, 4, 3.7, 0.81], [-3.6, 3.7, -3.6, -4.3, 0.68], [-3.6, -4.3, -7.5, -4.3, 0.65], [-3.6, 3.7, -7, 3, 0.56], [3.7, 3.7, 3.7, -4.5, 0.67], [3.7, -2.5, 9.2, -2.5, 0.52], [0, 3.7, -0.5, 8, 0.45], [-3.6, 3.7, -5.2, 5.4, 0.41]]) f(p(x, b), p(w, y), g);
      let A = p(15.5, -0.5), m = l(A, u);
      d(A, m, 0.62);
    }
    return wrKeepRoads(t, o, wrLegs);
  }
  function Nf(i, e, t, n, s, r = []) {
    let o = t.length / roadW, a = ji(e + 317), f = t.slice();
    for (let l of K0(i, s, t, r)) {
      let h = l.radius + 0.83;
      for (let p = Math.floor(l.z - h) + 0.5; p < l.z + h; p++) for (let A = Math.floor(l.x - h) + 0.5; A < l.x + h; A++) gi(A, p, o) && yn(A - l.x, p - l.z) < h * h && (f[Le(A, p)] = 1);
    }
    function c(l, h, p, A) {
if(roadW===248&&crossClear(l,h))return;if(roadW===192 && ([32,96,160].some(x=>Math.abs(x-l)<6&&Math.abs(h-96)<15)||Math.abs(h-96)<5&&Math.abs(l-96)<73))return;      !gi(l, h, o) || f[Le(l, h)] || (f[Le(l, h)] = 1, n(l, h, p, Math.ceil(A * 0.5)));
    }
    for (let l of s) {
      let h = (p, A, m, x) => c(l.x + p * l.sign, l.z + A * l.sign, m, x);
      for (let [p, A] of [[-12.5, -5.5], [-11.5, -4.5], [-12.5, -3.5], [-12.5, -1.5], [-11.5, -0.5], [-12.5, 0.5], [-11.5, 1.5], [-12.5, 2.5], [-11.5, 3.5], [-12.5, 4.5], [-11.5, 5.5], [-10.5, 6.5], [-5.5, 11.5], [-4.5, 11.5], [-3.5, 10.5], [-1.5, 11.5], [0.5, 11.5], [1.5, 10.5], [2.5, 11.5], [4.5, 11.5], [5.5, 10.5], [6.5, 11.5]]) h(p, A, "wood", 180);
      for (let [p, A] of [[0, 0], [0, 1], [1, 0], [1, 1]]) h(-7.5 + p, 7.5 + A, "food", 380), h(8.5 + p, 6.5 + A, "gold", 1500), h(-10.5 + p, -8.5 + A, "stone", 1500);
    }
    for (let l = 0.5; l < o; l++) for (let h = 0.5; h < roadW; h++) (Ff(s, h, l, 15.2) || Ff(r, h, l, 7.6) || i === "river" && Math.abs(l - Hn(h, o)) < 2.2) && (f[Le(h, l)] = 1);
    function d(l, h, p, A) {
      let m = A === "wood" ? p * p * 2.3 : 9;
      for (let x = 0; x < m; x++) {
        let b = a() * Math.PI * 2, w = Math.sqrt(a()) * p, y = Math.floor(l + w * Math.cos(b)) + 0.5, g = Math.floor(h + w * Math.sin(b)) + 0.5, T = A === "wood" ? 145 + Math.floor(a() * 70) : A === "food" ? 340 : 1650;
        c(y, g, A, T), c(roadW - y, o - g, A, T);
      }
    }
    const worldScale=roadW===224||roadW===288?roadW/128:1; if (i === "caldera" || i === "oasis") for (let [l, h] of [[58, 69], [56, 72], [49, 76]]) d(l*worldScale, (h-64)*worldScale+o/2, 1.75, "gold");
    if (i === "oasis") for (let [l, h] of [[41, 55], [45, 48], [55, 46], [62, 53], [48, 63], [60, 59]]) d(l*worldScale, (h-64)*worldScale+o/2, 1.73, "wood");
    let u = { woods: 133, bloom: 52, oasis: 70, fjord: 85, caldera: 73 }[i] || 93;
    // Large maps need open manoeuvre room; don't multiply resource objects with every tile.
    const worldArea=o*roadW/16384, worldResourceBudget=(roadW===224||roadW===288)?worldArea*128/roadW:worldArea;
    for (let l = 0; l < u * worldResourceBudget; l++) d(a() * Na, a() * o, 1.2 + a() * 3.1, "wood");
    for (let l = 0; l < 62 * worldResourceBudget; l++) d(a() * Na, a() * o, 1.45, ["food", "gold", "stone"][l % 3]);
  }
  var Ti = ["", "Dark Age", "Feudal Age", "Castle Age", "Imperial Age"], $n = ["", "I", "II", "III", "IV"], ai = ["food", "wood", "gold", "stone"], Kl = { food: "Food", wood: "Wood", gold: "Gold", stone: "Stone" }, Ht = { vale: { name: "Aurelian Vale", short: "Aurelia", steward: "Edric", theme: "Sunlit marches", tint: "#396ed0", color: "#e8bc64", sigil: "sun", perk: "Farms yield 15% more. Foot archers gain 1 range. Fortifications have 20% more health.", mastery: "Volley drill", effect: "Foot archers reload 15% faster while posted or holding their position.", focus: "Longbows & walls", style: "archers", unique: ["yeoman", "sunlance"], roster: ["champion", "halberdier", "manatarms", "billman", "raider", "mauler", "vanguard", "crossbow", "longbow", "pavise", "falconer", "lancer", "knight", "scorpion", "onager", "abbot", "marshal"], bannedTech: ["barding", "guilds"] }, fjord: { name: "Skeld Clans", short: "Skeld", steward: "Astrid", theme: "Northern fjords", tint: "#ce5944", color: "#ec9367", sigil: "rune", perk: "Woodcutters work 30% faster. Shock troops deal 20% more damage. Infantry have 15% more health.", mastery: "Shield wall", effect: "Infantry and shock troops beside another clan foot soldier take 15% less melee damage.", focus: "Shield walls & shock", style: "shock", unique: ["huscarl", "berserker"], roster: ["champion", "halberdier", "manatarms", "raider", "mauler", "zweihander", "crossbow", "javelineer", "lancer", "knight", "hussar", "siegeTower", "onager", "marshal"], bannedTech: ["barding", "bodkin", "charter"] }, dune: { name: "Saffron Court", short: "Saffron", steward: "Idris", theme: "Amber oases", tint: "#169c9b", color: "#6fe2cf", sigil: "moon", perk: "Gold miners work 30% faster. Mounted units cost 20% less food and ride 15% faster.", mastery: "Riding shot", effect: "Mounted archers fire at nearby enemies during move orders, at 75% damage.", focus: "Raiders & elephants", style: "cavalry", unique: ["camel", "windbow"], roster: ["raider", "mauler", "vanguard", "crossbow", "falconer", "javelineer", "lancer", "horsebow", "elephant", "towerElephant", "scorpion", "siegeTower", "onager", "abbot", "marshal"], bannedTech: ["murderholes", "siegecraft"] }, jade: { name: "Imperial China", short: "China", steward: "Mei", theme: "Sapphire peaks", tint: "#4b9a53", color: "#a2d589", sigil: "lotus", perk: "Research takes 25% less time and age advances 10% less. Siege costs 25% less wood. Builders work 20% faster.", mastery: "Twin foundries", effect: "Two completed military buildings of the same type cut training time at both by 20%.", focus: "Crossbows & siege", style: "siege", unique: ["ironmonk", "repeater"], roster: ["halberdier", "champion", "raider", "crossbow", "arbalest", "pavise", "handgunner", "lancer", "horsebow", "scorpion", "siegeTower", "onager", "bombard", "organCart", "abbot", "marshal"], bannedTech: ["barding", "standards"] }, japan: { name: "Japanese Shogunate", short: "Japan", steward: "Katsuro", theme: "Autumn islands", tint: "#c45348", color: "#ffc2a2", sigil: "mon", focus: "Samurai & archers", style: "shock", perk: "Infantry and shock troops move 10% faster. Barracks training takes 15% less time. Villagers pick berries 25% faster. Foot troops gain 20% attack against buildings. Melee cavalry deal 2–4 extra damage against ranged troops.", mastery: "Way of the warrior", effect: "Infantry and shock troops take 15% less time between melee strikes.", unique: ["yumi", "samurai"], roster: ["halberdier", "raider", "mauler", "falconer", "javelineer", "handgunner", "lancer", "horsebow", "siegeTower", "onager", "abbot", "marshal"], bannedTech: ["barding", "siegecraft", "charter"] }, france: { name: "Kingdom of France", short: "France", steward: "Aveline", theme: "Fields of lilies", tint: "#405fae", color: "#afcaff", sigil: "lily", focus: "Heavy cavalry", style: "cavalry", perk: "Melee cavalry have 12% more health. Stable training takes 15% less time.", mastery: "Royal charge", effect: "A full cavalry charge deals double damage. Braced spears still stop it.", unique: ["sergeant", "gendarme"], roster: ["halberdier", "champion", "manatarms", "raider", "mauler", "vanguard", "zweihander", "crossbow", "pavise", "falconer", "lancer", "knight", "siegeTower", "bombard", "abbot", "marshal"], bannedTech: ["bodkin", "murderholes"] }, spain: { name: "Crown of Spain", short: "Spain", steward: "In\xE9s", theme: "Castilian highlands", tint: "#a13d25", color: "#ffb066", sigil: "castle", focus: "Handguns & cannon", style: "archers", perk: "Foot and mounted gunners cost 20% less gold. Gold miners work 15% faster.", mastery: "Volley discipline", effect: "Hand Cannoneers, Conquistadors and Dragoons take 20% less time to reload.", unique: ["rodelero", "conquistador"], roster: ["halberdier", "champion", "manatarms", "raider", "mauler", "vanguard", "zweihander", "javelineer", "handgunner", "lancer", "knight", "paladin", "bombard", "organCart", "abbot", "marshal"], bannedTech: ["bodkin", "barding"] }, rome: { name: "Eastern Roman Empire", short: "Rome", steward: "Niketas", theme: "The Golden Horn", tint: "#813d84", color: "#dca6ff", sigil: "eagle", focus: "Defense & logistics", style: "adaptive", perk: "Fortifications have 25% more health. Siege engines move 20% faster. Villagers gather 12% slower.", mastery: "Imperial logistics", effect: "Military upkeep is halved. Infantry train in 20% less time.", unique: ["legionary", "cataphract"], roster: ["halberdier", "champion", "raider", "mauler", "vanguard", "crossbow", "arbalest", "pavise", "javelineer", "lancer", "horsebow", "scorpion", "siegeTower", "onager", "abbot", "marshal"], bannedTech: ["charter", "guilds"] } }, Ua = { peace: { name: "Peaceful", about: "Build at your pace. AI commanders stay on defense." }, easy: { name: "Relaxed", about: "Rivals think slowly, scout little and send small armies. They play by your rules." }, normal: { name: "Standard", about: "Rivals scout, pick their fights and pull back when they must. They play by your rules." }, hard: { name: "Veteran", about: "Rivals think fast, raid your fields and return with the right troops. They play by your rules." } }, _l = { adaptive: "Mixed army", archers: "Archers", cavalry: "Cavalry", shock: "Shock infantry", siege: "Siege engines" }, qn = { economy: { name: "Economy", icon: "Wheat", help: "Assign free villagers, train more and expand housing, farms and depots.", modes: { balanced: "Balanced", food: "Food first", wood: "Wood first", gold: "Gold first", stone: "Stone first" } }, research: { name: "Research", icon: "BookOpen", help: "Fund age advances and discover upgrades. Your orders take priority.", modes: { growth: "Prosperity", arms: "Warfare", ages: "Ages first" } }, army: { name: "Military", icon: "Swords", help: "Maintain patrols, train squads, scout and respond to threats. Campaign also attacks rival Halls.", modes: { guard: "Guard the town", fortify: "Fortify the town", campaign: "Campaign", muster: "Recruit only" } } }, Se = (i = 0, e = 0, t = 0, n = 0) => ({ food: i, wood: e, gold: t, stone: n }), lr = (i, e) => Object.fromEntries(ai.map((t) => [t, Math.floor(i[t] * e)])), GA = { 2: { cost: Se(370, 80, 60), time: 56 }, 3: { cost: Se(660, 180, 290, 70), time: 129 }, 4: { cost: Se(1040, 300, 570, 260), time: 248 } }, Me = {};
  function dn(i, e, t, n, s, r, o, a, f, c = {}) {
    Me[i] = { key: i, name: e, group: t, size: n, age: s, time: r, hp: o, cost: a, about: f, ...c };
  }
  dn("hall", "Town Hall", "Town", 6, 1, 60, 3200, Se(), "Rebuild for free. Until complete, protect your last villager and training building.", { beds: 16, store: ai, range: 6, damage: 14 });
  dn("house", "Cottage", "Town", 3, 1, 10, 470, Se(0, 55), "Adds 8 population spaces, enough for 16 villagers.", { beds: 8 });
  dn("farm", "Wheat Farm", "Town", 4, 1, 10, 360, Se(0, 65), "Renewable food for up to 4 villagers.", { walk: true });
  dn("mill", "Windmill", "Town", 3, 1, 14, 560, Se(0, 85), "Food depot. Nearby farms yield 25% more.", { store: ["food"] });
  dn("camp", "Lumber Camp", "Town", 3, 1, 12, 480, Se(0, 65), "Store timber here to shorten the walk.", { store: ["wood"] });
  dn("mine", "Mining Camp", "Town", 3, 1, 12, 480, Se(0, 70), "Deposit stone and gold close to the quarry.", { store: ["gold", "stone"] });
  dn("market", "Marketplace", "Town", 4, 2, 20, 770, Se(0, 145, 0, 40), "Exchange resources. Traders earn 3 gold every 5 seconds.");
  dn("barracks", "Barracks", "Army", 4, 1, 18, 960, Se(0, 125), "Train infantry and shock troops.");
  dn("range", "Archery Range", "Army", 4, 1, 18, 790, Se(0, 115), "Train ranged troops for the field and ramparts.");
  dn("stable", "Stables", "Army", 4, 2, 22, 900, Se(60, 145), "Raise cavalry and mounted archers.");
  dn("smith", "Blacksmith", "Army", 3, 2, 16, 780, Se(0, 120, 40), "Unlock advanced arms and armour research.");
  dn("abbey", "Monastery", "Army", 4, 3, 22, 930, Se(0, 110, 65, 80), "Train healers and heralds. Restores nearby allies.");
  dn("workshop", "Siege Works", "Army", 4, 3, 25, 980, Se(0, 185, 65), "Construct powerful siege engines.");
  dn("palisade", "Palisade", "Walls", 1, 1, 3, 340, Se(0, 12), "Link to stairs at a gate, tower or citadel. Holds 1 foot archer. +2 range and +30% damage.", { seats: 1, deck: 1.9, boost: 1.3, extra: 2, line: true });
  dn("wall", "Stone Wall", "Walls", 1, 2, 5, 930, Se(0, 0, 0, 17), "Link to stairs at a gate, tower or citadel. Holds 1 foot archer. +3 range and +40% damage.", { seats: 1, deck: 2.5, boost: 1.4, extra: 3, line: true });
  dn("gate", "Gatehouse", "Walls", 1, 1, 8, 800, Se(0, 40, 0, 15), "Drag to widen. Opens for allies and provides wall access. One archer per bay. +3 range and +40% damage.", { seats: 1, deck: 2.85, boost: 1.4, extra: 3 });
  dn("lookout", "Lookout Tower", "Walls", 2, 1, 15, 420, lr(Se(0, 60), 0.65), "Reveals 18 tiles when complete. In fog a villager checks the site before spending wood. No attack or garrison.", { vision: 18 });
  dn("tower", "Guard Tower", "Walls", 3, 1, 19, 1150, Se(0, 70, 0, 75), "Fires one arrow. Holds 4 archers and 4 melee guards. Archers gain +4 range and +60% damage. Melee guards throw stones. Upgrade to four arrows or add a bombard.", { seats: 4, deck: 3.6, boost: 1.6, extra: 4, range: 7, damage: 9 });
  dn("keep", "Citadel", "Walls", 5, 3, 96, 2400, Se(0, 145, 90, 250), "Fires four arrows. Holds 6 archers (+5 range, +70% damage), 6 melee guards and 2 engines (+6 range). Fit a ballista or catapult.", { seats: 8, engines: 2, deck: 4.25, boost: 1.7, extra: 5, range: 8, damage: 11, beds: 8, arrows: 4 });
  var hn = { arrows: { site: "tower", name: "Arrow gallery", age: 2, cost: Se(0, 95, 40, 65), time: 24, about: "Adds three arrows to each volley, for four total." }, bombard: { site: "tower", name: "Bombard", age: 3, cost: Se(0, 115, 125, 90), time: 36, range: 9.5, interval: 4.8, damage: 40, splash: 1.28, about: "Keeps the tower arrow and adds an independent bombard with a small blast." }, ballista: { site: "keep", name: "Ballista", age: 3, cost: Se(0, 165, 85, 45), time: 30, range: 11, interval: 2.9, damage: 33, splash: 1.05, about: "Rapid bolts shatter on impact, grazing nearby enemies." }, catapult: { site: "keep", name: "Catapult", age: 3, cost: Se(0, 190, 110, 60), time: 36, range: 10, interval: 4.6, damage: 41, splash: 1.85, about: "Adds splash damage against groups." } }, te = {};
  function at(i, e, t, n, s, r, o, a, f, c, d, u, l, h = {}) {
    te[i] = { key: i, name: e, role: t, site: n, age: s, hp: r, damage: o, armor: a, range: f, speed: c, time: d, cost: u, about: l, interval: f > 2 ? 1.72 : 1.22, pop: t === "Worker" ? 0.5 : t === "Siege" ? 2 : 1, mounted: t === "Cavalry", ...h };
  }
  var fn = "Infantry", Us = "Shock", nn = "Ranged", Vi = "Cavalry", cr = "Siege", Uf = "Support", Qi = "barracks", ds = "range", vn = "stable", lo = "workshop";
  at("villager", "Villager", "Worker", "hall", 1, 46, 3, 0, 0.28, 1.65, 9, Se(45), "Builds, repairs, gathers and deposits supplies.");
  at("militia", "Militia", fn, Qi, 1, 62, 8, 1, 0.35, 1.78, 7, Se(42), "Inexpensive town defender.");
  at("spearman", "Spearman", fn, Qi, 1, 66, 7, 0, 0.96, 1.76, 8, Se(38, 18), "Keeps cavalry at bay.", { counter: Vi, factor: 2.8 });
  at("swordsman", "Swordsman", fn, Qi, 2, 92, 12, 3, 0.4, 1.84, 10, Se(54, 0, 20), "Reliable front line with strong armour.");
  at("pikeman", "Pikeman", fn, Qi, 2, 82, 9, 1, 1.48, 1.7, 10, Se(52, 26), "Long reach and strong against cavalry.", { counter: Vi, factor: 3 });
  at("guard", "Shield Guard", fn, Qi, 3, 147, 12, 5, 0.36, 1.5, 13, Se(70, 0, 35), "Tower shield halves ordinary missiles from the front.", { shield: true });
  at("halberdier", "Halberdier", fn, Qi, 3, 110, 15, 2, 1.06, 1.75, 13, Se(68, 30, 20), "An armoured cavalry counter.", { counter: Vi, factor: 2.75 });
  at("champion", "Champion", fn, Qi, 4, 165, 24, 5, 0.5, 1.87, 16, Se(95, 0, 62), "Elite duelist. Crushes shock troops.", { counter: Us, factor: 1.7 });
  at("axeman", "Axeman", Us, Qi, 1, 58, 12, 0, 0.34, 1.96, 9, Se(44, 16), "Light attacker. Bonus against buildings.", { siege: 2 });
  at("raider", "Raider", Us, Qi, 2, 82, 15, 1, 0.36, 2.42, 10, Se(58, 0, 22), "Fast flanker against ranged troops.", { counter: nn, factor: 1.85 });
  at("mauler", "Mauler", Us, Qi, 3, 114, 24, 2, 0.42, 1.74, 14, Se(80, 0, 42), "Heavy blows ignore armour.", { pierce: true, interval: 1.5 });
  at("vanguard", "Vanguard", Us, Qi, 4, 143, 27, 4, 0.58, 1.92, 18, Se(100, 0, 64), "Sweeping blows hit clustered enemies.", { splash: 1.18, interval: 1.56 });
  at("slinger", "Slinger", nn, ds, 1, 42, 6, 0, 4.4, 1.84, 8, Se(35, 0, 0, 8), "Cheap and quick. Can man the walls.", { interval: 1.28 });
  at("archer", "Archer", nn, ds, 1, 48, 8, 0, 5.55, 1.82, 10, Se(28, 37), "Steady volleys against infantry.", { counter: fn, factor: 1.45 });
  at("crossbow", "Crossbow", nn, ds, 2, 56, 14, 1, 5.35, 1.66, 12, Se(30, 38, 18), "Punches through armour.", { pierce: true, interval: 2 });
  at("skirmisher", "Skirmisher", nn, ds, 2, 67, 9, 2, 4.75, 2.08, 10, Se(54, 25), "Ranged counter with a protective shield.", { counter: nn, factor: 2, shield: true });
  at("longbow", "Longbow", nn, ds, 3, 60, 13, 1, 7.1, 1.7, 13, Se(35, 50, 18), "Long reach. Excels on towers.");
  at("arbalest", "Arbalester", nn, ds, 4, 76, 22, 2, 6.55, 1.67, 16, Se(44, 60, 45), "Elite armour-piercing marksman.", { pierce: true, interval: 1.86 });
  at("scout", "Scout", Vi, vn, 2, 78, 7, 0, 0.47, 3.7, 10, Se(65), "Fast reconnaissance with extended sight.", { vision: 15 });
  at("rider", "Light Rider", Vi, vn, 2, 95, 11, 1, 0.48, 3.28, 12, Se(78, 0, 14), "Hunts ranged troops.", { counter: nn, factor: 2 });
  at("lancer", "Lancer", Vi, vn, 2, 108, 16, 1, 1.08, 3.02, 14, Se(85, 0, 32), "Long reach against infantry.", { counter: fn, factor: 1.55 });
  at("knight", "Knight", Vi, vn, 3, 165, 18, 4, 0.56, 2.8, 17, Se(92, 0, 60), "Armoured assault cavalry.");
  at("cataphract", "Cataphract", Vi, vn, 4, 225, 24, 6, 0.65, 2.54, 21, Se(120, 0, 80), "Heavy cavalry that breaks shock troops.", { faction: "rome", counter: Us, factor: 1.8 });
  at("horsebow", "Horse Archer", Vi, vn, 3, 104, 11, 1, 5.25, 3.07, 15, Se(60, 30, 25), "Mobile fire from horseback.");
  at("dragoon", "Dragoon", Vi, vn, 4, 119, 19, 3, 5.7, 2.8, 19, Se(95, 20, 60), "Mounted armour-piercing fire.", { gun: true, pierce: true, volley: true, interval: 2 });
  at("ram", "Battering Ram", cr, lo, 3, 218, 10, 3, 0.42, 1.04, 19, Se(0, 155, 48), "Crushes buildings and takes 55% less ordinary ranged damage. Board up to four foot melee troops to raise damage and speed. Melee and siege still hurt it.", { siege: 10.4, shield: true, interval: 2.3 });
  at("ballista", "Ballista", cr, lo, 3, 93, 31, 1, 8.5, 1.22, 19, Se(0, 128, 64), "Long bolts pierce armour and shatter on impact.", { splash: 1.05, siege: 1.6, pierce: true, interval: 2.7 });
  at("mangonel", "Mangonel", cr, lo, 3, 100, 43, 1, 7.8, 1.08, 22, Se(0, 152, 78), "Area damage against groups.", { siege: 1.8, splash: 1.72, interval: 3.5 });
  at("trebuchet", "Trebuchet", cr, lo, 4, 122, 38, 1, 13.5, 0.9, 30, Se(0, 210, 118), "Prioritizes Citadels. Takes 4 seconds to deploy and 2.5 to pack. Movement and attack orders handle both automatically. Fires every 8.5 seconds when deployed.", { siege: 5.5, splash: 1.4, shield: true, interval: 8.5 });
  at("bombard", "Bombard", cr, lo, 4, 128, 58, 1, 10, 1.05, 28, Se(0, 180, 145), "Shatters walls with explosive splash.", { siege: 2.5, splash: 1.52, interval: 3.5 });
  at("monk", "Healer", Uf, "abbey", 3, 62, 0, 0, 5, 1.8, 14, Se(35, 0, 65), "Restores 11 health per second to a nearby ally.", { heal: 11 });
  at("herald", "Herald", Uf, "abbey", 3, 98, 8, 2, 0.42, 2.15, 15, Se(58, 0, 55), "Allies within 5 tiles deal 18% more damage.", { aura: true });
  at("yeoman", "Sun Yeoman", nn, ds, 2, 66, 11, 1, 6.25, 1.94, 12, Se(38, 48, 15), "Aurelian rapid volleys.", { faction: "vale", interval: 1.45 });
  at("sunlance", "Sun Lancer", Vi, vn, 3, 150, 18, 3, 1.12, 3.1, 18, Se(100, 0, 65), "Aurelian knights break ranged lines.", { faction: "vale", counter: nn, factor: 1.9 });
  at("huscarl", "Huscarl", fn, Qi, 2, 100, 14, 3, 0.47, 1.88, 12, Se(65, 20, 20), "Skeld shield-bearer. Resists arrows.", { faction: "fjord", shield: true });
  at("berserker", "Berserker", Us, Qi, 3, 120, 20, 1, 0.45, 2.28, 15, Se(78, 0, 50), "Skeld shock troop with rapid sweeping blows.", { faction: "fjord", splash: 1, interval: 1.12 });
  at("camel", "Dune Rider", Vi, vn, 2, 128, 13, 2, 0.78, 2.98, 13, Se(85, 0, 23), "Saffron camel rider that counters cavalry.", { faction: "dune", counter: Vi, factor: 2.4 });
  at("windbow", "Wind Archer", Vi, vn, 3, 118, 15, 1, 6.1, 3.15, 16, Se(85, 36, 38), "Fast Saffron mounted archer.", { faction: "dune", interval: 1.45 });
  at("ironmonk", "Iron Monk", Us, Qi, 2, 100, 18, 2, 0.58, 2.04, 13, Se(64, 0, 31), "Chinese shock infantry. Ignores armour in close combat.", { faction: "jade", pierce: true });
  at("repeater", "Zhuge Crossbowman", nn, ds, 3, 71, 9, 1, 5.8, 1.84, 14, Se(35, 60, 32), "Chinese repeating crossbow. Rapid volleys against lightly armoured troops.", { faction: "jade", interval: 0.82 });
  at("yumi", "Yumi Archer", nn, ds, 2, 56, 11, 1, 6.35, 2.12, 11, Se(32, 45, 14), "A fast Japanese archer. Keep moving between shots to stay beyond infantry reach.", { faction: "japan", interval: 1.55 });
  at("samurai", "Samurai", Us, Qi, 3, 129, 20, 3, 1.1, 1.95, 15, Se(76, 0, 53), "Japanese shock warrior with a long naginata. Outreaches spearmen, braces against charges and deals double damage to cavalry. Deals 50% more damage against other realms\u2019 signature troops.", { faction: "japan", counter: Vi, factor: 2, interval: 1.2 });
  at("sergeant", "Mounted Sergeant", Vi, vn, 2, 113, 13, 2, 0.53, 3.08, 13, Se(74, 0, 27), "French cavalry with a shield. Screens archers and hunts enemy skirmishers.", { faction: "france", shield: true, counter: nn, factor: 1.65 });
  at("gendarme", "Gendarme", Vi, vn, 3, 174, 22, 4, 1.19, 2.92, 19, Se(108, 0, 73), "Heavy French lancer. A hard first impact against exposed foot soldiers. Avoid braced pikes.", { faction: "france", counter: fn, factor: 1.4, interval: 1.38 });
  at("rodelero", "Rodelero", fn, Qi, 2, 99, 13, 2, 0.41, 2.17, 11, Se(59, 0, 23), "Fast Spanish sword and buckler infantry. Closes on spears and shields the gun line.", { faction: "spain", shield: true });
  at("conquistador", "Conquistador", Vi, vn, 3, 107, 25, 2, 5.7, 2.84, 18, Se(81, 0, 70), "Spanish mounted gunner. Punches through armour, then rides clear of retaliation.", { faction: "spain", gun: true, pierce: true, volley: true, interval: 2.55 });
  at("pathfinder", "Pathfinder", fn, Qi, 1, 52, 5, 0, 0.44, 2.48, 8, Se(38, 8), "Fast foot scout with a wide view of uncharted land.", { vision: 14 });
  at("manatarms", "Man-at-Arms", fn, Qi, 2, 107, 13, 3, 0.55, 1.76, 11, Se(64, 0, 24), "Armoured line infantry with a bonus against buildings.", { siege: 1.85 });
  at("billman", "Billman", fn, Qi, 3, 102, 16, 2, 1.18, 1.87, 12, Se(56, 32), "Quick reach against cavalry and elephants.", { counter: Vi, factor: 3.1 });
  at("legionary", "Legionary", fn, Qi, 3, 154, 17, 5, 0.48, 1.65, 17, Se(87, 0, 58), "Eastern Roman shield infantry. Resists frontal missiles and counters infantry.", { faction: "rome", shield: true, counter: fn, factor: 1.38 });
  at("zweihander", "Greatsword", Us, Qi, 4, 156, 28, 3, 0.86, 1.72, 18, Se(105, 0, 69), "Wide sweeping attacks break up clustered infantry.", { splash: 1.39, interval: 1.68, counter: fn, factor: 1.3 });
  at("falconer", "Falconer", nn, ds, 2, 62, 8, 0, 5.7, 2.09, 12, Se(40, 26, 10), "Long-sighted scout. Reveals enemy formations from the ramparts.", { vision: 17 });
  at("javelineer", "Javelineer", nn, ds, 2, 63, 11, 1, 4.95, 2.03, 11, Se(53, 33), "Quick skirmisher with bonus damage against shock troops.", { counter: Us, factor: 2.2, interval: 1.42 });
  at("pavise", "Pavise Guard", nn, ds, 3, 92, 18, 3, 5.45, 1.45, 16, Se(46, 44, 40), "Sheltered marksman with a large shield. Resists ranged attacks.", { shield: true, interval: 1.97 });
  at("handgunner", "Hand Cannoneer", nn, ds, 4, 74, 33, 1, 6.6, 1.6, 20, Se(60, 0, 72), "Slow, powerful volleys cut through armoured infantry.", { gun: true, pierce: true, interval: 2.87, counter: fn, factor: 1.7, volley: true });
  at("outrider", "Outrider", Vi, vn, 2, 86, 9, 0, 4.35, 3.33, 12, Se(55, 26, 10), "Swift mounted scout with a ranged attack.", { vision: 13, interval: 1.62 });
  at("elephant", "War Elephant", Vi, vn, 3, 341, 21, 4, 0.82, 1.29, 24, Se(155, 0, 80), "Heavy cavalry. Sweeping strikes damage groups and buildings.", { splash: 1.12, siege: 2.6, interval: 1.98, pop: 2, large: true });
  at("towerElephant", "Elephant Archer", Vi, vn, 4, 306, 22, 4, 6.3, 1.49, 26, Se(158, 41, 92), "A durable mounted archer that excels in long engagements.", { interval: 1.65, pop: 2, large: true });
  at("hussar", "Raven Hussar", Vi, vn, 4, 147, 18, 2, 0.63, 3.83, 13, Se(101), "Skeld raider with a winged mantle. Hunts siege engines without a gold cost.", { counter: cr, factor: 2.55, vision: 12 });
  at("paladin", "Paladin", Vi, vn, 4, 211, 22, 6, 0.64, 2.96, 22, Se(134, 0, 91), "Elite shock cavalry. Resists volleys and counters archers.", { shield: true, counter: nn, factor: 1.65 });
  at("scorpion", "Scorpion", cr, "range", 2, 69, 18, 0, 7.25, 1.34, 16, Se(0, 103, 48), "An early bolt engine built at the Archery Range. Strong against lines of troops.", { splash: 1.22, interval: 2.78, siege: 1.2 });
  at("siegeTower", "Siege Tower", cr, lo, 3, 246, 10, 3, 5.1, 1.1, 24, Se(0, 193, 62), "Takes 40% less ordinary ranged damage. Boards up to six foot troops (at most four ranged), boosting engine speed and damage. Ranged crew fire from cover. Nearby allies retain the 25% cover aura.", { shield: true, splash: 0.95, cover: true, large: true });
  at("onager", "Onager", cr, lo, 3, 121, 45, 1, 8.5, 1.02, 26, Se(0, 179, 96), "Powerful area attack disrupts tight formations.", { splash: 1.95, siege: 1.77, interval: 3.78 });
  at("organCart", "Volley Cart", cr, lo, 4, 106, 22, 1, 7.85, 1.22, 23, Se(0, 168, 106), "Rapid volleys hit tight groups of soldiers.", { splash: 1.33, siege: 1.18, interval: 1.52, volley: true });
  at("abbot", "Abbot", Uf, "abbey", 4, 86, 0, 1, 6, 1.8, 19, Se(50, 0, 94), "Channels 6 HP per second to one nearby ally. Bless a field fighter for +10% attack for 8 seconds. Neither effect stacks.", { heal: 6 });
  at("marshal", "Field Marshal", Uf, "abbey", 4, 188, 18, 5, 0.68, 2.7, 25, Se(92, 0, 119), "Mounted commander. Allies within seven tiles deal 18% more damage. Does not stack with a Herald.", { mounted: true, aura: true });
  var Pi = {};
  function sn(i, e, t, n, s, r, o, a, f = "hall") {
    Pi[i] = { key: i, name: e, group: t, age: n, time: s, cost: r, about: o, icon: a, site: f };
  }
  sn("baskets", "Wicker Baskets", "growth", 1, 13, Se(65, 40), "Villagers carry 50% more.", "ShoppingBasket");
  sn("axes", "Timbercraft", "growth", 1, 16, Se(85, 0, 25), "Fell trees 35% faster.", "Axe");
  sn("plow", "Heavy Plough", "growth", 2, 21, Se(120, 65, 30), "Food production rises 35%.", "Wheat");
  sn("quarry", "Quarrying", "growth", 2, 20, Se(130, 75, 0), "Mine gold and stone 35% faster.", "Pickaxe");
  sn("masonry", "Masonry", "growth", 2, 23, Se(85, 40, 0, 90), "Buildings gain 30% health, 1 melee and 2 missile armour.", "Castle");
  sn("carts", "Handcarts", "growth", 3, 27, Se(220, 140, 45), "Villagers move 30% faster.", "Truck");
  sn("guilds", "Builder Guilds", "growth", 3, 30, Se(175, 140, 115), "Build and repair 50% faster.", "Hammer");
  sn("charter", "Royal Charter", "growth", 4, 40, Se(390, 0, 185), "Receive 9 of each resource every 5 seconds.", "Crown");
  sn("drill", "Field Drill", "arms", 1, 16, Se(85, 0, 40), "Train troops and villagers 20% faster.", "Flag");
  sn("leather", "Leather Armour", "arms", 1, 18, Se(85, 55, 20), "People and mounts gain 1 melee and 1 missile armour.", "Shield");
  sn("steel", "Tempered Steel", "arms", 2, 24, Se(145, 0, 80), "Melee damage rises 25%.", "Sword", "smith");
  sn("fletch", "Fletching", "arms", 2, 24, Se(70, 120, 60), "Foot and mounted missile troops gain 1 range. Firearms are excluded.", "BowArrow", "smith");
  sn("mail", "Chain Mail", "arms", 3, 26, Se(190, 0, 135), "Infantry, shock and cavalry gain 2 melee and 1 missile armour.", "ShieldPlus", "smith");
  sn("bodkin", "Bodkin Points", "arms", 3, 29, Se(170, 110, 80), "Foot and mounted missile troops deal 30% more damage. Firearms are excluded.", "Target", "smith");
  sn("ballistics", "Ballistics", "arms", 3, 32, Se(0, 175, 125), "Ranged troops, engines and towers anticipate moving targets. A turn after release can still dodge a shot.", "Crosshair", "smith");
  sn("siegecraft", "Siegecraft", "arms", 3, 32, Se(0, 210, 95, 60), "Siege engines deal 15% more damage. Trebuchets and field Bombards gain 2 range.", "Anvil", "smith");
  function cvEmplacementRange(team,key) {
    const range=hn[key]?.range||0;
    return range+((key==="ballista"||key==="bombard")&&team?.tech?.includes("murderholes")?1:0);
  }
  sn("murderholes", "Battlements", "arms", 3, 29, Se(0, 120, 80, 135), "Towers, citadels and posted archers gain 2 range. Ballista and Bombard upgrades and posted stone crews gain 1.", "TowerControl");
  sn("barding", "Royal Barding", "arms", 4, 36, Se(340, 0, 185), "Mounted troops gain 35% health.", "ShieldCheck", "smith");
  sn("standards", "War Standards", "arms", 4, 40, Se(400, 110, 265), "All military units deal 20% more damage.", "Swords");
  var VA = { japan: ["champion", "vanguard"], fjord: ["vanguard"], france: ["paladin"], spain: ["dragoon"] };
  function Ln(i, e, t, n, s, r) {
    let o = te[i], a = "elite_" + i, f = { hp: "HP", damage: "attack", armor: "melee armour", missile: "missile armour", range: "range", speed: "speed", interval: "s between attacks", parry: "% frontal infantry damage blocked" }, c = Object.entries(r).map(([d, u]) => (u > 0 ? "+" : "") + u + " " + f[d]).join(", ");
    sn(a, "Elite " + (i === "yumi" ? "Yumi Ashigaru" : o.name), "arms", 4, s, Se(t, 0, n), "Promotes current and future troops. " + c + ". Requires " + Pi[e].name + ".", "Crown", "smith"), Object.assign(Pi[a], { kind: i, requires: e, gains: r, faction: o.faction }), o.elite = a;
  }
  Ln("yeoman", "bodkin", 230, 145, 24, { hp: 12, damage: 2, interval: -0.14 });
  Ln("sunlance", "mail", 310, 185, 30, { hp: 32, damage: 4, missile: 2 });
  Ln("huscarl", "mail", 235, 130, 24, { hp: 26, damage: 3, missile: 2 });
  Ln("berserker", "steel", 315, 190, 32, { hp: 25, damage: 4, armor: 1, speed: 0.15 });
  Ln("camel", "mail", 235, 145, 26, { hp: 24, damage: 2, armor: 2 });
  Ln("windbow", "bodkin", 290, 195, 30, { hp: 16, damage: 2, range: 0.5, speed: 0.12 });
  Ln("ironmonk", "steel", 250, 155, 28, { hp: 25, damage: 3, speed: 0.18 });
  Ln("repeater", "bodkin", 300, 205, 32, { hp: 14, damage: 2, range: 0.4 });
  Ln("yumi", "bodkin", 235, 150, 25, { hp: 10, damage: 2, range: 0.5, speed: 0.16 });
  Ln("samurai", "steel", 420, 295, 40, { hp: 44, damage: 7, armor: 2, interval: -0.15, parry: 25 });
  Ln("sergeant", "mail", 270, 160, 27, { hp: 40, damage: 5, armor: 2, missile: 2 });
  Ln("gendarme", "barding", 350, 230, 36, { hp: 24, damage: 5, armor: 1, speed: 0.15 });
  Ln("rodelero", "mail", 225, 135, 24, { hp: 20, damage: 3, speed: 0.22, missile: 1 });
  Ln("conquistador", "mail", 325, 225, 33, { hp: 20, damage: 4, interval: -0.3, range: 0.3 });
  Ln("legionary", "mail", 330, 190, 32, { hp: 32, armor: 1, damage: 4, missile: 1 });
  Ln("cataphract", "barding", 380, 250, 38, { hp: 20, damage: 4, missile: 2, interval: -0.1 });
  function jo(i, e) {
    let t = te[e]?.elite;
    return t && i.age === 4 && Pi[t].faction === i.faction && i.tech.includes(t) && i.tech.includes(Pi[t].requires) ? Pi[t] : null;
  }
  // Rank for the eye: what he earned himself, and 10 more once his realm has made his kind an elite that wears other armour
  var vLook = (g, e) => (e.vrk || 0) + (e.kind === "samurai" && jo(g.teams[e.team], e.kind) ? 10 : 0);
  const jpNames = { archer:"Bow ashigaru", yumi:"Yumi Ashigaru", spearman:"Yari Ashigaru", pikeman:"Yari Kachi", raider:"Rōnin" };
  function troopLabel(realm, key) {
    return (realm === "japan" && jpNames[key]) || te[key].name;
  }
  var Zn = (i, e) => jo(i, e)?.name || troopLabel(i.faction, e), Rb = ["villager", "militia", "spearman", "swordsman", "pikeman", "guard", "axeman", "slinger", "archer", "skirmisher", "scout", "rider", "outrider", "ram", "ballista", "mangonel", "trebuchet", "monk", "herald", "pathfinder"];
  for (let i of Object.values(Ht)) i.roster = /* @__PURE__ */ new Set([...Rb, ...i.roster, ...i.unique]);
  var hs = (i, e) => !!Ht[e]?.roster.has(i?.key), es = (i, e) => Object.hasOwn(Pi, e) && (!Pi[e].faction || Pi[e].faction === i) && !Ht[i].bannedTech.includes(e);
  function zf(i) {
    let e = Ht[i.faction];
    return ["scout", "outrider", e.roster.has("knight") ? "knight" : "lancer", "pikeman", e.roster.has("crossbow") ? "crossbow" : "archer"].concat(e.unique.map((n) => te[n].age <= i.age ? n : "guard"));
  }
  function Of(i, e) {
    let t = te[i];
    return Object.entries(Ht).slice((e - 1) * 4, e * 4).map(([n, s]) => {
      if (t.faction) return { realm: n, kind: s.unique[Ht[t.faction].unique.indexOf(i)] };
      if (s.roster.has(i)) return { realm: n, kind: i };
      let r = [...s.roster].map((a) => te[a]).filter((a) => a.role === t.role), o = (a) => Math.abs(a.age - t.age) * 2 + (a.range > 2 != t.range > 2 ? 5 : 0) + (!!a.heal != !!t.heal ? 8 : 0) + (a.faction ? 0 : 1);
      return { realm: n, kind: r.sort((a, f) => o(a) - o(f))[0].key };
    });
  }
  var zs = (i) => te[i]?.role === nn, co = 240, za = 4, fo = (i, e) => Math.max(0, i - 2) * (e === "rome" ? 0.5 : 1), Os = (i, e) => e * za + (i.pop - e * te.villager.pop) * fo(i.age, i.faction), Ui = ["#326ee4", "#dc3e36", "#53a544", "#a643ca", "#0db9c4", "#ee822e", "#dd559a", "#efbf52"];
  var ht = Object.fromEntries(Object.values(te).map((i) => [i.key, i.large ? 0.63 : i.role === "Siege" ? 0.54 : i.mounted ? 0.39 : 0.25])), Nt = (i) => i === "villager" ? 0.208 : Math.min(0.44, ht[i]), ho = 128 / 2 + 2, _0 = (i, e) => (i >> 1) + 1 + ((e >> 1) + 1) * ho;
  function HA(i, e) {
    return i.band && i.band === e.band && (i.forming && e.forming || !(i.manual && (i.order === "march" || i.order === "attack")));
  }
  function Ib(i) {
    return i.order === "hold" || i.setup > 0 || i.onWatch && i.tactic === "breach" ? 0 : (i.action === "attack" ? 0.1 : i.action === "gather" || i.action === "build" ? 0.24 : i.action === "idle" ? 1.55 : 1) / ht[i.kind];
  }
  // Farm/harvest traffic uses 80% of normal worker-to-worker body separation.
  // Do not change terrain footprints, attack range, or soldier contact.
  const cvBusyHarvest=new WeakSet();
  function cvHarvestPair(a,b){
    if(a.kind!=="villager"||b.kind!=="villager"||a.team!==b.team||
       a.order!=="gather"||b.order!=="gather"||a.focus||b.focus||a.evade||b.evade||
       a.climb||b.climb||a.post||b.post||a.action==="attack"||b.action==="attack")return false;
    return !a.returning&&!b.returning&&a.target>0&&a.target===b.target&&cvBusyHarvest.has(a)&&cvBusyHarvest.has(b);
  }
  function cvCrowdBody(a,b){
    const d=ht[a.kind]+ht[b.kind];
    return cvHarvestPair(a,b)?d*.8:d;
  }
  const cvNodeSpots=new WeakMap();
  function cvWorkSpot(g,u,n){
    if(n.type!=="node"||$(u,n)>49||u.stuck||!cvBusyHarvest.has(u))return null;
    let byTeam=cvNodeSpots.get(n);
    if(!byTeam){byTeam=[];cvNodeSpots.set(n,byTeam);}
    let work=byTeam[u.team];
    if(!work||work.tick!==g.ticks){
      const slots=work?.slots||new Map();
      const workers=g.workers[u.team].filter(v=>v.hp>0&&!v.post&&!v.climb&&v.order==="gather"&&v.target===n.id&&!v.returning&&$(v,n)<=49);
      const eligible=new Set(workers.map(v=>v.id));
      for(const id of slots.keys())if(!eligible.has(id))slots.delete(id);
      work={tick:g.ticks,slots,eligible};byTeam[u.team]=work;
    }
    if(work.eligible.size<4||!work.eligible.has(u.id))return null;
    const inside=p=>g.nav.fits(p.x,p.z,u.team,Nt(u.kind))&&g.nav.region(p,u.team)===g.nav.region(u,u.team);
    const old=work.slots.get(u.id);
    if(old&&inside(old))return old;
    work.slots.delete(u.id);
    let best=null,distance=Infinity;
    for(let j=0;j<4;j++)for(let k=-2;k<=2;k++){
      const a=(n.size||1)*.5+.52,b=k*.44;
      const p={x:n.x+[a,b,-a,b][j],z:n.z+[b,a,b,-a][j]};
      const dist=$(p,u);
      if(dist>=distance||!inside(p)||[...work.slots.values()].some(q=>$(p,q)<.41**2))continue;
      best=p;distance=dist;
    }
    if(best)work.slots.set(u.id,best);
    return best;
  }
  var Gf = class {
    constructor(e) {
      this.nav = e, this.first = new Int32Array(ho * (e.height / 2 + 2)), this.next = [], this.contacts = [], this.mass = [];
    }
    opening(e, t, n) {
      let f = this.fightGrid ??= { block: new Uint8Array(3721), goal: new Int32Array(3721), via: new Int16Array(3721), queue: new Int16Array(3721) }, { block: c, goal: d, via: u, queue: l } = f;
      c.fill(0), d.fill(0), u.fill(-1);
      let h = ht[t.kind], p = Nt(t.kind), A = t.order === "attack" && (t.manual || !t.mission), m = 0;
      if (e.nearby(t, 15, (g) => {
        if (g === t) return;
        let T = e.hostile(t.team, g.team), v = !T && g.detour?.at(-1);
        if (v?.fight && g.untilDetour > e.time) {
          let U = h + ht[g.kind] + 0.18, H = v.x - t.x, q = v.z - t.z;
          for (let Y = Math.max(0, 30 + Math.ceil((q - U) / 0.45)); Y <= Math.min(60, 30 + Math.floor((q + U) / 0.45)); Y++) for (let X = Math.max(0, 30 + Math.ceil((H - U) / 0.45)); X <= Math.min(60, 30 + Math.floor((H + U) / 0.45)); X++) ((X - 30) * 0.45 - H) ** 2 + ((Y - 30) * 0.45 - q) ** 2 < U * U && (d[Y * 61 + X] = -1);
        }
        if (!T && g.order !== "hold" && g.action !== "attack" && !g.atSlot && !(g.focus && g.delay >= 3 && g.id < t.id)) return;
        let S = h + ht[g.kind] + (T ? 5e-3 : 0.22), I = T && n.type === "unit" && (!A || g === n), P = I ? Math.max(S + 0.25, te[t.kind].range + Math.max(0.31, ht[g.kind]) + 0.1) : S, k = g.x - t.x, L = g.z - t.z;
        !T && k * k + L * L < 7 && m++;
        let F = Math.max(0, 30 + Math.ceil((k - P) / 0.45)), D = Math.min(60, 30 + Math.floor((k + P) / 0.45));
        for (let U = Math.max(0, 30 + Math.ceil((L - P) / 0.45)); U <= Math.min(60, 30 + Math.floor((L + P) / 0.45)); U++) for (let H = F; H <= D; H++) {
          let q = U * 61 + H, Y = ((H - 30) * 0.45 - k) ** 2 + ((U - 30) * 0.45 - L) ** 2;
          Y < S * S ? c[q] = 1 : I && d[q] !== -1 && Y < P * P && (d[q] = g.id);
        }
      }), !m) return;
      let x = (g) => ({ x: t.x + (g % 61 - 30) * 0.45, z: t.z + ((g / 61 | 0) - 30) * 0.45 }), b = n.type === "building", w = 1;
      u[1860] = 1860, l[0] = 1860;
      let y = [1, -1, 61, -61, 62, 60, -60, -62];
      for (let g = 0; g < w; g++) {
        let T = l[g], v = x(T);
        if (g && (b ? d[T] !== -1 && Vt(v, n) < p + 0.61 : d[T] > 0)) {
          let S = [], I = T, P = 0;
          for (; I !== 1860; ) {
            let k = I - u[I];
            k !== P && S.push({ ...x(I), fight: true }), P = k, I = u[I];
          }
          return b || (t.focus = d[T]), S.reverse();
        }
        for (let S of y) {
          let I = T + S;
          if (I < 0 || I >= 3721 || u[I] !== -1 || c[I] || Math.abs(I % 61 - T % 61) > 1 || S % 61 && Math.abs(S) > 1 && (c[T + (I % 61 - T % 61)] || c[I - (I % 61 - T % 61)])) continue;
          let P = x(I);
          if (!this.nav.fits(P.x, P.z, t.team, p)) {
            c[I] = 1;
            continue;
          }
          this.nav.wide(v, P, t.team, p) && (u[I] = T, l[w++] = I);
        }
      }
    }
    begin(e) {
      this.first.fill(-1);
      let t = this.units = e.units;
      const groups=[];
      for(const u of t)if(u.team===0&&u.kind==="villager"){
        cvBusyHarvest.delete(u);
        if(u.hp<=0||u.post||u.climb||u.order!=="gather"||u.returning||u.focus||u.evade||u.target<=0)continue;
        const source=e.get(u.target);
        if(source?.type!=="node"||source.amount<=0||$(source,u)>9**2)continue;
        const map=groups[u.team]??=new Map();
        if(!map.has(u.target))map.set(u.target,[]);
        map.get(u.target).push(u);
      }
      for(const map of groups)if(map)for(const workers of map.values())if(workers.length>=4)for(const u of workers)cvBusyHarvest.add(u);
      for (let n = 0; n < t.length; n++) {
        let s = t[n];
        if (s.post || s.climb || s.hp <= 0) continue;
        let r = Nt(s.kind);
        if (!e.nav.fits(s.x, s.z, s.team, r)) {
          let a = e.nav.footing(s, s.team, r) || e.nav.open(s, s.team);
          a && (s.x = a.x, s.z = a.z);
        }
        s.px = s.x, s.pz = s.z;
        let o = _0(s.x, s.z);
        this.next[n] = this.first[o], this.first[o] = n;
      }
    }
    bypass(e, t, n, s) {
      let r = /* @__PURE__ */ new Set(), o = [], a;
      if (e.nearby(t, 10, (u) => {
        if (!e.friendly(t.team, u.team) || u === t || u.post || t.band && t.band === u.band && u.atSlot && !u.focus) return;
        if (!(u.order === "hold" || u.atSlot || u.action === "build" || u.action === "gather" || u.action === "attack" || u.setup > 0 || u.guard && !u.focus && $(u, u.guard) < 0.36 || t.jam >= 2 && u.delay > 6 && (!u.band || u.band !== t.band || u.id < t.id) && $(t, u) < 20)) {
          if (u.id > t.id || $(t, u) > 2.9 || u.band && u.band === t.band) return;
          let p = u.route?.[0] || u.destination || u.goalX != null && { x: u.goalX, z: u.goalZ };
          if (!p) return;
          let A = u.x - t.x, m = u.z - t.z;
          if (A * (n.x - t.x) + m * (n.z - t.z) <= 0 || A * (p.x - u.x) + m * (p.z - u.z) >= 0) return;
          a = u;
        }
        // One-tile avoid cells cannot express fractional worker clearance.
        // Use continuous steering/push for a harvesting peer instead of
        // treating its whole cell as an impassable wall.
        if(cvHarvestPair(t,u))return;
        let h = ht[t.kind] + ht[u.kind] + 0.06;
        $(t, u) < (h + 0.42) ** 2 && o.push(u);
        for (let p = Math.floor(u.x - h); p <= u.x + h; p++) for (let A = Math.floor(u.z - h); A <= u.z + h; A++) p >= 0 && p < roadW && A >= 0 && A < this.nav.height && (p + 0.5 - u.x) ** 2 + (A + 0.5 - u.z) ** 2 < h * h && r.add(Le(p, A));
        r.add(Le(u.x, u.z));
      }), !r.size) return null;
      let f = Nt(t.kind), c = r.has(Le(t.x, t.z)) ? this.nav.open(t, t.team, 3, (u) => !r.has(Le(u.x, u.z)) && this.nav.wide(t, u, t.team, f) && o.every((l) => (u.x - t.x) * (l.x - t.x) + (u.z - t.z) * (l.z - t.z) <= 0.01)) : t;
      if (!c) return null;
      if (a) {
        let u = a.x - t.x, l = a.z - t.z, h = this.nav.open(t, t.team, 7, (p) => {
          let A = p.x - t.x, m = p.z - t.z;
          return !r.has(Le(p.x, p.z)) && A * u + m * l < 0 && Math.abs(u * m - l * A) > Math.hypot(u, l) * (ht[t.kind] + ht[a.kind] + 0.12) && this.nav.fits(p.x, p.z, t.team, f);
        });
        if (h) {
          let p = this.nav.route(c, h, 0.05, t.team, false, null, f, false, r);
          if (p && c !== t && p.unshift(c), p?.length && p.length < 10) return p.at(-1).yield = true, p;
        }
      }
      if (!n.size && r.has(Le(n.x, n.z))) return null;
      let d = this.nav.route(c, n, s, t.team, false, null, f, f >= 0.4, r);
      return d && c !== t && d.unshift(c), d?.length ? d.slice(0, 18) : null;
    }
    detour(e, t, n) {
      let s = [], r = ht[t.kind], o = Nt(t.kind), a = false, f = null;
      if (e.nearby(t, 7, (A) => {
        if (!e.friendly(A.team, t.team)) return;
        if (A.band && A.band === t.band) {
          if (t.forming && A.forming && A.destination && !A.atSlot && !A.focus && (r < ht[A.kind] || r === ht[A.kind] && t.id < A.id)) {
            let x = A.x - t.x, b = A.z - t.z;
            x * x + b * b < (r + ht[A.kind] + 0.2) ** 2 && x * (n.x - t.x) + b * (n.z - t.z) > 0 && x * (A.destination.x - A.x) + b * (A.destination.z - A.z) < -0.54 * (r + ht[A.kind]) ** 2 && (f = A);
          }
          return;
        }
        if (A.order !== "hold" && A.action !== "attack" && A.action !== "build" && A.action !== "gather" && !A.atSlot) return;
        let m = cvCrowdBody(t,A) + 0.025;
        s.push({ x: A.x, z: A.z, rr: m * m }), (t.x - A.x) ** 2 + (t.z - A.z) ** 2 < (m + 0.5) ** 2 && (a = true);
      }), f) {
        let A = f, m = A.destination, x = m.x - A.x, b = m.z - A.z, w = (r + ht[A.kind] + 0.24) ** 2, y = this.nav.open(t, t.team, 3, (g) => {
          let T = Ie(((g.x - A.x) * x + (g.z - A.z) * b) / (x * x + b * b), 0, 1);
          return (g.x - A.x - x * T) ** 2 + (g.z - A.z - b * T) ** 2 < w || (g.x - t.x) * (A.x - t.x) + (g.z - t.z) * (A.z - t.z) > 0.08 || s.some((v) => (g.x - v.x) ** 2 + (g.z - v.z) ** 2 < v.rr) ? false : this.nav.wide(t, g, t.team, o);
        });
        if (y) return [{ x: y.x, z: y.z, yield: true }];
      }
      if (!a) return null;
      let c = (A, m) => {
        let x = m.x - A.x, b = m.z - A.z, w = x * x + b * b || 1;
        for (let y of s) {
          let g = Ie(((y.x - A.x) * x + (y.z - A.z) * b) / w, 0, 1);
          if ((y.x - A.x - x * g) ** 2 + (y.z - A.z - b * g) ** 2 < y.rr && !(A === t && g === 0)) return false;
        }
        return true;
      };
      if (c(t, n)) return null;
      let d = 41, u = 0.31, l = (d * d - 1) / 2, h = [l], p = new Array(d * d);
      p[l] = t;
      for (let A = 0; A < h.length; A++) {
        let m = h[A], x = p[m], b = m % d, w = m / d | 0;
        if (A && c(x, n) && this.nav.wide(x, n, t.team, o)) {
          let y = [];
          for (let g = x; g !== t; g = g.prev) {
            let T = { x: g.x, z: g.z };
            for (y.unshift(T); g.prev !== t && c(g.prev.prev, T) && this.nav.wide(g.prev.prev, T, t.team, o); ) g = g.prev;
          }
          return y;
        }
        for (let y = -1; y <= 1; y++) for (let g = -1; g <= 1; g++) {
          let T = b + y, v = w + g, S = v * d + T;
          if (T < 0 || v < 0 || T >= d || v >= d || p[S] !== void 0) continue;
          let I = { x: t.x + (T - 20) * u, z: t.z + (v - 20) * u, prev: x };
          if (!this.nav.fits(I.x, I.z, t.team, o) || s.some((P) => (I.x - P.x) ** 2 + (I.z - P.z) ** 2 < P.rr)) {
            p[S] = null;
            continue;
          }
          !c(x, I) || !this.nav.wide(x, I, t.team, o) || (p[S] = I, h.push(S));
        }
      }
      return null;
    }
    steer(e, t, n, s, r, o) {
      let { nav: a, units: f } = this, c = Nt(e.kind), d = ht[e.kind], u = 0, l = 0, h = 0;
      if (f && s > 1e-3 && !e.detour) {
        let p = _0(e.px, e.pz);
        for (let A = -ho; A <= ho; A += ho) for (let m = p + A - 1; m <= p + A + 1; m++) for (let x = this.first[m]; x !== -1; x = this.next[x]) {
          let b = f[x];
          if (!b || b === e || b.post || b.climb || b.hp <= 0 || b === o) continue;
          let w = b.px - e.px, y = b.pz - e.pz, sharing=cvHarvestPair(e,b), g=(d+ht[b.kind])*(sharing?.8:1)+0.038, T = w * t + y * n;
          if (T < 1e-3 || T > g + s * 2.9) continue;
          let v = w * n - y * t;
          if (Math.abs(v) > g + 0.08) continue;
          let S = (b.vx || 0) * t + (b.vz || 0) * n, I = s - S;
          if (I <= 0.012 && T > g * 0.85) continue;
          let P = T - Math.sqrt(Math.max(0, g * g - v * v));
          if (P > Math.max(0.045, I * 2.5) || P > r) continue;
          let k = Ie(1 - P / (Math.max(0.05, I) * 2.7), 0.03, 1.2)*(sharing&&!e.returning?.45:1), L = HA(e, b), F = !a.friendly(e.team, b.team), D = S < -0.03;
          if (L && !e.focus && !b.focus) {
            if (e.forming && b.forming && !b.atSlot && b.destination && (b.destination.x - b.px) * t + (b.destination.z - b.pz) * n < -0.4 && k > u && Math.abs(v) < g * 0.94) {
              l = Math.abs(v) < 0.1 ? 1 : v > 0 ? -1 : 1, u = Math.max(0.5, k);
              continue;
            }
            if (e.forming || b.atSlot || e.rank < b.rank && !D) continue;
            if (!D && e.delay < 6) {
              h = Math.max(h, Math.min(0.85, k * 0.74));
              continue;
            }
          }
          F && e.order !== "move" || !F && b.order === "idle" && !b.focus || !D && Math.abs(v) > g * 0.87 || k <= u || (u = k, l = Math.abs(v) < (D ? 0.14 : 0.038) ? 1 : v > 0 ? -1 : 1, !D && S > s * 0.45 && !e.delay && (u *= 0.5));
        }
      }
      if (h > 0 && (s *= 1 - h), u > 0 && r > 0.09) {
        let p = l * Math.min(1.44, u * 1.55), A = Math.cos(p), m = Math.sin(p), x = s * (A * t + m * n), b = s * (A * n - m * t);
        if (a.fits(e.x + x, e.z + b, e.team, c)) {
          e.x += x, e.z += b;
          return;
        }
      }
      if (!a.fits(e.x + s * t, e.z + s * n, e.team, c)) {
        let p = Math.sign(t) * Math.min(s, Math.abs(r * t)), A = Math.sign(n) * Math.min(s, Math.abs(r * n));
        if (!a.fits(e.x, e.z + s * n, e.team, c) && Math.abs(p) > 1e-4) {
          a.slide(e, p, s * n, c);
          return;
        }
        if (!a.fits(e.x + s * t, e.z, e.team, c) && Math.abs(A) > 1e-4) {
          a.slide(e, s * t, A, c);
          return;
        }
      }
      a.slide(e, s * t, s * n, c);
    }
    resolve(e, t, n = false) {
      const gaps=this.gaps??=[]
      let { contacts: s, first: r, next: o, mass: a } = this, f = e.units;
      r.fill(-1);
      let c = 0;
      for (let h = 0; h < f.length; h++) {
        let p = f[h];
        if (p.post || p.climb || p.hp <= 0) continue;
        let A = _0(p.x, p.z), m = ht[p.kind];
        a[h] = Ib(p);
        for (let x = -ho; x <= ho; x += ho) for (let b = A + x - 1; b <= A + x + 1; b++) for (let w = r[b]; w !== -1; w = o[w]) {
          let y = f[w], g = p.x - y.x, T = p.z - y.z;
          if (Math.abs(g) > m + 0.96 || Math.abs(T) > m + 0.96) continue;
          let body=cvCrowdBody(p,y), v = body + 0.22;
          if(g*g+T*T<v*v){
            const soft=!n && (a[h]||a[w]) && e.nav.friendly(p.team,y.team) &&
              p.kind!=="villager" && y.kind!=="villager" &&
              (p.focus||y.focus||p.order==="attack"||y.order==="attack"||p.order==="idle"&&y.order==="idle")
            gaps[c>>1]=body+(soft?.2:0)
            s[c++]=h;s[c++]=w
          }
        }
        o[h] = r[A], r[A] = h;
      }
      let d = e.nav, u = 0, l = 0;
      for (let h = 0; h < t; h++) {
        let p = 0, A = h + e.ticks & 1;
        for (let m = 0; m < c; m += 2) {
          let x = A ? c - 2 - m : m, b = s[x], w = s[x + 1], y = f[b], g = f[w], v = gaps[x>>1], S = y.x - g.x, I = y.z - g.z, P = S * S + I * I;
          if (P >= v * v - 1e-5) continue;
          let k = Math.sqrt(P);
          if (k < 1e-5) {
            let le = (y.id * 19 + g.id * 31) * 2.399963;
            S = Math.cos(le), I = Math.sin(le);
          } else S /= k, I /= k;
          let L = v - k;
          L > p && (p = L);
          let F = a[b], D = a[w], U = F + D ? F / (F + D) : 0.5;
          if (!n && HA(y, g) && !y.focus && !g.focus && F && D) if (y.forming && g.forming) {
            let le = Math.hypot(y.x - y.destination.x, y.z - y.destination.z), ye = Math.hypot(g.x - g.destination.x, g.z - g.destination.z);
            U = Ie(0.5 + (ye - le) * 1.44, 0.014, 0.986);
          } else y.atSlot !== g.atSlot ? U = y.atSlot ? 0.94 : 0.06 : U = y.rank < g.rank ? 0.13 : 0.87;
          let H = Math.min(L + 5e-5, 0.4), q = H * U, Y = y.x, X = y.z;
          q && d.slide(y, q * S, q * I, Nt(y.kind));
          let se = D || !F ? H - ((y.x - Y) * S + (y.z - X) * I) : 0;
          if (se > 1e-5 && d.slide(g, -S * se, -I * se, Nt(g.kind)), F && D) {
            let le = v - ((y.x - g.x) * S + (y.z - g.z) * I);
            le > 2e-4 && le < 0.4 && d.slide(y, le * S, le * I, Nt(y.kind));
          }
        }
        if (u = Math.max(u, p), l = p, p < 1e-3) break;
      }
      return u > 0.18 || l > 0.02;
    }
    finish(e) {
      this.resolve(e, 9) && this.resolve(e, 10) && this.resolve(e, 14, true);
      for (let t of e.units) {
        if (t.post || t.climb || t.hp <= 0) continue;
        if (t.vx = t.x - t.px, t.vz = t.z - t.pz, t.action !== "walk" && t.action !== "carry") {
          t.delay = 0;
          continue;
        }
        let n = Math.hypot(t.vx, t.vz);
        t.walk += n, n < 0.015 && (t.action = "idle"), n > 0.035 && (t.angle = Math.atan2(t.vx, t.vz));
      }
    }
  };
  var eu = 12, uo = "Connect this wall to a finished gate, tower or citadel within 12 spans.", Jt = (i) => ["Infantry", "Shock"].includes(te[i]?.role), po = (i, e) => !!e.post && Jt(e.kind) && !i.get(e.post)?.site, Qo = (i) => i?.done && (i.kind === "tower" || i.kind === "keep"), Oa = (i) => i.kind === "keep" ? 6 : 4, us = (i, e) => !!e?.invaders?.some((t) => {
    let n = i.get(t);
    return n?.climb?.rise === 1 && !n.climb.out && n.hp > 0 && i.hostile(n.team, e.team);
  }), Mn = (i) => te[i]?.role === "Siege" && te[i].range > 2 && !te[i].large && i !== "trebuchet", Ga = ["auto", "one", "off"], Va = (i, e) => e?.postMode || (i.id === 0 && Me[e?.kind]?.line ? "off" : i.posts || "auto"), fr = (i) => i?.kind === "tower" ? 4 : i?.kind === "keep" ? 6 : 0, Ha = (i) => (Me[i?.kind]?.seats || 0) + fr(i);
  function Dr(i, e) {
    let t = Va(i, e);
    return t === "auto" ? Ha(e) : t === "one" && (e.kind === "tower" || e.kind === "keep") ? 1 : 0;
  }
  function tu(i, e, t, n = null) {
    if (!Ga.includes(t) && !(n && t === "inherit")) return 0;
    n || (e.posts = t);
    let s = 0;
    for (let r of n || i.towns[e.id]) {
      if (r.team !== e.id || r.hp <= 0 || !Me[r.kind].seats) continue;
      n && (t === "inherit" ? delete r.postMode : r.postMode = t);
      let o = r.seats.map((f) => i.get(f)).filter(Boolean);
      for (let f of i.armies[e.id]) !f.post && f.target === r.id && f.order === "post" && o.push(f);
      let a = Dr(e, r) - o.filter((f) => f.manual).length;
      for (let f of o) if (!(f.manual || f.gallery?.out)) {
        if (a > 0) {
          a--;
          continue;
        }
        f.post ? Jo(i, f) : i.idle(f);
      }
      s++;
    }
    return s && i.version++, s;
  }
// Mobile siege boarding: ordinary unit IDs and native post semantics; no new path footprint.
function sbCarrier(e){return e?.type==="unit"&&(e.kind==="ram"||e.kind==="siegeTower")}
function sbRanged(e){const k=te[e?.kind];return !!k&&!k.mounted&&k.role==="Ranged"&&k.range>2&&k.damage>0}
function sbRole(e,h){
 const k=te[e?.kind];return !!k&&(Jt(e.kind)&&!k.mounted&&k.range<=2||h.kind==="siegeTower"&&sbRanged(e))
}
function sbCap(h){return h.kind==="ram"?4:6}
function sbHost(g,u){const h=u?.post&&g.get(u.post);return sbCarrier(h)?h:null}
function sbReady(g,u,h,reserve=false){
 if(!sbCarrier(h)||g.get(h.id)!==h||h.hp<=0||h.team!==u?.team||h.post||!u||u.type!=="unit"||u.hp<=0||u.post||u.climb||u.sentry!=null||!sbRole(u,h))return false;
 const seats=(h.seats||[]).map(id=>g.get(id)).filter(p=>p?.hp>0);
 if(reserve)for(const p of g.armies[h.team])if(p!==u&&!p.post&&p.order==="post"&&p.target===h.id)seats.push(p);
 return seats.length<sbCap(h)&&(!sbRanged(u)||seats.filter(sbRanged).length<4)
}
// Boarding cannot use native early-stop distance to cross a wall or diagonal seal.
const sbDocks=new WeakMap();
function sbRegion(g,u,h){
 const a=g.nav.region(u,u.team);
 return a&&a===g.nav.region(h,u.team)?a:0
}
function sbReach(g,u,h){
 return $(u,h)<=1.42**2&&!!sbRegion(g,u,h)&&g.nav.wide(u,h,u.team,Nt(u.kind))
}
function sbDock(g,u,h){
 const team=u.team,nav=g.nav,reg=sbRegion(g,u,h),radius=Nt(u.kind);
 if(!reg)return null;
 const ok=q=>$(q,h)<=1.33**2&&nav.region(q,team)===reg&&nav.fits(q.x,q.z,team,radius)&&nav.wide(q,h,team,radius);
 const cached=sbDocks.get(u);
 if(cached?.host===h&&ok(cached.point))return cached.point;
 const angle=Math.atan2(u.z-h.z,u.x-h.x),spokes=[];
 for(const length of [1.18,1.00,.83])for(let j=0;j<12;j++){
   const a=angle+j*Math.PI/6,q={x:h.x+length*Math.cos(a),z:h.z+length*Math.sin(a)};
   if(ok(q))spokes.push(q);
 }
 for(const q of spokes.sort((a,b)=>$(u,a)-$(u,b))){
   if(!nav.route(u,q,.17,team,false,null,radius))continue;
   sbDocks.set(u,{host:h,point:q});return q;
 }
 return null
}
function sbSeat(g,h,u){
 const n=(h.seats||[]).filter(id=>sbRanged(g.get(id))).indexOf(u.id),j=Math.max(0,n),
  side=j%2?0.43:-0.43,depth=j>=2?-0.42:0.42,c=Math.cos(h.angle),s=Math.sin(h.angle)
 return {x:Ie(h.x+side*c+depth*s,.01,roadW-.01),z:Ie(h.z-side*s+depth*c,.01,g.height-.01)}
}
function sbBoard(g,u,h){
 if(!sbReady(g,u,h)||!sbReach(g,u,h))return false;
 sbDocks.delete(u);g.idle(u);u.post=h.id;u.order="posted";u.manual=true;u.squad="";
 (h.seats??=[]).push(u.id);
 const p=sbSeat(g,h,u);u.x=u.px=p.x;u.z=u.pz=p.z;u.cd=Math.max(u.cd,.25);g.version++;g.nextSectors=-1;
 g.event("order",u,"",u.team);return true
}
function sbOut(g,u,h,forced=false){
 if(!u||!h)return false;
 const index=(h.seats||[]).indexOf(u.id);
 if(index<0)return false;
 if(u.hp<=0){h.seats.splice(index,1);u.post=0;return true}
 const center=g.nav.open(h,u.team,2),reg=center&&g.nav.region(center,u.team);
 const free=q=>g.nav.fits(q.x,q.z,u.team,Nt(u.kind))&&
  g.nav.region(q,u.team)===reg&&!g.units.some(v=>v.hp>0&&!v.post&&v!==h&&$(v,q)<.67**2);
 // The live hull needs clearance. A destroyed hull does not: first try
 // adjacent free land, then the vacated footprint, preserving other seats.
 const p=reg&&(g.nav.open(h,u.team,forced?11:6,q=>$(h,q)>(forced?.67:1.45)**2&&free(q))||
              forced&&g.nav.open(h,u.team,1,free));
 if(!p&&!forced)return false;
 h.seats.splice(index,1);u.post=0;
 if(!p){g.destroy(u);return true}
 g.idle(u);u.manual=true;u.x=u.px=p.x;u.z=u.pz=p.z;g.version++;g.nextSectors=-1;
 if(forced)u.hp=Math.min(u.hp,Math.max(1,u.hp*.68));
 return true
}
function sbRide(g,u,h){
 const p=sbSeat(g,h,u);u.px=u.x;u.pz=u.z;u.x=p.x;u.z=p.z;u.action="idle";
 u.cd=Math.max(0,u.cd-Wt);
 if(!sbRanged(u))return;
 const n=g.stats(u),valid=x=>x?.hp>0&&!x.post&&g.hostile(u.team,x.team)&&
  (u.team!==0||g.seen(x))&&Vt(u,x)<=Dn(u,x,n.range);
 if(u.swing){if(!valid(g.get(u.swing.to)))u.swing=null;else if(g.resolveSwing(u))return;}
 if(u.cd>1e-4)return;
 let aim=g.get(u.focus);
 if(!valid(aim)){
  let distance=Infinity;aim=null;
  g.nearby(u,n.range+1,x=>{if(valid(x)){const d=$(u,x)+(x.type==="building"?16:0);if(d<distance){distance=d;aim=x}}},true,true,true)
 }
 if(aim){u.action="attack";u.angle=Math.atan2(aim.x-u.x,aim.z-u.z);g.beginStrike(u,aim)}
}
function sbDamage(t,r,a,n){return a&&sbCarrier(t)&&r?.role!=="Siege"&&!n.sbHeavy?(t.kind==="ram"?.45:.60):1}
function sbValidate(t,objects){
 for(const u of t.entities)if(u.type==="unit"){
  if(u.seats!=null){
   if(!sbCarrier(u)||u.post||!Array.isArray(u.seats)||u.seats.length>sbCap(u)||new Set(u.seats).size!==u.seats.length)throw Error("Invalid siege crew");
   let ranged=0;
   for(const id of u.seats){const p=objects.get(id);if(p?.type!=="unit"||p.team!==u.team||p.post!==u.id||p.order!=="posted"||p.gallery||p.climb||!sbRole(p,u)||$(p,u)>4)throw Error("Invalid siege passenger"); if(sbRanged(p)&&++ranged>4)throw Error("Too many siege tower shooters")}
  }
  if(u.post&&objects.get(u.post)?.type==="unit"&&!sbCarrier(objects.get(u.post)))throw Error("Invalid siege post");
  if(u.order==="post"&&sbCarrier(objects.get(u.target))&&(u.post||u.team!==objects.get(u.target).team||!sbRole(u,objects.get(u.target))))throw Error("Invalid boarding order");
 }
}

  function Gs(i, e, t = "") {if(sbCarrier(e))return sbRole({kind:i},e);if(e?.minePost)return i==="villager"||Jt(i);
    return typeof e == "string" && (e = { kind: e, upgrade: t }), Me[e?.kind]?.seats ? zs(i) || Jt(i) && fr(e) > 0 || e.kind === "keep" && Mn(i) : false;
  }
  var Vf = [[1, 0], [-1, 0], [0, 1], [0, -1]], WA = (i) => i === "gate" || i === "tower" || i === "keep";
  function iu(i, e, t, n, s) {
    let r = e.x + t, o = e.z + n;
    if (!gi(r, o, i.height)) return;
    let a = s?.get(Le(r, o)) || i.nav.occ[Le(r, o)];
    if (a && a.team === e.team && Me[a.kind]?.seats && a.hp > 0) return a;
  }
  function nu(i, e, t) {
    if (!Me[e.kind].line && e.kind !== "gate") return 0;
    let n = 0;
    for (let s = 0; s < 4; s++) {
      let [r, o] = Vf[s];
      for (let f = 0; f < e.rot; f++) [r, o] = [o, -r];
      let a = iu(i, e, r, o, t);
      a && (n |= (a.size > 1 ? 17 : 1) << s), s < 2 && e.kind === "gate" && a?.kind === "gate" && e.rot % 2 === a.rot % 2 && (n |= 256 << s);
    }
    return n;
  }
  function Wa(i, e) {
    let t = [e], n = /* @__PURE__ */ new Set([e.id]);
    for (let s of t) for (let [r, o] of Vf) {
      let a = iu(i, s, r, o);
      !a?.done || a.size !== 1 || n.has(a.id) || (a.x - e.x) ** 2 + (a.z - e.z) ** 2 >= 64 || e.kind === "gate" && (a.kind !== "gate" || e.rot % 2 !== a.rot % 2 || (e.rot % 2 ? r : o)) || (n.add(a.id), t.push(a));
    }
    return t.slice(1);
  }
  function qA(i, e) {
    let t = false;
    return i.nearby(e, 3.5, (n) => {
      i.friendly(e.team, n.team) && (t = true);
    }), t;
  }
  function Yn(i, e, t = null, n = 0) {
    if (!e?.done || e.hp <= 0 || !Me[e.kind]?.seats) return null;
    let s = (a) => (!n || a.id === n) && (!t || i.nav.route(t, a, 0.8, t.team));
    if (WA(e.kind)) return s(e) ? [e.id] : null;
    let r = [[e.id]], o = /* @__PURE__ */ new Set([e.id]);
    for (let a = 0; a < r.length; a++) {
      let f = r[a];
      if (f.length > eu) break;
      let c = i.get(f.at(-1));
      for (let [d, u] of Vf) {
        let l = iu(i, c, d, u);
        if (!l?.done || o.has(l.id)) continue;
        o.add(l.id);
        let h = f.concat(l.id);
        if (WA(l.kind)) {
          if (s(l)) return h;
        } else r.push(h);
      }
    }
    return null;
  }
  var $l = (i, e) => Jt(e) && fr(i) ? Me[i.kind].seats : i.kind === "keep" && Mn(e) ? 6 : 0;
  function dr(i, e, t, n) {
    if (!e?.done || !Gs(t, e) || e.hp <= 0) return 0;
    let s = $l(e, t), r = Me[e.kind], o = s === r.seats ? fr(e) : s ? r.engines : r.seats - (r.engines || 0);
    for (let a of e.seats) s === $l(e, i.get(a)?.kind) && o--;
    for (let a of (e.minePost?i.folk:i.armies)[e.team]) a !== n && !a.post && a.order === "post" && a.target === e.id && a.hp > 0 && s === $l(e, a.kind) && o--;
    return Math.max(0, o);
  }
  function Hf(i, e, t) {
    let n = $l(e, t.kind), s = n;
    for (let r of e.seats) {
      if (r === t.id) break;
      n === $l(e, i.get(r)?.kind) && s++;
    }
    return zA(e, s);
  }
  function su(i, e, t) {
    let { team: n, kind: s } = e, r = Nt(s), o = ht[s], a = i.teams[n].home, f = t;
    if (t.size && !i.nav.pass(t.x, t.z, n)) {
      let A = a.x - t.x, m = a.z - t.z, x = t.size / 2 + 0.51;
      f = Math.abs(A) > Math.abs(m) ? { x: t.x + Math.sign(A) * x, z: t.z } : { x: t.x, z: t.z + (Math.sign(m) || 1) * x };
    }
    let c = i.nav.open(f, n, 1) || i.nav.open(t, n);
    if (!c) return;
    let d = i.nav.footing(c, n, r), u = (A) => {
      for (let m of i.units) {
        if (m === e || m.hp <= 0 || m.post || m.climb) continue;
        let x = o + ht[m.kind] + 0.08;
        if ((A.x - m.x) ** 2 + (A.z - m.z) ** 2 < x * x) return false;
      }
      return true;
    }, l = i.nav.open(d, n, 3, (A) => i.nav.wide(d, A, n, r) && u(A));
    if (l) return l;
    let h = [{ x: Math.floor(d.x) + 0.5, z: Math.floor(d.z) + 0.5, steps: 0 }], p = /* @__PURE__ */ new Set([Le(d.x, d.z)]);
    for (let A of h) {
      if (A.steps === 6) break;
      for (let [m, x] of Vf) {
        let b = A.x + m, w = A.z + x;
        if (!i.nav.pass(b, w, n) || p.has(Le(b, w))) continue;
        let y = { x: b, z: w, steps: A.steps + 1 };
        if (u(y)) return y;
        p.add(Le(b, w)), h.push(y);
      }
    }
    return d;
  }
  function $0(i, e, t, n) {
    e.seats = e.seats.filter((r) => r !== t.id);
    for (let r of e.seats) {
      let o = i.get(r);
      if (!o || o.gallery || Jt(o.kind) && us(i, e)) continue;
      let a = Hf(i, e, o);
      o.x = o.px = a.x, o.z = o.pz = a.z;
    }
    let s = t.hp > 0 && su(i, t, n);
    t.post = 0, t.gallery = null, t.focus = 0, s && (t.x = t.px = s.x, t.z = t.pz = s.z), t.order === "posted" && i.idle(t);
  }
  function Wf(i, e, t, n) {
    t.post = e.id, i.idle(t), e.seats.push(t.id);
    let s = i.get(n.at(-1)), r = n.length > 1 ? s : Hf(i, e, t);
    t.x = t.px = r.x, t.z = t.pz = r.z, t.angle = i.teams[t.team].home.sign < 0 ? Math.PI : 0, n.length > 1 && (t.gallery = { path: n, at: n.length - 1, out: false, y: mxDeck(s) }), i.event("order", t, "", t.team);
  }
  function ec(i, e) {
    let t = i.gallery;
    !t || t.out === e || (t.at += t.out ? 1 : -1, t.out = e);
  }
  function Jo(i, e, t = false) {
    let n = i.get(e.post);
    if (!n) return false;
    if (sbCarrier(n))return sbOut(i,e,n,t);
    if (!t && Me[n.kind].line) {
      if (e.gallery) return ec(e, true), true;
      let r = Yn(i, n);
      return r ? (e.gallery = { path: r, at: 0, out: true, y: mxDeck(n) }, true) : false;
    }
    let s = t && e.gallery ? { x: e.x, z: e.z, size: 0 } : n;
    if(n.minePost)void(e.rd=undefined);return $0(i, n, e, s), i.idle(e), true;
  }
  function ZA(i, e, t) {
    let n = e.gallery, s = i.get(e.post), r = n.at + (n.out ? 1 : -1), o = i.get(n.path[r]);
    if (!o?.done || o.hp <= 0) {
      if ((n.out ? n.path.slice(0, n.at + 1) : n.path.slice(n.at)).every((h) => i.get(h)?.done)) {
        ec(e, !n.out), i.idle(e), e.manual && i.event("error", e, n.out ? "Wall breached. Returning to the stairs." : "Stairs cut off. Holding the wall.", e.team);
        return;
      }
      $0(i, s, e, { x: e.x, z: e.z, size: 0 }), e.hp = Math.max(1, e.hp * 0.68), i.idle(e);
      return;
    }
    let a = o.x - e.x, f = o.z - e.z, c = Math.hypot(a, f), d = Math.min(c, i.stats(e).speed * t), u = c > 1e-4 ? d / c : 1;
    e.x += a * u, e.z += f * u, e.angle = Math.atan2(a, f), n.y += (mxDeck(o) - n.y) * u, e.walk += d, e.action = "walk", !(d + 1e-3 < c) && (n.at = r, n.out && r === n.path.length - 1 ? $0(i, s, e, o) : !n.out && !r && (e.gallery = null));
  }
  var XA = 2.3, ru = (i) => i.faction === "france" && i.age >= 3 ? 2 : 1.65, ou = (i) => te[i].mounted && te[i].range < 2, au = (i) => !te[i].mounted && te[i].counter === "Cavalry", ps = (i,g) => i.steady >= 8 && canBrace(i.kind,g?.teams?.[i.team]), Ko = (i) => i.momentum >= XA, YA = (i, e, t) => ((e.x - i.x) * Math.sin(t) + (e.z - i.z) * Math.cos(t)) / Math.max(1e-3, Math.sqrt($(i, e)));
  function canBrace(kind,team) {
    return au(kind) || (kind === "samurai" && team?.faction === "japan");
  }
  function jA(i, e) {
    let t = Math.hypot(i.vx || 0, i.vz || 0), n = i.rxUntil>e || i.order === "hold" || i.deploy && i.atSlot || i.guard && $(i, i.guard) < 0.22;
    if (n && t < 0.04 ? (i.steady || (i.front = i.rxUntil>e ? i.front : (i.facing ?? i.angle)), i.steady = Math.min(8, (i.steady || 0) + (i.rxUntil>e ? 2 : 1))) : i.steady = 0, !(!ou(i.kind) || i.swing && !i.swing.spent)) {
      if (n || i.soTurn?.until>e || e < i.recover || i.rxRelief?.phase==="withdraw") {
        i.momentum = 0;
        return;
      }
      if (t >= 0.095 && t <= 0.53 && (i.action === "walk" || i.action === "carry")) {
        let s = Math.atan2(i.vx, i.vz);
        (!i.momentum || Math.cos(s - i.runAngle) < 0.7) && (i.runAngle = s, i.momentum = 0), i.momentum = Math.min(XA, i.momentum + t), i.running = e;
      } else e - i.running > 0.35 && (i.momentum = 0);
    }
  }
  function QA(i, e, t, n = true) {
    let s = 1, r = t.steady ? t.front : t.angle, o = YA(t, e, r), a = o < -0.42 && !(t.rout > 0) && (t.steady || t.focus || t.order === "attack" || i.time - t.lastSwing < 1.8);
    return Ko(e) && YA(e, t, e.runAngle) > 0.62 && (n && (e.recover = i.time + 4), ps(t,i) && o >= 0.42 ? (s = 0.42, n && (e.cd += 0.72, e.recoil = i.time, i.event("brace", t, "", t.team, e), moBlow(i, e, t, "brace"))) : (s = ru(i.teams[e.team]), n && (t.recoil = i.time, t.cd = Math.max(t.cd, 0.4), i.event("charge", t, "", e.team, e), moBlow(i, e, t, "charge")))), a && (s *= 1.35, n && (i.event("flank", t, "", e.team, e), moBlow(i, e, t, "flank"))), n && (e.momentum = 0, e.lastSwing = i.time), s;
  }
  var Pb = { 2: [[45, 87], [83, 41]], 3: [[64, 90], [99, 40], [29, 40]], 4: [[34, 90], [94, 90], [94, 38], [34, 38]], 5: [[28, 89], [64, 105], [100, 89], [88, 34], [40, 34]], 6: [[22, 89], [64, 105], [106, 89], [106, 39], [64, 23], [22, 39]], 7: [[17, 88], [47, 103], [81, 103], [111, 88], [106, 39], [64, 23], [22, 39]], 8: [[17, 88], [47, 103], [81, 103], [111, 88], [111, 40], [81, 25], [47, 25], [17, 40]] }, tc = (i = 2) => Ie(Math.floor(Number(i) || 2), 2, 8), lu = (i, e) => Ie(tc(e), 2, tc(i));
  function qf(i, e) {
    return i === 2 ? "1 vs 1" : e === i ? i + " free-for-all" : e === 2 ? Math.ceil(i / 2) + " vs " + Math.floor(i / 2) : i % e === 0 ? e + " teams of " + i / e : Array.from({ length: e }, (t, n) => Math.ceil((i - n) / e)).join(" vs ");
  }
  var Zf = (i) => tc(i) >= 5 ? 256 : 128;
  function cu(i = 2, e = 2, t = Zf(i)) {
    let n = tc(i), s = lu(n, e), r = [], o = Array.from({ length: s }, (a, f) => f);
    s >= 4 && o.splice(Math.floor(s / 2), 0, o.splice(1, 1)[0]);
    for (let a of o) for (let f = a; f < n; f += s) r.push(f);
if(t===248)return crossHomes(n,s);    return Array.from({ length: n }, (a, f) => {
      let [c, d] = Pb[n][r.indexOf(f)];
if(t===192)return {x:96,z:d>64?154:38,sign:d>64?1:-1};      return { x: c, z: d * t / 128, sign: d > 64 ? 1 : -1 };
    });
  }
  function mo(i = {}) {
    let e = i.faction || "vale", t = i.enemy || "fjord", n = e === t && !i.realms ? e === "fjord" ? "vale" : "fjord" : t, s = tc(i.players), r = lu(s, i.alliances), o = [e, n, ...Object.keys(Ht).filter((a) => a !== e && a !== n)];
    return (worldWidth(i)>128?worldHomes(cu(s,r),worldWidth(i)):cu(s,r,i.road?roadWidth(i):i.height)).map((a, f) => {
      let c = f % r, d = f === 0 ? e : f === 1 ? n : i.realms?.[f];
      return Object.hasOwn(Ht, d) || (d = o[f]), { id: f, alliance: c, home: a, faction: d, color: Ui[f] };
    });
  }
  function JA(i = {}) {
    let e = mo(i);
    return { faction: e[0].faction, enemy: e[1].faction, players: e.length, ...(i.road?{road:i.road,fronts:i.fronts!==false,height:roadWidth(i),...(i.crossings?{crossings:true}:{})}:worldWidth(i)>128?{worldSize:i.worldSize,height:worldHeight(i)}:{height:i.height??Zf(e.length)}), alliances: lu(e.length, i.alliances), realms: e.map((t) => t.faction), map: i.map || "river", mode: i.mode || "normal", seed: i.seed ?? 31415, ...(i.war?{war:1}:{}) };
  }
  var $t = (i) => i.id<0?"Frontier":Ht[i.faction].short + " \xB7 " + (i.id + 1);
  var _A = { standard: "Standard", press: "Press", finish: "Finish" }, KA = { press: { minimum: 14, health: 70, line: 5, interval: 54 }, finish: { minimum: 10, health: 55, line: 3, interval: 30 } };
  // Same staging envelope for the Military panel and dispatch. Large formations
// have deep rear ranks. A safe engine needn't touch its exact assigned slot.
function mxRadius(n){return Math.max(12,Math.ceil(Math.sqrt(n)*1.45))}
function mxSiege(u){const v=te[u.kind];return v.role==='Siege'&&v.damage>0&&!v.cover&&v.siege>=1.4}
function mxStage(g,t,u,r){
 if(!t.fob){
  const stage=stMusterStates.get(t);
  if(stage?.g===g&&stage.point&&g.time>=stage.pause&&$(u,stage.point)<=14**2&&['guard','idle'].includes(u.order))return true;
  return $(u,t.home)<=22**2&&['guard','idle'].includes(u.order);
 }
 return u.forward&&u.guard&&u.order==='guard'&&$(u,t.fob)<=r*r
}
// Keep infantry columns within a short screen of the leading engine. This
// controls travel speed only. It never changes combat, damage or attack rate.
function mxEscort(g,group,dest){
 const engines=group.filter(mxSiege)
 for(const u of engines){
  if(u.kind==='ram'&&u.band&&$(u,dest)<42**2){
   // Leave the rear formation slot to approach from the current lane.
   u.band=0;g.guides.delete(u.id)
  }
 }
 const lead=engines.sort((a,b)=>$(a,dest)-$(b,dest)||a.id-b.id)[0]
 for(const u of group){
  if(te[u.kind].role==='Siege'||u.manual||u.post||u.climb)continue
  if(!lead||u.focus||u.action==='attack'||$(lead,dest)<(g.stats(lead).range+4)**2){u.pace=0;continue}
  const gap=Math.sqrt($(lead,dest))-Math.sqrt($(u,dest))
  const speed=g.stats(lead).speed
  const screen=lead.kind==='ram'?-3.5:5
  u.pace=Math.max(.33,Math.min(2.35,speed+(screen-gap)*.23))
 }
}
// A campaign objective is a destination, not a target lock. Keep the mission,
// formation and orders; an engagement only replaces the unit's immediate focus.
// Private 1v1 lab. All state is ephemeral and belongs to this game or unit.
// Native recruitment, authorization and the selection of the field force precede this policy.
const duelCfg=Object.freeze({"minBody":11,"minScreen":8,"maxWing":6,"share":0.28,"offset":7.5,"maxEtaGap":5,"maxDelay":3,"minimumHP":0.62,"localRange":27,"expire":19,"refresh":16,"advance":3.5,"columnMin":8,"approachMin":24,"routeBudget":0.58,"routeExtra":34,"arrivalShare":0.88,"regroup":10,"stall":6,"shiftRadius":7,"shiftExtra":7});
const duelTeams=new WeakMap(),duelWings=new WeakMap(),duelTargets=new WeakMap();
function duelCheck(g){
 const t=g.me;
 return g.options.players===2&&g.options.alliances===2&&!g.trial&&g.winner===null&&
   !t.out&&t.id===0&&t.orders.army&&t.policy.army==="campaign"&&t.campaignTempo==="press"&&
   !t.fob&&!g.options.road&&t.rallyUntil<=g.time&&g.hostile(0,1)&&!g.teams[1].out&&
   !(t.focusUntil>g.time&&t.target!==1);
}
function duelActive(g,u){
 return u?.team===0&&u.hp>0&&!u.manual&&!u.post&&!u.climb&&!u.gallery&&!u.regroup&&!u.homeGuard&&
   !u.forward&&!u.rd&&!u.onWatch&&!(u.raidUntil>g.time)&&!(u.aidUntil>g.time)&&
   !/^(watch|patrol|recon|survey|relief)/.test(u.squad||"")&&
   ["screen","scoutedMarch","field-expedition","field-expedition-siege","breach","assault"].includes(u.tactic)&&
   cvCampaignUnit(g,u);
}
function duelOwner(g,u,s){
 return !!s&&s.game===g&&s.token===duelTeams.get(g)&&s.destination===u.destination&&
   s.mission===u.mission&&s.band===u.band&&s.order===u.order&&s.tactic===u.tactic&&
   s.target===u.target&&duelCheck(g)&&duelActive(g,u);
}
function duelStamp(g,u){
 return {game:g,token:duelTeams.get(g),destination:u.destination,mission:u.mission,band:u.band,
   order:u.order,tactic:u.tactic,target:u.target};
}
function duelHome(g){
 const t=g.me,h=g.get(t.hall);
 return h?.done&&h.hp>h.max*.48&&g.time-(h.hit??-100)>7&&
   !(t.danger>=5&&g.armies[1].some(u=>g.seen(u)&&u.hp>0&&!u.post&&$(u,h)<18**2));
}
function duelCore(o){return o?.kind==="hall"||svTrains(o?.kind)}
function duelFort(o){return o?.done&&["tower","keep"].includes(o.kind)}
function duelVisible(g,o){return o?.team===1&&g.seen(o)&&o.hp>0&&!o.post&&!o.climb}
function duelPoint(p){return [Math.round(p.x*100)/100,Math.round(p.z*100)/100]}
function duelDist(a,b){return Math.sqrt($(a,b))}
function duelWing(g,u){
 const w=duelWings.get(u);
 if(!w)return null;
 if(!duelOwner(g,u,w)||w.plan.closed||g.time>w.plan.expires||u.hp<u.max*.42||u.stuck>=2){
   duelWings.delete(u);return null;
 }
 return w;
}
// Supply an intermediate goal only. The native movement, collision resolver,
// order, march destination, formation identity, and player override stay intact.
function duelFollow(g,u){
 if(duelLaneFollow(g,u))return true;
 const w=duelWing(g,u);
 if(!w||w.through)return false;
 const p=w.plan;
 if(duelDist(u,w.point)>1.25){
   if(!g.explored[Le(w.point.x,w.point.z)]||!g.nav.fits(w.point.x,w.point.z,0,Nt(u.kind))){
     duelWings.delete(u);return false;
   }
   g.move(u,w.point,.85,false);return true;
 }
 if(w.arrived==null){
   w.arrived=g.time;
   g.stTrace?.("duel-turn",p.id,u.id,duelPoint(u),duelPoint(w.point));
 }
 if(g.time<p.release&&g.time-w.arrived<duelCfg.maxDelay&&!u.focus&&g.time-(u.hit??-100)>2)return true;
 w.through=true;
 g.stTrace?.("duel-inward",p.id,u.id,duelPoint(u),p.prey);
 return false;
}
function duelAim(g,u){
 const a=duelTargets.get(u);
 if(!a||a.end<g.time||!duelOwner(g,u,a))return null;
 const target=g.get(a.id);
 if(!duelVisible(g,target)||Vt(u,target)>a.reach+.75||u.stuck>=2||u.breach)return null;
 return target;
}
// A falling objective normally idles every troop whose mission referenced it.
// Only take over an already delegated order, on sight, close to the breach.
function duelHandOff(g,u){
 if(!duelCheck(g)||!duelActive(g,u)||!duelHome(g)||!u.mission||g.get(u.mission))return false;
 const memory=duelTeams.get(g)?.seenCore?.get(u.mission);
 if(!memory||g.time-memory.time>2||$(u,memory)>23**2||u.hp<u.max*.38)return false;
 const candidates=g.towns[1].filter(b=>duelVisible(g,b)&&duelCore(b)&&$(b,memory)<22**2&&Vt(u,b)<19)
   .sort((a,b)=>Number(b.kind==="hall")-Number(a.kind==="hall")||Number(b.done)-Number(a.done)||
     (Vt(u,a)+a.hp/a.max*3)-(Vt(u,b)+b.hp/b.max*3)||a.id-b.id);
 for(const b of candidates.slice(0,4)){
   const reach=Dn(u,b,g.stats(u).range),d=Vt(u,b);
   if(d>reach&&stObjectiveRoute(g,u,b,reach,Nt(u.kind))==null)continue;
   const prior=u.mission;
   if(g.command(u,"attack",b,false)){
     u.tactic=mxSiege(u)?"breach":"screen";u.mission=b.id;
     const state=duelTeams.get(g);
     state.seenCore.set(b.id,{x:b.x,z:b.z,time:g.time});
     state.follow.set(u,{...duelStamp(g,u),point:{x:b.x,z:b.z}});
     g.stTrace?.("duel-transfer",u.id,prior,b.id,b.kind,b.done,duelPoint(u));
     return true;
   }
 }
 return false;
}
function duelForget(g,u){
 const state=duelTeams.get(g),next=state?.follow.get(u);
 if(!next)return;
 if(!duelOwner(g,u,next)){state.follow.delete(u);return;}
 const b=g.get(u.target);
 if(!b||g.seen(b))return;
 state.follow.delete(u);
 // Resume toward the last observed point only, never chase an unseen building.
 if(g.command(u,"march",next.point,false))u.tactic="scoutedMarch";
}
function duelPlan(g,state,force,contacts){
 const C=duelCfg;
 const free=force.filter(u=>!mxSiege(u)&&u.order==="march"&&u.destination&&!u.focus&&!u.swing&&
   u.hp>=u.max*C.minimumHP&&u.stuck<1&&g.time-(u.hit??-100)>2);
 if(free.length<3||force.filter(u=>!mxSiege(u)).length<C.minBody)return "small-or-engaged";
 const center=Mi(free);
 const close=free.filter(u=>$(center,u)<13**2);
 if(close.length<4||$(center,g.me.home)<12**2)return "assembling";
 const attacking=force.filter(u=>$(u,center)<18**2);
 const guard=attacking.filter(u=>!mxSiege(u));
 const count=Math.min(C.maxWing,Math.floor(guard.length*C.share),guard.length-C.minScreen,close.length);
 if(count<3)return "screen-reserve";
 const axis=Mi(close.map(u=>u.destination)),span=duelDist(axis,center);
 if(span<4)return "arriving";
 const fx=(axis.x-center.x)/span,fz=(axis.z-center.z)/span;
 const rank=o=>o.type==="unit"?te[o.kind].role==="Siege"?9:te[o.kind].range>2?7:0:
   duelCore(o)?(o.kind==="hall"?6:8):duelFort(o)?4:0;
 const picks=contacts.filter(o=>rank(o)>0&&$(o,center)<=C.localRange**2&&
   (o.x-center.x)*fx+(o.z-center.z)*fz>6&&$(o,center)>=8**2);
 if(!picks.length)return "no-exposed-contact";
 const score=o=>rank(o)-.34*duelDist(o,center)-.13*duelDist(o,axis);
 picks.sort((a,b)=>score(b)-score(a)||a.id-b.id);
 const prey=picks[0],dist=duelDist(prey,center),dx=(prey.x-center.x)/dist,dz=(prey.z-center.z)/dist;
 const plans=[];
 const guards=contacts.filter(o=>o.type==="unit"?te[o.kind].damage>0:duelFort(o));
 const comp=guard.map(u=>Math.min(g.stats(u).speed,u.pace||Infinity)).sort((a,b)=>a-b);
 const pace=comp[Math.floor(comp.length*.35)];
 const mainETA=Math.max(0,(dist-4)/Math.max(.6,pace));
 const threats=p=>guards.reduce((sum,o)=>sum+(duelDist(o,p)<(o.type==="unit"?4:g.stats(o).range+2)?(o.type==="unit"?1:5):0),0);
 for(const sign of [-1,1]){
   const lead=Math.min(13,dist*.59),wide=Math.min(C.offset,Math.max(5.5,dist*.45));
   const raw={x:center.x+dx*lead-dz*wide*sign,z:center.z+dz*lead+dx*wide*sign};
   if(!gi(raw.x,raw.z,g.height)||!g.explored[Le(raw.x,raw.z)])continue;
   const turn=g.nav.open(raw,0,2,p=>g.explored[Le(p.x,p.z)]&&g.nav.watchSpace(p,0));
   if(!turn||Math.abs((turn.x-center.x)*dz-(turn.z-center.z)*dx)<4.5)continue;
   const danger=threats(turn);
   if(danger>=4)continue;
   const speed=u=>g.stats(u).speed;
   const sorted=close.slice().sort((a,b)=>(duelDist(a,turn)/speed(a)-duelDist(b,turn)/speed(b))||
     b.hp/b.max-a.hp/a.max||a.id-b.id);
   const routes=[];
   for(const u of sorted.slice(0,count+3)){
     if(routes.length>=count)break;
     const j=routes.length,off=(j%3-1)*1.12,back=Math.floor(j/3)*1.18;
     const p={x:turn.x-dz*off-dx*back,z:turn.z+dx*off-dz*back};
     const width=Nt(u.kind);
     if(!gi(p.x,p.z,g.height)||!g.explored[Le(p.x,p.z)]||!g.nav.fits(p.x,p.z,0,width))continue;
     const outward=stObjectiveRoute(g,u,p,.85,width);
     if(!outward||outward.length>duelDist(u,p)*1.42+1)continue;
     const range=Dn(u,prey,g.stats(u).range);
     const inward=stObjectiveRoute(g,p,prey,range,width);
     if(!inward||inward.length>duelDist(p,prey)*1.45+1)continue;
     const length=outward.length+inward.length;
     const eta=length/Math.max(.6,Math.min(speed(u),u.pace||Infinity));
     if(eta-mainETA>C.maxEtaGap||mainETA-eta>C.maxEtaGap+C.maxDelay||length>dist*1.65+3)continue;
     routes.push({u,p,eta,length,outward:outward.length});
   }
   if(routes.length<3)continue;
   const members=new Set(routes.map(r=>r.u)),main=attacking.filter(u=>!members.has(u));
   if(main.filter(u=>te[u.kind].range<2&&!mxSiege(u)).length<3||main.filter(u=>te[u.kind].range>=2&&!mxSiege(u)).length<2)continue;
   const eta=routes.reduce((s,r)=>s+r.eta,0)/routes.length;
   const cost=Math.abs(mainETA-eta)+danger*2+(duelDist(turn,prey)*.15)-.6*routes.length;
   plans.push({cost,sign,turn,routes,main,eta});
 }
 if(!plans.length)return "route-risk-or-timing";
 const {routes,main,eta,sign,turn}=plans.sort((a,b)=>a.cost-b.cost)[0];
 const release=g.time+routes.reduce((s,r)=>s+r.outward/g.stats(r.u).speed,0)/routes.length+
   Math.min(C.maxDelay,Math.max(0,mainETA-eta));
 const plan={id:++state.serial,prey:prey.id,at:g.time,center,point:{x:prey.x,z:prey.z},
   release,expires:g.time+Math.min(C.expire,Math.max(mainETA,eta)+6),main:main.map(u=>u.id),wing:routes.map(r=>r.u.id)};
 for(const {u,p} of routes)duelWings.set(u,{...duelStamp(g,u),plan,point:p});
 state.plan=plan;state.next=g.time+C.refresh;
 g.stTrace?.("duel-plan",{id:plan.id,prey:prey.id,kind:prey.kind,center:duelPoint(center),goal:duelPoint(prey),
   side:sign,turn:duelPoint(turn),main:plan.main,wing:plan.wing,mainETA,wingETA:eta,release,expires:plan.expires,
   routes:routes.map(r=>[r.u.id,...duelPoint(r.u),...duelPoint(r.p),r.length,r.eta])});
 return null;
}
// Assign immediate focus for one decision interval. Actions continue through
// runUnit, including strike wind-up, projectile travel, armor and line checks.
function duelFocus(g,state,body,contacts){
 const core=contacts.filter(o=>o.type==="building"&&duelCore(o));
 for(const o of core)state.seenCore.set(o.id,{time:g.time,x:o.x,z:o.z});
 for(const [id,o] of state.seenCore)if(g.time-o.time>4)state.seenCore.delete(id);
 const active=contacts.filter(o=>o.type==="unit"&&(te[o.kind].damage||te[o.kind].heal||o.kind==="villager"));
 const forts=contacts.filter(o=>o.type==="building"&&duelFort(o));
 const claims=new Map();
 for(const u of body.slice().sort((a,b)=>Number(mxSiege(b))-Number(mxSiege(a))||a.id-b.id)){
   if(u.breach||u.swing||u.stuck>=2)continue;
   const w=duelWing(g,u),siege=mxSiege(u),s=g.stats(u),range=s.range;
   const near=active.filter(a=>$(a,u)<(Math.max(6,range+1))**2);
   const engaged=near.some(a=>a.kind!=="villager"&&Vt(u,a)<Math.max(3,range));
   const aimed=core.concat(forts,near);
   let best=null,cost=Infinity,reach=0;
   for(const o of aimed){
     const edge=Vt(u,o),r=Dn(u,o,range),worker=o.kind==="villager",structure=o.type==="building";
     if(!structure&&siege)continue;
     if(structure&&_o(g,u,o))continue;
     const threat=duelFort(o);
     const foundation=structure&&o.kind==="hall"&&!o.done;
     const key=structure&&duelCore(o);
     const repairing=worker&&["repair","build"].includes(o.order)&&core.some(b=>b.id===o.target);
     if(worker&&!repairing&&!w)continue;
     const step=structure?(siege?duelCfg.advance:engaged?0:1.8):(w?.through?3:1.2);
     if(edge>r+step||edge>r&&w&&!w.through)continue;
     if(edge>r+.2&&!g.nav.wide(u,o,0,Nt(u.kind))&&
       stObjectiveRoute(g,u,o,r,Nt(u.kind))==null)continue;
     if(structure&&!siege&&engaged&&!foundation&&!(o.hp<o.max*.12)&&!w?.through)continue;
     if(!structure&&!repairing&&!w?.through&&!(te[o.kind].role==="Siege"))continue;
     let rank=structure?(foundation?-36:threat?-16:o.kind==="hall"?-19:-14):
       (repairing?-32:te[o.kind].role==="Siege"?-25:te[o.kind].range>2?-18:worker?-12:-8);
     if(structure&&key&&o.done&&o.hp<o.max*.28)rank-=7;
     if(threat&&o.done&&Vt(o,u)<g.stats(o).range+1)rank-=6;
     if(w?.through&&w.plan.prey===o.id)rank-=6;
     if(edge>r)rank+=(edge-r)*3;
     rank+=edge*.25+(claims.get(o.id)||0)*(structure?.38:3);
     if(o.id===u.focus)rank-=1.1;
     if(rank<cost){best=o;cost=rank;reach=r+step;}
   }
   if(best){
     const old=duelTargets.get(u);
     if(old?.id!==best.id||old.end<g.time-.1)g.stTrace?.("duel-focus",u.id,best.id,best.kind,
       best.type==="building"?best.done:null,w?.plan.id||0,duelPoint(u),duelPoint(best));
     duelTargets.set(u,{...duelStamp(g,u),id:best.id,reach,end:g.time+1});
     claims.set(best.id,(claims.get(best.id)||0)+1);
   }
 }
}
function duelTick(g){
 if(g.ticks%10){duelLaneFinalCheck(g);return;}
 let state=duelTeams.get(g);
 if(!duelCheck(g)||!duelHome(g)){
   if(state){
     if(state.column)duelLaneClose(g,state.column,"home-or-order");
     if(state.plan)g.stTrace?.("duel-close",state.plan.id,"ownership-or-home");
     duelTeams.delete(g);
     for(const u of g.armies[0]){
       const a=duelTargets.get(u);
       if(a&&a.token===state&&!u.manual&&a.id===u.focus&&u.destination===a.destination&&u.tactic===a.tactic)u.focus=0;
       duelWings.delete(u);duelTargets.delete(u);
     }
   }
   return;
 }
 if(!state){
   state={next:0,serial:0,plan:null,follow:new WeakMap(),seenCore:new Map(),report:0};
   duelTeams.set(g,state);
 }
 const body=g.armies[0].filter(u=>duelActive(g,u));
 const p=state.plan;
 if(p){
   const main=body.filter(u=>p.main.includes(u.id)),wing=body.filter(u=>p.wing.includes(u.id)&&duelWing(g,u));
   const target=g.get(p.prey);
   const reason=g.time>p.expires?"expired":main.length<5?"screen-lost":wing.length<2?"wing-lost":
     !duelVisible(g,target)?"contact-lost":$(target,p.point)>7**2?"target-moved":null;
   if(reason){
     p.closed=true;state.plan=null;g.stTrace?.("duel-close",p.id,reason,main.length,wing.length);
   }
 }
 if(!body.length){duelLaneClose(g,state.column,"no-duty");return;}
 const contacts=[...g.towns[1],...g.folk[1]].filter(o=>duelVisible(g,o));
 duelColumns(g,state,body,contacts);
 if(!state.column&&!state.plan&&g.time>=state.next){
   state.next=g.time+3;
   const why=duelPlan(g,state,body,contacts);
   if(why&&(why!==state.last||g.time>=state.report)){
     state.last=why;state.report=g.time+20;
     g.stTrace?.("duel-straight",why,body.length,duelPoint(Mi(body)));
   }
 }
 duelFocus(g,state,body,contacts);
}

// D003. A route belongs to a single native march. No orders, new members, or
// stored enemy references. Costs are computed only from the player's view.
const duelLaneSeats=new WeakMap(),duelLaneTried=new WeakMap();
function duelCell(i){return {x:i%roadW+.5,z:Math.floor(i/roadW)+.5}}
function duelThreats(g,contacts){
 const result=[];
 for(const o of contacts){
   const building=o.type==="building";
   if(building?!(duelFort(o)||o.kind==="lookout"&&o.done&&g.stats(o).damage):
      !(te[o.kind]?.damage&&te[o.kind].role!=="Worker"))continue;
   const reach=g.stats(o).range+1;
   result.push({o,r:building?reach:Math.max(4,Math.min(10,reach))});
 }
 return result;
}
function duelUnsafe(guards,pt,margin=0){
 return guards.some(({o,r})=>Vt(pt,o)<=r+margin);
}
// A station can be outside a fort's range even though the approach
// skims the near corner. Allow space for the front ranks to fan out.
function duelSkirts(guards,a,b){
 const dx=b.x-a.x,dz=b.z-a.z,span=Math.max(.001,dx*dx+dz*dz);
 for(const {o,r} of guards){
   if(o.type!=="building")continue;
   const t=Math.max(0,Math.min(1,((o.x-a.x)*dx+(o.z-a.z)*dz)/span));
   if(Vt({x:a.x+t*dx,z:a.z+t*dz},o)<Math.max(11,r+2))return true;
 }
 return false;
}
function duelLand(g,contacts,party){
 const W=roadW,H=g.height,n=W*H,area=new Uint8Array(n);
 // Unknown tiles are closed. Do not copy the live occupancy array. In
 // particular, a new invisible wall cannot affect route scores.
 for(let i=0;i<n;i++)area[i]=g.explored[i]?g.nav.grid[i]:3;
 const nav=new La(area,[0,1]),risk=new Float32Array(n),danger=new Uint8Array(n);
 const barrier=new Uint8Array(n),space=new Uint8Array(n);
 const paint=(p,r,add,unsafe=0)=>{
   for(let z=Math.max(0,Math.floor(p.z-r));z<=Math.min(H-1,p.z+r);z++)
    for(let x=Math.max(0,Math.floor(p.x-r));x<=Math.min(W-1,p.x+r);x++){
     const i=z*W+x;
     if(!g.explored[i])continue;
     const d=Math.hypot(x+.5-p.x,z+.5-p.z);
     if(d>r)continue;
     risk[i]=Math.min(15,risk[i]+add*(1-.56*d/r));
     if(unsafe&&d<=unsafe)danger[i]=1;
    }
 };
 const mark=o=>{
   if(!o||!o.size||!gi(o.x,o.z,H))return;
   nav.mark(o);
   if(["wall","gate","palisade"].includes(o.kind)&&o.team!==0){
     paint(o,3.7,1.38);
     for(let z=o.z-o.size/2;z<o.z+o.size/2;z++)
      for(let x=o.x-o.size/2;x<o.x+o.size/2;x++)if(gi(x,z,H))barrier[Le(x,z)]=1;
   }
 };
 for(const o of g.towns[0])mark(o);
 for(const o of g.nodes||[])if(g.seen(o))mark(o);
 for(const o of g.sites||[])if(o?.type==="site")mark(o);
 for(const o of contacts){
   if(o.type==="building"){
     mark(o);
     if(duelFort(o)||o.kind==="lookout"&&o.done&&g.stats(o).damage>0){
       const r=g.stats(o).range+o.size/2+1;
       paint(o,r+2,6,r);
     }
   }else if(te[o.kind]?.damage>0&&te[o.kind].role!=="Worker"){
     const r=Math.min(10,Math.max(4,g.stats(o).range+2));
     paint(o,r+1,2,r);
   }
 }
 // Penalize an occupied exit without moving the troops already there.
 const our=new Set(party);
 for(const u of g.armies[0])if(!our.has(u)&&u.hp>0&&!u.post&&
    (u.jam||u.delay>=3||u.order==="hold"||u.action==="attack"))paint(u,2.6,.58);
 // Two sweeps of a Chebyshev distance transform. The center of a wide
 // opening is cheaper than a path skimming a wall or a corner.
 for(let i=0;i<n;i++){
   const x=i%W;
   if(!nav.walkable(i,0))continue;
   space[i]=Math.min(6,x?space[i-1]+1:1,i>=W?space[i-W]+1:1,
      i>=W&&x?space[i-W-1]+1:1,i>=W&&x<W-1?space[i-W+1]+1:1);
 }
 for(let i=n-1;i>=0;i--){
   if(!space[i])continue;
   const x=i%W;
   space[i]=Math.min(space[i],x<W-1?space[i+1]+1:1,i<n-W?space[i+W]+1:1,
      i<n-W&&x?space[i+W-1]+1:1,i<n-W&&x<W-1?space[i+W+1]+1:1);
   risk[i]+=space[i]===1?1.1:space[i]===2?.36:space[i]===3?.08:0;
 }
 return {nav,area,risk,danger,space,barrier,guards:duelThreats(g,contacts)};
}
// One weighted search reaches all candidate faces. No traversal through
// hostile masonry, unseen ground or diagonal corners. Physical movement
// remains with the original unit navigator and crowd resolver.
function duelCosts(land,start,maxCost){
 const {nav,space,risk}=land,W=roadW,n=space.length;
 const cost=new Float64Array(n).fill(Infinity),parent=new Int32Array(n).fill(-1),done=new Uint8Array(n);
 const first=Le(start.x,start.z);
 if(!space[first])return null;
 nav.heap.length=0;cost[first]=0;nav.push(first,0);
 const dirs=[1,-1,W,-W,W+1,W-1,-W+1,-W-1];
 while(nav.heap.length){
   const i=nav.pop();if(done[i])continue;
   if(cost[i]>maxCost)break;
   done[i]=1;
   for(let j=0;j<8;j++){
     const d=dirs[j],a=i+d;
     if(!space[a]||done[a]||Math.abs(i%W-a%W)>1)continue;
     if(j>=4){
       const b=d>0?W:-W;
       if(!space[i+b]||!space[a-b])continue;
     }
     const next=cost[i]+(j<4?1:Math.SQRT2)*(1+risk[a]);
     if(next>=cost[a]||next>maxCost)continue;
     cost[a]=next;parent[a]=i;nav.push(a,next);
   }
 }
 return {cost,parent,first};
}
function duelCourse(path,land,goal,side){
 const {area,risk,danger,space,barrier}=land;
 let length=0,penalty=0,exposed=0,bridge=false,first=-1,last=-1;
 let choke=[],wall=0;
 for(let j=1;j<path.length;j++){
   const p=path[j],i=Le(p.x,p.z),d=duelDist(p,path[j-1]);
   length+=d;penalty+=risk[i]*d;exposed+=Number(!!danger[i]);
   const b=path[Math.max(0,j-3)],a=path[Math.min(path.length-1,j+3)];
   const q=Math.max(.01,duelDist(a,b)),dx=(a.x-b.x)/q,dz=(a.z-b.z)/q;
   let tight=0;
   for(const sign of [-1,1])for(let r=1;r<=4;r++){
     const x=p.x-dz*sign*r,z=p.z+dx*sign*r;
     if(!gi(x,z,area.length/roadW))break;
     const v=Le(x,z);
     if(barrier[v])wall++;
     if(area[v]===1||area[v]===3||barrier[v]){tight++;break;}
   }
   if(area[i]===2||tight===2){
     if(first===-1)first=j;
     last=j;choke.push(j);if(area[i]===2)bridge=true;
   }
 }
 const end=path.at(-1),room=space[Le(end.x,end.z)];
 // Carry the remaining distance to a firing approach in the comparison
 // so a far-away point cannot win just because it is easy to reach.
 const score=length+penalty+Vt(end,goal)+Math.max(0,4-room)*2.4;
 return {path,side,length,penalty,score,exposed,bridge,first,last,choke,wall,room};
}
function duelRoutes(land,origin,goal){
 const {nav,space}=land;
 const ref=nav.route(origin,goal,3.5,0,false,null,.44,true);
 if(!ref?.length)return null;
 const full=[origin];
 for(const v of ref){
    const u=full.at(-1),n=Math.max(1,Math.ceil(duelDist(u,v)/Math.SQRT2));
    for(let j=1;j<=n;j++) full.push({x:u.x+(v.x-u.x)*j/n,z:u.z+(v.z-u.z)*j/n});
 }
 const base=duelCourse(full,land,goal,"short");
 const limit=base.length+Math.min(duelCfg.routeExtra,base.length*duelCfg.routeBudget+5);
 const search=duelCosts(land,origin,limit+65);
 if(!search)return null;
 const faces=[[0,-1,"north"],[1,-1,"north-east"],[1,0,"east"],[1,1,"south-east"],
   [0,1,"south"],[-1,1,"south-west"],[-1,0,"west"],[-1,-1,"north-west"]];
 const alternatives=[];
 for(const [dx,dz,side] of faces){
   let best=null;
   for(let off=-2;off<=2;off++){
     const r=(goal.size||0)/2+(dx*dz?3:3.5),x=goal.x+dx*r-dz*off,z=goal.z+dz*r+dx*off;
     if(!gi(x,z,nav.height))continue;
     const i=Le(x,z),s=space[i];
     if(!s||!Number.isFinite(search.cost[i]))continue;
     const end=duelCell(i),reach=Vt(end,goal);
     if(reach<2||reach>5.6)continue;
     // The face must be open back toward the same objective, even if
     // the formation would currently be able to hit a different building.
     const edge={x:goal.x+Math.max(-r+2,Math.min(r-2,end.x-goal.x)),z:goal.z+Math.max(-r+2,Math.min(r-2,end.z-goal.z))};
     const snap={x:edge.x+Math.sign(end.x-edge.x)*.3,z:edge.z+Math.sign(end.z-edge.z)*.3};
     if(!nav.wide(end,snap,0,.22))continue;
     const grade=search.cost[i]+reach+Math.max(0,4-s)*2.4;
     if(!best||grade<best.grade)best={i,grade};
   }
   if(!best)continue;
   const points=[];
   for(let j=best.i;j!==search.first&&j>=0;j=search.parent[j])points.push(duelCell(j));
   if(!points.length)continue;
   const route=duelCourse([origin,...points.reverse()],land,goal,side);
   if(route.length<=limit)alternatives.push(route);
 }
 alternatives.sort((a,b)=>a.score-b.score||a.length-b.length);
 return {base,alternatives,limit};
}

// Find an opening large enough for the authorized units. Positions in the
// passage itself never count toward the assembly. Keep the exits clear.
function duelAssembly(land,track,party,goal,detour){
 const {nav,space,danger,area}=land,path=track.path,n=path.length;
 if(n<10)return null;
 const room=Math.max(3,Math.min(6,Math.ceil(Math.sqrt(party.length)*.68)));
 const bridges=track.choke.filter(j=>area[Le(path[j].x,path[j].z)]===2);
 const throat=bridges.length?bridges:track.choke.filter(j=>j>=4&&j<n-8&&Vt(path[j],goal)>11);
 // Choose the first continuous obstacle, including a long or oblique span.
 const i0=throat[0]??-1;
 let last=i0;
 for(const j of throat)if(j-last<=(bridges.length?2:3))last=j;else break;
 if(last<0&&!detour)return null;
 const back=last>=0?path[Math.max(0,i0-2)]:path[0];
 const front=last>=0?path[Math.min(n-1,last+2)]:path.at(-1);
 const len=duelDist(back,front);if(len<1)return null;
 const dx=(front.x-back.x)/len,dz=(front.z-back.z)/len;
 const exit=last>=0?path[last]:path[0];
 const forward=p=>(p.x-exit.x)*dx+(p.z-exit.z)*dz;
 const ahead=last>=0?2.15:3;
 const choices=[];
 for(let j=last>=0?last+3:6;j<n-2;j++){
   const p=path[j],i=Le(p.x,p.z),remain=Vt(p,goal);
   if(space[i]<3||danger[i]||area[i]===2||forward(p)<ahead+1||remain<8||duelUnsafe(land.guards,p,2))continue;
   const distance=last>=0?Math.abs(forward(p)-(room+3+Math.min(4,Math.max(0,(party.length-20)*.25)))):Math.abs(remain-12);
   const quality=distance+Math.max(0,5-space[i])*1.7+land.risk[i]*2+Math.max(0,j-last-14)*(last>=0?.4:0);
   choices.push({p,j,quality});
 }
 for(const {p,j} of choices.sort((a,b)=>a.quality-b.quality||a.j-b.j).slice(0,7)){
   const slots=[];
   for(let u=-room;u<=room;u++)for(let v=-room;v<=room;v++){
     // A single navigable cell per soldier, with extra space around
     // the rear slots. Units keep their native radii and collision rules.
     const pt={x:Math.floor(p.x+u*1.36)+.5,z:Math.floor(p.z+v*1.36)+.5};
     if(!gi(pt.x,pt.z,nav.height)||forward(pt)<ahead||Vt(pt,goal)<6)continue;
     const i=Le(pt.x,pt.z);
     if(space[i]<2||danger[i]||area[i]===2||duelUnsafe(land.guards,pt)||!nav.wide(p,pt,0,.44))continue;
     if(last>=0&&duelSkirts(land.guards,front,pt))continue;
     const along=forward(pt)-forward(p),side=(pt.z-p.z)*dx-(pt.x-p.x)*dz;
     const rank=$(pt,p)+.5*land.risk[i]+(along<.8&&Math.abs(side)<1.2?12:0);
     slots.push({pt,along,side,rank});
   }
   if(slots.length<party.length)continue;
   // Keep the chosen opening compact. Position engines near the middle
   // of the rear rank, put healthy melee in front, distribute ranged cover.
   slots.sort((a,b)=>a.rank-b.rank);
   slots.length=party.length;
   const assigned=new Map();
   const followers=party.slice().sort((a,b)=>Number(mxSiege(b))-Number(mxSiege(a))||
       te[a.kind].range-te[b.kind].range||a.id-b.id);
   for(const u of followers){
     const near=mxSiege(u),fwd=te[u.kind].range<2;
     const price=q=>(near?Math.abs(q.side)*.85+Math.abs(q.along+2.1)*2.2:
       (fwd?-q.along:q.along)*1.35)+duelDist(u,q.pt)*.12;
     let best=0,val=price(slots[0]);
     for(let a=1;a<slots.length;a++){
       const d=price(slots[a]);if(d<val){best=a;val=d;}
     }
     assigned.set(u,slots.splice(best,1)[0].pt);
   }
   return {at:p,index:j,entry:i0,exit:last,lip:exit,nx:dx,nz:dz,minimum:ahead,assigned,
     radius:Math.min(8,room+3),bridge:bridges.length>0,clearance:space[Le(p.x,p.z)]};
 }
 return null;
}
function duelKnots(land,path,from,to,assembly){
 const nodes=[];
 const lanes=[];
 if(assembly.bridge&&assembly.entry>0&&from===0){
   // A file needs a clear line through the entire span for a siege hull.
   // Share its offset at both banks so two files cannot criss-cross.
   const back=path[Math.max(1,assembly.entry-3)],front=path[Math.min(to-1,assembly.exit+2)];
   const dx=assembly.nx,dz=assembly.nz;
   for(let offset=-3;offset<=3;offset++){
     const shift=v=>({x:v.x-dz*offset,z:v.z+dx*offset});
     const left=shift(back),right=shift(front);
     if(!land.nav.wide(left,right,0,.46)||duelSkirts(land.guards,left,right))continue;
     let open=true;
     for(let k=assembly.entry;k<=assembly.exit;k++){
       const pt=shift(path[k]);
       if(!gi(pt.x,pt.z,land.nav.height)||land.area[Le(pt.x,pt.z)]!==2){open=false;break;}
     }
     if(open)lanes.push({x:-dz*offset,z:dx*offset});
   }
 }
 for(let j=from+1;j<to;j++){
   const p=path[j],prev=path[j-1],next=path[j+1],k=Le(p.x,p.z);
   const change=duelDist(prev,next)<1.96;
   const last=nodes.at(-1)?.point||path[from];
   const end=path[Math.min(j+5,to)];
   const border=assembly.entry>0&&(j===Math.max(1,assembly.entry-3)||j===Math.min(assembly.exit+2,to-1));
   const across=assembly.entry>=0&&j>=assembly.entry&&j<=assembly.exit;
   if(across)continue;
   const turn=from===assembly.index&&change&&duelSkirts(land.guards,last,end);
   if(!border&&duelDist(last,p)<(turn?3.2:5.6))continue;
   if(!border&&!change&&duelDist(last,p)<10&&land.nav.wide(last,end,0,.44))continue;
   if(!border&&duelDist(p,path[to])<3)continue;
   const a=path[Math.max(0,j-2)],b=path[Math.min(path.length-1,j+2)],d=duelDist(a,b)||1;
   nodes.push({point:p,j,dx:(b.x-a.x)/d,dz:(b.z-a.z)/d,width:land.space[k],border,lanes:border&&lanes.length?lanes:null});
 }
 return nodes;
}
function duelLanePath(land,nodes,u,side){
 const result=[];
 for(const n of nodes){
   const offset=n.width>2?Math.round(side*2)*.8:Math.round(side)*.7;
   const lane=n.lanes?.[Math.round((side+1)*(n.lanes.length-1)/2)];
   const slot={x:n.point.x+(lane?lane.x:-n.dz*offset),z:n.point.z+(lane?lane.z:n.dx*offset)};
   const pt=land.nav.wide(n.point,slot,0,Nt(u.kind))&&
     !duelSkirts(land.guards,result.at(-1)||n.point,slot)?slot:n.point;
   result.push({x:pt.x,z:pt.z,dx:n.dx,dz:n.dz,r:n.border?1.2:1.9});
 }
 return result;
}
function duelFleet(g,party,goal,contacts){
 const center=Mi(party),dist=Vt(center,goal);
 if(dist<duelCfg.approachMin||!gi(goal.x,goal.z,g.height)||!g.explored[Le(goal.x,goal.z)])return null;
 const land=duelLand(g,contacts,party);
 const start=party.slice().sort((a,b)=>$(a,center)-$(b,center)||a.id-b.id)
   .find(u=>land.nav.fits(u.x,u.z,0,.44));
 if(!start||$(start,center)>10**2)return null;
 const origin={x:start.x,z:start.z};
 const all=duelRoutes(land,origin,goal);
 if(!all)return null;
 const {base,alternatives}=all;
 const obstacle=base.bridge||base.choke.length>0||base.wall>0||base.exposed>0||base.length>dist*1.11;
 if(!obstacle&&base.penalty<4)return null;
 const show=r=>[r.side,+r.score.toFixed(2),+r.length.toFixed(2),r.exposed,r.bridge,r.room,r.wall];
 const log={origin:duelPoint(origin),goal:duelPoint(goal),reference:show(base),
   options:alternatives.map(show),limit:+all.limit.toFixed(2)};
 // A lower-risk path may take a different bank completely. Never switch
 // to a much worse approach merely to find a space to gather.
 const options=alternatives.filter(q=>q.score+2<base.score||q.score<=base.score+1&&
   q.exposed<=base.exposed&&(q.bridge||q.choke.length>0||q.wall>0));
 for(const route of [...options,base]){
   const change=route!==base&&route.score+2<base.score;
   // A blocked or dangerous line that has no safe alternative is left
   // to native combat. Do not create a rendezvous under enemy fire.
   if(route.exposed>base.exposed+1||route.score>Math.min(base.score,alternatives[0]?.score??Infinity)+5)continue;
   const meeting=duelAssembly(land,route,party,goal,change||route.wall>0||route.length>dist*1.11);
   if(!meeting)continue;
   const path=route.path;
   const before=duelKnots(land,path,0,meeting.index,meeting);
   let stop=path.length-1;
   while(stop>meeting.index&&(Vt(path[stop],goal)<7||land.danger[Le(path[stop].x,path[stop].z)]))stop--;
   // Carry the approach beyond the landing. An old band guide can still
   // point behind the rear ranks and send an engine back onto the bridge.
   if(!change&&meeting.bridge)stop=Math.min(stop,meeting.index+8);
   const forward=(change||meeting.bridge)&&stop>meeting.index+3;
   const tail=forward?duelKnots(land,path,meeting.index,stop,meeting):[];
   if(forward){
     const p=path[stop],a=path[stop-2],n=duelDist(p,a)||1;
     tail.push({point:p,dx:(p.x-a.x)/n,dz:(p.z-a.z)/n,width:land.space[Le(p.x,p.z)],border:false});
   }
   // Keep the same left-to-right order from the physical start through
   // the narrowing. Changing the number of files must not swap sides.
   const face=path[Math.min(path.length-1,10)];
   const lateral=u=>(u.z-center.z)*(face.x-origin.x)-(u.x-center.x)*(face.z-origin.z);
   const width=party.slice().sort((a,b)=>lateral(a)-lateral(b)||a.id-b.id);
   const ranks=new Map(width.map((u,i)=>[u,2*i/(width.length-1)-1]));
   const seats=[];
   for(const u of party){
     let lead=duelLanePath(land,before,u,ranks.get(u));
     const slot=meeting.assigned.get(u);
     while(lead.length&&((u.x-lead[0].x)*(lead[0].x-origin.x)+(u.z-lead[0].z)*(lead[0].z-origin.z)>0||
       duelDist(u,lead[0])<lead[0].r))lead.shift();
     const dest=lead[0]||slot;
     const routeTo=land.nav.route(u,dest,.7,0,false,null,Nt(u.kind),true);
     if(!routeTo){seats.length=0;break;}
     let len=0,prev=u;
     for(const p of routeTo){len+=duelDist(prev,p);prev=p;}
     if(len>duelDist(u,dest)*1.65+6){seats.length=0;break;}
     seats.push({u,slot,lead,tail:duelLanePath(land,tail,u,ranks.get(u))});
   }
   if(seats.length!==party.length)continue;
   return {meeting,seats,goal,log:{...log,selected:show(route),assembly:duelPoint(meeting.at),
     crossing:meeting.bridge,exit:meeting.exit>=0?duelPoint(meeting.lip):null,
     files:before.find(n=>n.lanes)?.lanes.length||0,lead:before.map(k=>duelPoint(k.point)),beyond:tail.map(k=>duelPoint(k.point))}};
 }
 return null;
}

function duelLaneClose(g,plan,why){
 if(!plan||plan.closed)return;
 plan.closed=true;
 if(plan.state.column===plan)plan.state.column=null;
 for(const a of plan.actors){
   if(duelLaneSeats.get(a.u)===a)duelLaneSeats.delete(a.u);
 }
 g.stTrace?.("duel-column-end",plan.id,why,plan.ready||0,plan.actors.length);
}
function duelLaneSeat(g,u){
 const a=duelLaneSeats.get(u);
 if(!a)return null;
 const p=a.plan;
 if(p.closed||p.state!==duelTeams.get(g)||!duelCheck(g)||!duelHome(g)||g.time>=p.expires||
    p.first!=null&&!p.released&&g.time-p.first>=duelCfg.regroup){
   duelLaneClose(g,p,"authority-or-clock");return null;
 }
 if(!duelOwner(g,u,a)){
   // mxMonitor can identify the very objective a blind march was sent
   // toward. Carry only this native conversion into the same approach.
   const next=u.mission?g.get(u.mission):null;
   const same=a.tactic==="scoutedMarch"&&!a.mission&&a.order==="march"&&
     u.mission===g.me.pushHall&&duelActive(g,u)&&duelVisible(g,next)&&duelCore(next)&&
     $(next,p.goal)<=14**2&&((u.tactic==="screen"&&u.order==="march"&&a.band===u.band&&
     u.destination===a.destination&&u.target===a.target)||
     (mxSiege(u)&&u.tactic==="breach"&&u.order==="attack"&&u.target===u.mission&&!u.band));
   if(!same){duelLaneSeats.delete(u);return null;}
   Object.assign(a,duelStamp(g,u));
   g.stTrace?.("duel-column-confirm",p.id,u.id,u.mission);
 }
 if(u.stuck>=2||u.hp<u.max*.46||u.breach){
    duelLaneSeats.delete(u);return null;
 }
 return a;
}
function duelArrived(g,a,slotOnly=false){
 const {u,slot,plan:p}=a,m=p.meeting;
 if((slotOnly?$(u,slot)>.91**2:$(u,m.at)>m.radius**2)||!gi(u.x,u.z,g.height)||g.nav.grid[Le(u.x,u.z)]===2)return false;
 return (u.x-m.lip.x)*m.nx+(u.z-m.lip.z)*m.nz>=m.minimum-.8;
}
function duelLaneFollow(g,u,bypass=0){
 const a=duelLaneSeat(g,u);
 if(!a||u.swing||u.focus&&u.focus!==u.mission&&u.focus!==bypass||g.time-(u.hit??-100)<1.1)return false;
 const p=a.plan,path=p.released?a.tail:a.lead;
 while(path.length){
   const v=path[0],d=$(u,v);
   if(d>(v.r+.001)**2&&!(d<=3.8**2&&(u.x-v.x)*v.dx+(u.z-v.z)*v.dz>.18))break;
   path.shift();
 }
 if(p.released&&!path.length){
   duelLaneSeats.delete(u);a.delivered=true;
   if(p.actors.every(x=>x.delivered))duelLaneClose(g,p,"approach-complete");
   return false;
 }
 const pt=path[0]||a.slot;
 if(!g.explored[Le(pt.x,pt.z)]||!g.nav.fits(pt.x,pt.z,0,Nt(u.kind))){
   duelLaneClose(g,p,"blocked");return false;
 }
 // Leave a clear passage for rear units. A delayed front rank can
 // settle near its own station, but may not claim an arbitrary patch of
 // land just because it is within the radius of the whole formation.
 if(!p.released&&!path.length&&(duelArrived(g,a,true)||
    (a.here||u.delay>=5)&&$(u,a.slot)<=3**2&&duelArrived(g,a))){
   if(p.first==null)p.first=g.time;
   a.last=null; // A deliberate wait is never a movement stall.
   if(!a.here){
     a.here=true;g.stTrace?.("duel-column-arrive",p.id,u.id,duelPoint(u));
   }
   // Only wait on a usable dry slot, never on the bridge or under fire.
   if(g.time-p.first<duelCfg.regroup&&g.time-(u.hit??-100)>2)return true;
   duelLaneClose(g,p,"wait-ended");return false;
 }
 if(!a.last||a.last.pt!==pt){
   a.last={pt,x:u.x,z:u.z,at:g.time};
   g.stTrace?.("duel-column-guide",p.id,u.id,duelPoint(u),duelPoint(pt),p.released?"approach":"cross");
 }else if($(u,a.last)>1){
   a.last={pt,x:u.x,z:u.z,at:g.time};
 }else if(path.length&&g.time-a.last.at>=duelCfg.stall*.6&&$(u,pt)<4**2&&
   (path.length>1||!p.released)){
   const onward=path[1]||a.slot;
   if(g.nav.wide(u,onward,0,Nt(u.kind))&&g.explored[Le(onward.x,onward.z)]){
     path.shift();a.last=null;
     g.stTrace?.("duel-column-clear",p.id,u.id,duelPoint(u),duelPoint(onward));
     return duelLaneFollow(g,u,bypass);
   }
   if(g.time-a.last.at>=duelCfg.stall){duelLaneClose(g,p,"stalled");return false;}
 }else if(g.time-a.last.at>=duelCfg.stall){
   duelLaneClose(g,p,"stalled");return false;
 }
 // Use the same physical mover as a normal march, without permission
 // to break through to a waypoint. The destination and order stay intact.
 g.move(u,pt,pt.r||.73,false);
 return true;
}
function duelLaneGun(g,u,o,stats){
 if(!duelLaneSeats.has(u)||u.manual||u.order!=="attack"||u.tactic!=="breach"||
   !mxSiege(u)||u.breach||u.target!==u.mission)return false;
 // Keep the native targeting decision. A currently available shot takes
 // precedence, as does any combatant or tower that can threaten this unit.
 const inRange=g.seen(o)&&Vt(u,o)<=Dn(u,o,stats.range)+.3;
 if(o.id===u.target)return !inRange&&duelLaneFollow(g,u);
 // A packed trebuchet cannot fire. Don't start deploying across the
 // crossing solely to target a fort that cannot reach the crew.
 if(inRange&&(u.kind!=="trebuchet"||u.setup>0||u.battery))return false;
 if(o.type!=="building"||!duelFort(o)||!duelVisible(g,o)||o.id!==u.focus||
    Vt(u,o)<=Dn(o,u,g.stats(o).range)+1||g.time-(u.hit??-100)<2)return false;
 const a=duelLaneSeat(g,u);
 if(!a||!a.plan.meeting.bridge||a.plan.released&&(!a.tail.length||
   !a.plan.goal||Vt(u,a.plan.goal)<=stats.range+.3))return false;
 const guided=duelLaneFollow(g,u,o.id);
 if(guided&&a.fort!==o.id){
   a.fort=o.id;
   g.stTrace?.("duel-column-pass",a.plan.id,u.id,o.id,+Vt(u,o).toFixed(2),stats.range,g.stats(o).range);
 }
 return guided;
}
function duelLaneAdvance(g,state,contacts){
 const p=state.column;if(!p)return;
 const current=p.actors.filter(a=>duelLaneSeat(g,a.u)===a);
 if(p.closed)return;
 if(!current.length||!p.released&&(current.length<p.actors.length*.72||
    current.filter(a=>mxSiege(a.u)).length<p.engines)){
   duelLaneClose(g,p,"force-changed");return;
 }
 if(p.released){
   const close=current.filter(a=>Vt(a.u,p.goal)<12||a.u.action==="attack"||a.u.focus&&a.u.focus!==a.u.mission);
   if(close.length>=Math.ceil(p.actors.length*.25)){
     // Don't pull a packed rear engine back to an incidental fort the
     // instant the screen reaches the objective. Nobody waits in place.
     const moving=current.some(a=>a.tail.length&&mxSiege(a.u)&&a.u.kind==="trebuchet"&&
         !a.u.setup&&a.u.focus&&a.u.focus!==a.mission&&duelFort(g.get(a.u.focus))&&
         duelVisible(g,g.get(a.u.focus))&&Vt(a.u,p.goal)>g.stats(a.u).range+.3);
     if(moving&&p.screenAt==null)p.screenAt=g.time;
     if(!moving||g.time-p.screenAt>=duelCfg.maxDelay)duelLaneClose(g,p,"local-contact");
   }
   return;
 }
 const m=p.meeting;
 const threats=duelThreats(g,contacts);
 if(duelUnsafe(threats,m.at,2)||current.some(a=>duelUnsafe(threats,a.slot))){
   if(!duelLandingShift(g,p,current,contacts))duelLaneClose(g,p,"exit-danger");
   return;
 }
 const ready=current.filter(a=>!a.lead.length&&duelArrived(g,a));
 // Do not count a detached gun even if it has crossed. It needs actual
 // assigned fighters in local support rather than an empty formation slot.
 const supported=ready.every(a=>!mxSiege(a.u)||ready.filter(b=>te[b.u.kind].role!=="Siege"&&$(a.u,b.u)<=8**2).length>=2);
 p.ready=ready.length;
 if(ready.length===current.length&&p.first==null)p.first=g.time;
 if(p.first==null)return;
 const together=supported&&ready.length===p.actors.length;
 // No quorum while a still-assigned soldier is on the span or behind
 // it. A new duty or manual order can take troops out of this group.
 const most=supported&&(!m.bridge||ready.length===current.length)&&
    ready.length>=Math.ceil(p.actors.length*duelCfg.arrivalShare)&&
    ready.filter(a=>mxSiege(a.u)).length===p.engines;
 if(!together&&(!most||g.time-p.first<duelCfg.regroup*.65))return;
 if(p.shifted&&together)duelLandingRejoin(g,p,current,contacts);
 p.released=true;
 g.stTrace?.("duel-column-release",p.id,together?"all":"quorum",
    ready.map(a=>a.u.id),current.map(a=>a.u.id),p.engines,g.time-p.first);
 if(!current.some(a=>a.tail.length))duelLaneClose(g,p,"assembled");
}
// The first arrival can be between one-second planning passes. Sample
// the final second at movement cadence to honor the same hard deadline.
function duelLaneFinalCheck(g){
 const state=duelTeams.get(g),p=state?.column;
 if(!p||p.first==null||p.released||g.time-p.first<duelCfg.regroup-1)return;
 if(!duelCheck(g)||!duelHome(g)){
   duelLaneClose(g,p,"home-or-order");return;
 }
 const contacts=[...g.towns[1],...g.folk[1]].filter(o=>duelVisible(g,o));
 duelLaneAdvance(g,state,contacts);
}
function duelColumns(g,state,body,contacts){
 duelLaneAdvance(g,state,contacts);
 if(state.column||state.plan||body.length<duelCfg.columnMin)return;
 const bands=new Map();
 for(const u of body){
   if(!u.band||u.breach||u.hp<u.max*.62||u.stuck>=1||u.focus||u.swing||u.action==="attack"||
     g.time-(u.hit??-100)<=2||!stMusterRole(u)||duelWing(g,u))continue;
   if(!(u.order==="march"&&u.destination&&["screen","scoutedMarch"].includes(u.tactic)||
        u.order==="attack"&&u.tactic==="breach"&&u.mission&&mxSiege(u)))continue;
   if(!bands.has(u.band))bands.set(u.band,[]);
   bands.get(u.band).push(u);
 }
 for(const [band,party] of [...bands].sort((a,b)=>b[1].length-a[1].length||a[0]-b[0])){
   if(party.length<duelCfg.columnMin||party.some(u=>duelLaneTried.get(u)===band))continue;
   const line=party.filter(u=>te[u.kind].role!=="Siege");
   if(line.length<duelCfg.columnMin||!party.every(u=>u.mission===line[0].mission))continue;
   const mission=line[0].mission,site=mission?g.get(mission):null;
   if(mission&&(!duelVisible(g,site)||!duelCore(site)))continue;
   const goal=site?{x:site.x,z:site.z,size:site.size}:Mi(line.map(u=>u.destination));
   for(const u of party)duelLaneTried.set(u,band);
   const route=duelFleet(g,party,goal,contacts);
   if(!route)continue;
   const {meeting,seats,log}=route;
   const lowest=Math.min(...party.map(u=>g.stats(u).speed));
   const duration=Math.min(108,Math.max(24,log.selected[2]/Math.max(.65,lowest)+duelCfg.regroup+12));
   state.columnSerial=(state.columnSerial||0)+1;
   const plan={id:state.columnSerial,state,goal,meeting,actors:[],first:null,released:false,expires:g.time+duration,
     engines:party.filter(mxSiege).length};
   for(const seat of seats){
     const a={...duelStamp(g,seat.u),...seat,plan};
     plan.actors.push(a);duelLaneSeats.set(a.u,a);
   }
   state.column=plan;
   g.stTrace?.("duel-column",{id:plan.id,band,mission,...log,expires:plan.expires,
      slots:seats.map(a=>[a.u.id,...duelPoint(a.slot),mxSiege(a.u)])});
   return;
 }
}

// D004. A single replacement for a threatened dry rally, before landing.
// Preserve the current band, order, objective, crossing files and deadline.
function duelLandingShift(g,p,actors,contacts){
 const m=p.meeting,cap=duelCfg.shiftRadius;
 if(!m.bridge||!p.engines||p.released||p.closed||p.first!=null||p.shifted)return false;
 const decline=why=>{g.stTrace?.("duel-shift-skip",p.id,why);return false;};
 if(!duelCheck(g)||!duelHome(g)||p.state!==duelTeams.get(g)||p.state.column!==p||
    actors.length!==p.actors.length||g.time+duelCfg.regroup>=p.expires)return decline("authority-or-time");
 const objective=actors[0].mission,target=objective?g.get(objective):null;
 if(!duelVisible(g,target)||!duelCore(target)||!contacts.includes(target)||
    $(target,p.goal)>.01)return decline("unconfirmed-objective");
 const forward=v=>(v.x-m.lip.x)*m.nx+(v.z-m.lip.z)*m.nz;
 const party=[],posts=[];
 for(const a of actors){
   const u=a.u;
   if(!duelOwner(g,u,a)||u.mission!==objective||!stMusterRole(u)||u.breach||
      u.hp<u.max*duelCfg.minimumHP||u.stuck>=1||u.swing||u.action==="attack"||
      u.focus&&u.focus!==objective||g.time-(u.hit??-100)<=2)return decline("engaged-or-detached");
   if(a.here||!gi(u.x,u.z,g.height)||forward(u)>.05&&g.nav.grid[Le(u.x,u.z)]!==2)
      return decline("already-landing");
   // Keep both mouth waypoints of the original file. Only replace the
   // approach after its last bridge waypoint, never send a unit back.
   const last=a.lead.findLastIndex(v=>v.r===1.2&&forward(v)>.05);
   if(last<0||forward(a.lead[last])<=forward(u))return decline("no-forward-exit");
   party.push(u);posts.push({a,last,from:a.lead[last],radius:Nt(u.kind)});
 }
 const guards=actors.filter(({u})=>te[u.kind].role!=="Siege"&&te[u.kind].damage&&!te[u.kind].cover);
 if(actors.some(a=>mxSiege(a.u)&&guards.filter(b=>$(a.slot,b.slot)<=64).length<2))
    return decline("insufficient-cover");
 const land=duelLand(g,contacts,party),hazards=land.guards;
 const {nav,space,area,risk,danger}=land;
 const clear=(v,room,margin=0)=>{
   if(!gi(v.x,v.z,g.height))return false;
   const i=Le(v.x,v.z);
   return area[i]===0&&space[i]>=room&&!danger[i]&&!duelUnsafe(hazards,v,margin);
 };
 // A dry, known, straight leg from the file exit is required. A native
 // fallback is better than a second water crossing or a blind turn.
 const leg=(a,b,radius)=>{
   if(!nav.wide(a,b,0,radius)||duelSkirts(hazards,a,b))return false;
   const n=Math.max(1,Math.ceil(duelDist(a,b)*2));
   for(let j=0;j<=n;j++){
     const pt={x:a.x+(b.x-a.x)*j/n,z:a.z+(b.z-a.z)*j/n};
     if(!clear(pt,1))return false;
   }
   return true;
 };
 if(!posts.every(v=>clear(v.from,1)))return decline("unsafe-exit");
 const choices=[];
 const old=Vt(m.at,target);
 for(let dz=-cap;dz<=cap;dz++)for(let dx=-cap;dx<=cap;dx++){
   const d=Math.hypot(dx,dz);if(d<1||d>cap)continue;
   const at={x:m.at.x+dx,z:m.at.z+dz},remaining=Vt(at,target);
   if(forward(at)<m.minimum+1||remaining<8||remaining>old+4||!clear(at,3,2))continue;
   // Translate the layout as a unit. Each engine retains its neighbors
   // and each soldier keeps the same side in the original crossing.
   const shifted=[];let cost=0;
   for(const {a,from,radius}of posts){
     const s={x:a.slot.x+dx,z:a.slot.z+dz};
     if(forward(s)<m.minimum||Vt(s,target)<6||!clear(s,2,.5)||
        !nav.fits(s.x,s.z,0,radius)||!nav.wide(at,s,0,radius))break;
     cost+=risk[Le(s.x,s.z)]+.12*duelDist(from,s);
     shifted.push(s);
   }
   if(shifted.length!==posts.length)continue;
   const extra=duelDist(m.lip,at)+remaining-duelDist(m.lip,m.at)-old;
   if(extra>duelCfg.shiftExtra)continue;
   const score=d+.8*extra+cost/posts.length+Math.max(0,5-space[Le(at.x,at.z)])*.7;
   choices.push({at,score,shifted,extra});
 }
 for(const q of choices.sort((a,b)=>a.score-b.score).slice(0,12)){
   if(!posts.every((v,i)=>leg(v.from,q.shifted[i],v.radius)))continue;
   // Certify a short explored approach to the same objective on this bank.
   // Keep native combat and available shots authoritative.
   const path=nav.route(q.at,target,3.5,0,false,null,.46,true);
   if(!path?.length)continue;
   let a=q.at,len=0,dry=true;
   for(const b of path){
     const distance=duelDist(a,b);
     len+=distance;
     const n=Math.max(1,Math.ceil(distance*2));
     for(let j=1;j<=n;j++){
       const x=a.x+(b.x-a.x)*j/n,z=a.z+(b.z-a.z)*j/n;
       if(!gi(x,z,g.height)||area[Le(x,z)]!==0){dry=false;break;}
     }
     if(!dry)break;
     a=b;
   }
   if(!dry||Vt(a,target)>3.55||len+Vt(a,target)>old+duelCfg.shiftExtra)continue;
   const assigned=new Map(posts.map(({a},i)=>[a.u,q.shifted[i]]));
   // Commit together. No intermediate write on a failed search. Preserve the
   // original progress and timeouts. A stale tail could steer back to danger.
   p.meeting={...m,at:q.at,assigned,clearance:space[Le(q.at.x,q.at.z)]};
   p.shifted=true;
   for(const {a,last}of posts){
     a.lead.length=last+1;a.slot=assigned.get(a.u);a.continuation=a.tail;a.tail=[];
   }
   g.stTrace?.("duel-shift",p.id,objective,duelPoint(m.at),duelPoint(q.at),
     duelPoint(m.lip),p.expires,posts.map(({a})=>[a.u.id,...duelPoint(a.slot)]),+q.extra.toFixed(2));
   return true;
 }
 return decline("no-safe-station");
}

// Preserve the selected production approach when the new far-bank rally
// can still feed it. Re-check the existing waypoints from actual arrivals
// because the contact can move while the rear of the column is crossing.
function duelLandingRejoin(g,p,actors,contacts){
 const refuse=why=>g.stTrace?.("duel-shift-return",p.id,why);
 const id=actors[0].mission,o=id?g.get(id):null,m=p.meeting;
 if(!duelVisible(g,o)||!contacts.includes(o)||!duelCore(o)||$(o,p.goal)>.01||
    !duelCheck(g)||!duelHome(g)||p.expires<=g.time||actors.length!==p.actors.length)return refuse("objective-or-clock");
 // D003 already carries packed siege past a visible, out-of-range fort.
 // Reserve the same path for that exact case. The native range and combat
 // gates are checked again by duelLaneGun at the time of movement.
 const idleAim=u=>{
   if(!u.focus||u.focus===id)return true;
   const fort=g.get(u.focus);
   return u.kind==="trebuchet"&&!u.setup&&!u.battery&&u.order==="attack"&&u.tactic==="breach"&&
     u.target===id&&duelVisible(g,fort)&&duelFort(fort)&&contacts.includes(fort)&&
     Vt(u,fort)>Dn(fort,u,g.stats(fort).range)+1&&Vt(u,o)>g.stats(u).range+.3;
 };
 const party=actors.map(v=>v.u);
 if(actors.some(a=>!a.continuation?.length||!duelOwner(g,a.u,a)||a.u.mission!==id||
    !idleAim(a.u)||a.u.swing||a.u.breach||a.u.action==="attack"||
    g.time-(a.u.hit??-100)<=2||a.u.hp<duelCfg.minimumHP*a.u.max))return refuse("changed-or-engaged");
 const {nav,area,danger,guards}=duelLand(g,contacts,party);
 for(const a of actors){
   let start=a.u,len=0;
   for(const point of a.continuation){
     if(!nav.wide(start,point,0,Nt(a.u.kind))||duelSkirts(guards,start,point))return refuse("blocked-or-fort");
     const d=duelDist(start,point),n=Math.max(1,Math.ceil(d*2));
     for(let i=0;i<=n;i++){
       const s={x:start.x+(point.x-start.x)*i/n,z:start.z+(point.z-start.z)*i/n};
       if(!gi(s.x,s.z,g.height)||(s.x-m.lip.x)*m.nx+(s.z-m.lip.z)*m.nz<.5)return refuse("bank-edge");
       const at=Le(s.x,s.z);
       if(area[at]!==0||danger[at]||duelUnsafe(guards,s))return refuse("exposed");
     }
     start=point;len+=d;
   }
   // No backward route or long detour just to rejoin the former line.
   if(Vt(start,o)>=Vt(a.u,o)||len+Vt(start,o)>Vt(a.u,o)+duelCfg.shiftExtra)return refuse("detour");
 }
 for(const a of actors)a.tail=a.continuation.slice();
 g.stTrace?.("duel-shift-resume",p.id,id,actors.map(a=>[a.u.id,...duelPoint(a.tail[0])]));
}

const cvEngagement=new WeakMap();
// Keep Campaign destinations and formation slots. Only the local screen may
// pursue isolated horsemen beyond weapon range. Never keep a hidden target.
const cgScreens=new WeakMap(),cgHits=new WeakMap(),cgPressure=new WeakMap();
function cgColumn(g,u){
 return !u.team&&!u.manual&&!u.cvFlag&&!u.post&&!u.climb&&!u.rd&&!u.homeGuard&&!u.escort&&
  !huntOrders.has(u)&&g.me.orders.army&&g.me.policy.army==="campaign"&&!g.trial&&
  (cvCampaignUnit(g,u)||u.mission&&(u.regroup&&u.order==="march"||u.tactic==="flank"&&(u.order==="move"||u.order==="march")));
}
function cgPass(g,u,a,f){
 if(!a||!te[a.kind]?.mounted||!cgColumn(g,u))return true;
 if(!g.seen(a))return false;
 if(Vt(u,a)<=Dn(u,a,f.range)+.001)return true;
 if(te[u.kind].role==="Siege")return false;
 let s=cgScreens.get(a);
 if(!s||s.next<=g.ticks){
  let n=1;const near=[];
  g.nearby(a,6,v=>{
   if(g.hostile(0,v.team)&&g.seen(v)&&te[v.kind]?.damage&&v.kind!=="villager")n++;
   if(!v.team&&te[v.kind]?.range<2&&te[v.kind].damage&&te[v.kind].role!=="Siege"&&cgColumn(g,v)&&
      g.nav.region(v,0)===g.nav.region(a,0))near.push(v);
  });
  if(!s||g.time-s.last>4)s={at:g.time,x:a.x,z:a.z,pair:[]};
  s.next=g.ticks+5;s.last=g.time;s.mass=n>2;
  if(!s.mass&&g.time-s.at<3&&$(s,a)<16){
   const score=v=>$(v,a)-(te[v.kind].counter==="Cavalry"?2:0)-(s.pair.includes(v)?2:0);
   s.pair=near.sort((x,y)=>score(x)-score(y)||x.id-y.id).slice(0,2);
  }
  cgScreens.set(a,s);
 }
 // A short intercept down the existing line of march costs no detour.
 const goal=u.destination||g.get(u.mission);
 if(goal&&g.time-s.at<3&&$(s,a)<16){
  const dot=(goal.x-u.x)*(a.x-u.x)+(goal.z-u.z)*(a.z-u.z);
  if(dot>0&&dot*dot>.64*$(u,goal)*$(u,a))return true;
 }
 const pressure=cgPressure.get(a);
 if(pressure?.until>g.time&&$(pressure,a)<2.5**2&&$(u,a)<5**2&&f.range<2)return true;
 const hit=cgHits.get(u);
 if(hit?.id===a.id&&hit.until>g.time&&f.range<2&&$(u,a)<4**2&&$(hit,a)<2.5**2)return true;
 return s.mass||g.time-s.at<3&&$(s,a)<16&&s.pair.includes(u);
}
function cgHit(g,u,a){
 if(!a||a.type!=="unit"||!te[a.kind]?.mounted||!cgColumn(g,u)||!g.seen(a)||!g.hostile(0,a.team))return;
 if(cgScreens.get(a)?.mass)return;
 if(te[u.kind].role==="Siege")cgPressure.set(a,{x:a.x,z:a.z,until:g.time+1.7});
 g.nearby(a,6,v=>{
  if(v.team||!cgColumn(g,v)||te[v.kind].role==="Siege")return;
  const old=cgHits.get(v);
  if(!old||old.until<=g.time||old.id===a.id||v===u||!old.self)
   cgHits.set(v,{id:a.id,x:a.x,z:a.z,until:g.time+1.7,self:v===u||old?.id===a.id&&old.self});
 });
 if(te[u.kind].role!=="Siege")cgHits.set(u,{id:a.id,x:a.x,z:a.z,until:g.time+1.7,self:true});
}
function cgReply(g,u,f){
 const m=cgHits.get(u);
 if(!m||m.until<=g.time||!cgColumn(g,u))return null;
 const a=g.get(m.id);
 if(!a||a.hp<=0||a.post||a.climb||!g.hostile(0,a.team)||!g.seen(a)||!cgPass(g,u,a,f)||cgScreens.get(a)?.mass)return null;
 return Vt(u,a)<=Dn(u,a,f.range)+(f.range<2?2.6:0)?a:null;
}
// An outer rider sighting alone need not dissolve a march with a defended home.
function cgCovered(g,t,r){
 if(t.id||!r||t.policy.army!=="campaign"||!te[r.kind]?.mounted||!g.seen(r)||t.danger>2||
    $(t.home,r)<10**2||g.time-(g.get(t.hall)?.hit??-100)<8||
    !g.armies[0].some(u=>svMarch(u)||Fr(g,u)))return false;
 if(g.towns[0].some(b=>g.time-b.hit<6&&$(b,t.home)<20**2)||g.workers[0].some(v=>g.time-v.hit<5))return false;
 let n=0,unsafe=false;
 g.nearby(t.home,19,v=>{
  if(!v.team&&cgReserve(g,v))n++;
  if(g.hostile(0,v.team)&&g.seen(v)&&(!te[v.kind].mounted||$(v,t.home)<100))unsafe=true;
 });
 return n>=9&&!unsafe;
}

// Dispatch only on actual damage. Orders, ownership and save schema stay native.
const cgCalls=new WeakMap(),cgPosts=new WeakMap();
function cgEnabled(g){
 return !g.trial&&!g.me.out&&g.me.orders.army&&g.me.policy.army!=="muster";
}
function cgAlarm(g,b,side,shot){
 if(!cgEnabled(g)||!g.friendly(0,b.team)||!g.hostile(0,side)||b.hp<=0)return;
 // Local sites already have the native Watch beacon. It omits forward and allied sites.
 if($(b,g.me.home)<=26**2&&!b.team&&!b.forward&&!b.site&&b.outpost==null)return;
 const a=g.get(shot?.from);
 if(a&&g.seen(a)&&a.type!=="unit")return;
 if(huntVisible(g,a)&&(b.kind==="tower"||b.kind==="keep")&&
    g.armies[0].some(u=>huntOrders.get(u)?.id===a.id))return;
 let calls=cgCalls.get(g);
 if(!calls)cgCalls.set(g,calls=new Map());
 let c=calls.get(b);
 if(!c){c={b,until:0,next:0,ids:new Set(),party:new Set()};calls.set(b,c)}
 c.until=g.time+5;
 if(a&&g.seen(a))c.ids.add(a.id);
}
function cgReserve(g,u){
 const k=te[u.kind];
 return u.hp>=u.max*.5&&!u.team&&k?.damage>0&&k.role!=="Siege"&&u.kind!=="villager"&&
  !u.manual&&!u.cvFlag&&!u.post&&!u.gallery&&!u.climb&&!u.mission&&!u.forward&&!u.regroup&&
  !u.rd&&!u.breakthrough&&!u.escort&&u.sentry==null&&!u.raidUntil&&!u.aidUntil&&
  !huntOrders.has(u)&&!stKnownOwned(g,u)&&!cgPosts.has(u)&&
  (u.order==="idle"||u.order==="guard"||u.tactic==="patrol"&&u.order==="march");
}
function cgRelease(u){
 const c=cgPosts.get(u);
 if(!c)return;
 c.party.delete(u);cgPosts.delete(u);
 u.route=u.detour=null;u.again=u.stuck=0;
}
function cgDispatch(g){
 const calls=cgCalls.get(g),t=g.me,h=g.get(t.hall)||satHall(g,t);
 const urgent=!cgEnabled(g)||!h||g.time-h.hit<6||t.danger>=4&&$(g.get(t.threat)||t.home,t.home)<17**2;
 let free=0;
 for(const u of g.armies[0])if(cgReserve(g,u)&&$(u,t.home)<18**2)free++;
 free-=Math.max(9,Math.ceil(free*.55));
 const priority=c=>({hall:4,keep:3,tower:3}[c.b.kind]||1);
 for(const c of [...calls.values()].sort((a,b)=>priority(b)-priority(a))){
  const b=c.b;
  if(urgent||b.hp<=0||!g.friendly(0,b.team)||g.time>=c.until){
   for(const u of c.party)cgRelease(u);
   calls.delete(b);continue;
  }
  for(const u of c.party)if(u.hp<=0||u.manual||u.cvFlag||u.stuck>=2)cgRelease(u);
  if(t.fob&&fbSignals.get(g)?.site===b.id&&fbSignals.get(g).party.size>=3)continue;
  if(g.time<c.next)continue;
  c.next=g.time+2;
  const limit=priority(c)>1?5:3;
  if(c.party.size>=limit)continue;
  const eta=u=>Math.max(0,Vt(u,b)-g.stats(u).range)/g.stats(u).speed;
  const pool=g.armies[0].filter(u=>cgReserve(g,u)&&!u.homeGuard&&!u.focus&&!u.swing&&
    !u.beaconFoe&&!beaconRecovering(g,t,u)&&!u.rxRelief&&g.time-u.hit>3&&
    !/^(watch|survey|recon|relief)/.test(u.squad||"")&&(!u.tactic||u.tactic==="patrol"));
  for(const u of pool.sort((a,b)=>eta(a)-eta(b)||a.id-b.id)){
   // A patrol crossing the perimeter is still part of the home reserve.
   const home=$(u,t.home)<18**2||u.tactic==="patrol"||u.squad?.startsWith("patrol");
   if(home&&free<=0)continue;
   if(te[u.kind].aura&&[...c.party].some(v=>te[v.kind].aura))continue;
   const region=g.nav.region(u,0);
   if(!region||!g.nav.accessible(b,0,region)||Vt(u,b)>1.3&&!g.nav.route(u,b,1.3,0,false,null,Nt(u.kind))?.length)continue;
   if(home)free--;
   u.route=u.detour=null;u.again=0;
   cgPosts.set(u,c);c.party.add(u);
   g.stTrace?.("cg-dispatch",b.id,u.id,u.kind);
   if(c.party.size>=limit)break;
  }
 }
 if(!calls.size)cgCalls.delete(g);
}
function cgRelieve(g,u){
 const c=cgPosts.get(u),b=c.b;
 if(!cgEnabled(g)||u.manual||u.cvFlag||u.mission||u.post||u.climb||u.rd||huntOrders.has(u)||b.hp<=0||
    !g.friendly(0,b.team)||g.time>=c.until||u.stuck>=2){cgRelease(u);return false}
 const f=g.stats(u);let target=null,low=Infinity;
 const consider=a=>{
  if(!a||!g.seen(a)||a.hp<=0||a.post||a.climb||!g.hostile(0,a.team)||!te[a.kind]?.damage)return;
  const d=Vt(u,a),r=Dn(u,a,f.range);
  if(d>r+.001&&(Vt(a,b)>12||d>8||g.nav.region(u,0)!==g.nav.region(a,0)))return;
  const cost=d-(d<=r+.001?16:0)-(c.ids.has(a.id)?4:0);
  if(cost<low){target=a;low=cost}
 };
 for(const id of c.ids)consider(g.get(id));
 g.nearby(u,Math.max(3,f.range),consider);
 if(!target)g.move(u,b,1.3,false);
 else{
  const r=Dn(u,target,f.range);
  if(Vt(u,target)>r+.001)g.move(u,target,r,false);
  else{
   u.angle=Math.atan2(target.x-u.x,target.z-u.z);u.action="attack";
   if(u.cd<1e-4)g.beginStrike(u,target);
  }
 }
 return true;
}

function cvCampaignUnit(g,u){
 const t=g.me,s=te[u.kind];
 return u.team===0&&t.orders.army&&t.policy.army==='campaign'&&s?.damage>0&&!s.cover&&!u.manual&&!u.post&&!u.climb&&
  !u.regroup&&!u.homeGuard&&!(u.raidUntil>g.time)&&!(u.aidUntil>g.time)&&u.tactic!=='flank'&&
  (u.order==='attack'||u.order==='march')&&(u.mission||svMarch(u)||stKnownMember(g,u))
}
function cvSiegeThreat(g,u,b){
 if(!b||b.hp<=0||b.post||!g.hostile(u.team,b.team)||!g.seen(b))return 0
 if(b.type==='unit'){
  const spec=te[b.kind]
  if(!spec||!(spec.damage>0||spec.heal||spec.aura)||spec.role==='Worker')return 0
  return spec.role==='Siege'&&!spec.cover?4:3
 }
 if(b.type!=='building'||!b.done||_o(g,u,b))return 0
 return b.kind==='keep'||b.kind==='tower'||b.kind==='lookout'&&g.stats(b).damage>0?2:0
}
function cvCampaignContact(g,u,f,objective){
 if(!cvCampaignUnit(g,u))return null
 const duelChoice=duelAim(g,u);if(duelChoice&&cgPass(g,u,duelChoice,f))return duelChoice;
 const s=te[u.kind], siege=s.role==='Siege', antiMob=!!s.splash&&u.kind!=='trebuchet'&&u.kind!=='bombard'
 // Candidate radius is local to the force: no omniscient distant keep sniping.
 const reach=Dn(u,{type:'building'},f.range)
 const range=siege?Math.min(23,Math.max(10,reach+6)):Math.max(10,reach+3)
 let state=cvEngagement.get(u)
 if(!state||state.game!==g){state={game:g,next:0,id:0,reject:0,until:0};cvEngagement.set(u,state)}
 let old=g.get(state.id)
 if(old&&u.stuck>=2){state.reject=old.id;state.until=g.time+7;state.next=0;old=null}
 if(old&&g.ticks<state.next&&cgPass(g,u,old,f)&&cvSiegeThreat(g,u,old)&&Vt(u,old)<=range+1)return old
 if(!state.id&&g.ticks<state.next)return null
 state.next=g.ticks+8+u.id%3
 const here=objective||g.get(u.mission)||u.destination
 const span=here?Math.sqrt($(u,here)):0
 const vx=span>1?(here.x-u.x)/span:0,vz=span>1?(here.z-u.z)/span:0
 let best=null,low=Infinity
 g.nearby(u,range,(b)=>{
  const role=cvSiegeThreat(g,u,b),edge=Vt(u,b)
  if(!role||!cgPass(g,u,b,f)||b.id===state.reject&&g.time<state.until||edge>range)return
  let rank=edge
  if(role>=3){
   if((u.kind==='ram'&&edge>Dn(u,b,f.range))||b.climb&&f.range<2)return
   if(siege&&u.kind!=='ram'&&!antiMob&&edge>Dn(u,b,f.range)+.5)return
   if(!siege&&edge>Math.max(8.5,Dn(u,b,f.range)+2))return
   if(!siege&&f.range<2&&edge>2&&g.nav.region(b,u.team)!==g.nav.region(u,u.team))return
   if(antiMob&&edge>Dn(u,b,f.range)+2)return
   rank+=(siege&&!antiMob?9: -8)+(role===4?-3:0)
   if(edge<=Dn(u,b,f.range))rank-=3.1
  }else{
   // Prefer the nearest live defensive layer; don't chase behind the force.
   const ax=b.x-u.x,az=b.z-u.z
   if(span>4&&ax*vx+az*vz < -3.5 && edge>Math.max(6,reach))return
   if(!siege&&f.range<2&&edge>4){
    const ours=g.nav.region(u,u.team)
    if(!ours||!g.nav.accessible(b,u.team,ours))return
   }
   rank+=siege?-7: (f.range<2?1.5:3)
  }
  if(b===old)rank-=0.55
  if(rank<low||rank===low&&best&&b.id<best.id){best=b;low=rank}
 },true,f.range>2,true)
 state.id=best?.id||0
 return best
}
// Let the line move with its gun when nearby. Never wait for a far-away,
// immobile or wounded engine; independent flanking/relief stays untouched.
const cvPaced=new WeakMap();
function cvRestorePace(u){
 const old=cvPaced.get(u);
 if(old&&u.pace===old.value&&u.mission===old.mission&&u.destination===old.destination&&!u.manual)u.pace=old.before;
 cvPaced.delete(u);
}
function cvCampaignPace(g){
 if(g.ticks%10)return
 const army=g.armies[0], cols=new Map()
 if(!g.me.orders.army||g.me.policy.army!=='campaign'){
  for(const u of army)if(cvPaced.has(u))cvRestorePace(u);
  return
 }
 for(const u of army)if(u.hp>0&&cvCampaignUnit(g,u)&&mxSiege(u)&&u.hp>=u.max*.30&&u.stuck<2){
  const key=u.mission||0
  if(!cols.has(key))cols.set(key,[])
  cols.get(key).push(u)
 }
 for(const u of army){
  if(u.hp<=0||!cvCampaignUnit(g,u)||te[u.kind].role==='Siege'||u.order!=='march'||u.focus||u.action==='attack'){
   if(cvPaced.has(u))cvRestorePace(u);
   continue
  }
  const goal=g.get(u.mission)||u.destination
  if(!goal){if(cvPaced.has(u))cvRestorePace(u);continue}
  const distance=Math.sqrt($(u,goal))
  let gun=null,gap=0
  for(const e of cols.get(u.mission||0)||[]){
   const r=Math.sqrt($(e,goal))
   if($(u,e)>16**2||r>distance+14||r<distance-7||Vt(e,goal)<g.stats(e).range+2)continue
   if(!gun||$(u,e)<$(u,gun)){gun=e;gap=r-distance}
  }
  if(!gun){if(cvPaced.has(u))cvRestorePace(u);continue}
  const old=cvPaced.get(u),same=old&&u.pace===old.value&&u.mission===old.mission&&u.destination===old.destination
  const before=same?old.before:u.pace, pace=g.stats(gun).speed;
  const value=Math.min(g.stats(u).speed,Math.max(pace*.8,.6,pace+.19*(4-gap)));
  u.pace=value;cvPaced.set(u,{value,before,mission:u.mission,destination:u.destination})
 }
}

// The attacked realm can survive its Hall. Keep only the delegated column
// on this front and use live, reachable objectives from that same realm.
const cvFollow=new WeakMap();
function cvSearch(g,u,point,team){
 if(!g.command(u,"march",point,false))return false;
 u.tactic="scoutedMarch";
 cvFollow.set(u,{dest:u.destination,team});
 return true;
}
function cvFront(g,u){
 const s=cvFollow.get(u);
 if(!s||u.manual||!svMarch(u)||s.dest!==u.destination)return;
 return s.team;
}
function cvLostSight(g,u){
 const s=cvFollow.get(u);
 if(!s?.id||u.target!==s.id||u.mission!==s.id||u.order!=="attack")return;
 const b=g.get(s.id);
 if(b&&!g.seen(b))cvSearch(g,u,s.point,s.team);
}
function cvAfterBreach(g,fallen){
 const t=g.me,foe=g.teams[fallen.team];
 if(rvLeads(g,t)||!t.orders.army||t.policy.army!=="campaign"||g.trial||g.winner!==null||t.out||!foe||foe.out||
    !g.hostile(0,foe.id)||!g.seen(fallen)||t.focusUntil>g.time&&t.target!==foe.id||
    g.time-(g.get(t.hall)?.hit??-100)<5)return;
 const state=stKnownState.get(t),field=state?.body?.target===fallen.id?state.body:null;
 const force=g.armies[0].filter(u=>u.hp>0&&!u.manual&&!u.post&&!u.climb&&!u.gallery&&!u.forward&&
   !u.rd&&!u.cvFlag&&!u.homeGuard&&!u.escort&&!u.regroup&&!u.rxRelief&&!huntOrders.has(u)&&!cgPosts.has(u)&&
   !(u.aidUntil>g.time)&&!(u.raidUntil>g.time)&&!fbDuty.has(u)&&
   (u.mission===fallen.id||field&&stKnownOwned(g,u)));
 if(!force.length)return;
 const goals=g.towns[foe.id].filter(b=>b!==fallen&&g.seen(b)&&b.hp>0&&
   (duelCore(b)||duelFort(b))&&$(b,fallen)<30**2);
 const rank=b=>b.kind==="hall"?3:svTrains(b.kind)?b.done?2:1:0;
 goals.sort((a,b)=>rank(b)-rank(a)||$(a,fallen)-$(b,fallen)||a.id-b.id);
 let next,accepted=0,search=0;
 const routes=new Map();
 for(const u of force){
   if(duelCheck(g)&&u.mission&&duelHandOff(g,u)){next??=g.get(u.mission);accepted++;continue;}
   const region=g.nav.region(u,0);
   if(!region)continue;
   const range=g.stats(u).range,key=region+":"+range+":"+Nt(u.kind);
   if(!routes.has(key))routes.set(key,goals.slice(0,6).find(b=>{
     const reach=Dn(u,b,range);
     return Vt(u,b)<=reach||stObjectiveRoute(g,u,b,reach,Nt(u.kind))!=null;
   }));
   const b=routes.get(key);
   if(b&&g.command(u,"attack",b,false)){
     u.tactic=mxSiege(u)?"breach":"screen";u.mission=b.id;
     cvFollow.set(u,{id:b.id,team:b.team,point:{x:b.x,z:b.z}});
     next??=b;accepted++;
   }else if(!goals.length&&fallen.kind==="hall"){
     const axis=Math.atan2(fallen.z-u.z,fallen.x-u.x)+(u.id%5-2)*.28;
     for(const d of [8,5,0]){
       const at={x:fallen.x+Math.cos(axis)*d,z:fallen.z+Math.sin(axis)*d};
       const p=g.nav.open(at,0,2,q=>g.explored[Le(q.x,q.z)]&&g.nav.region(q,0)===region&&g.nav.fits(q.x,q.z,0,Nt(u.kind)));
       if(p&&$(u,p)>2**2&&stKnownPath(g,u,p)!=null&&cvSearch(g,u,p,foe.id)){search++;break;}
     }
   }
 }
 if(!accepted&&!search)return;
 if(field)state.body=null;
 if(t.pushHall===fallen.id||!t.pushHall){
    if(next)t.pushHall=next.id;else delete t.pushHall;
 }
 g.stTrace?.("pursue",foe.id,fallen.id,next?.id||0,accepted,search);
}
function mxMonitor(g,t,recall){
 if(t.id||recall)return
 const group=g.armies[0].filter(u=>u.hp>0&&!u.manual&&!u.post&&!u.climb&&(svMarch(u)||Fr(g,u)))
 if(!group.length)return
 const active=g.get(t.pushHall)
 const point=active||group.find(svMarch)?.destination
 if(!point)return
 // Do not let one stranded unit monopolise all future waves.
 for(const u of group){
  const here=u.mxAt
  if(!here||!Number.isFinite(here.x+here.z+here.time)||here.time>g.time||$(u,here)>2.25||u.action==='attack'||g.time-u.lastSwing<3||u.swing){
   u.mxAt={x:u.x,z:u.z,time:g.time}
  }else if(g.time-here.time>24)g.idle(u)
 }
 const force=group.filter(u=>svMarch(u)||Fr(g,u))
 if(!force.length)return
 if(!active||force.some(svMarch)){
  const visible=g.buildings.filter(b=>b.hp>0&&b.done&&g.hostile(0,b.team)&&g.seen(b)&&(b.kind==='hall'||svTrains(b.kind))&&$(b,point)<24**2)
  visible.sort((a,b)=>(b.kind==='hall')-(a.kind==='hall')||$(a,point)-$(b,point)||a.id-b.id)
  const team=cvFront(g,force.find(svMarch));
  const target=active?g.seen(active)&&active:visible.find(b=>(team==null||team===b.team)&&g.nav.accessible(b,0,g.nav.region(force[0],0)))
  if(target){
   if(t.fob)fbRemember(g,t,target);
   t.pushHall=target.id
   for(const u of force){
    if(!svMarch(u))continue
    const front=cvFront(g,u);
    if(front!=null&&front!==target.team)continue;
    u.mission=target.id
    if(mxSiege(u)){
     if(g.command(u,'attack',target,false)){u.mission=target.id;u.tactic='breach'}
    }else u.tactic='screen'
   }
  }
 }
 mxEscort(g,force,g.get(t.pushHall)||point)
}

function Vs(i) {
    return !i.id && i.orders.army && i.policy.army === "campaign" && Object.hasOwn(KA, i.campaignTempo) && KA[i.campaignTempo];
  }
  function $A(i) {
    let e = Vs(i);
    if(e&&i.fob)return "Normal waves before Imperial. Imperial FOB · "+e.minimum+" escorts at "+e.health+"% HP, including "+e.line+" melee. Three escorts per breaching engine. Keep five at the FOB. Send at least 15 escorts to reinforce the same objective after "+e.interval+"s.";
    return e ? "Normal waves before Imperial. Imperial Age \xB7 " + e.minimum + " fighters at " + e.health + "% HP, including a ram, ballista, mangonel, onager, trebuchet or bombard and " + e.line + " melee. At least " + e.interval + "s between pushes. " + (i.fob ? "Leave the FOB together." : "Depart from home.") : i.fob ? "Hold at the FOB. Choose Press or Finish to authorize an Imperial push." : "Normal campaign waves and raids. An FOB holds the field army.";
  }
  function Yf(i, e) {
    e === "press" || e === "finish" ? i.campaignTempo = e : delete i.campaignTempo;
  }
  function svMarch(u){return !u.manual&&u.hp>0&&u.tactic==="scoutedMarch"&&u.order==="march"}
  function Fr(i, e) {
    return e.team === 0 && !e.manual && !e.raidUntil && !!e.mission && e.mission === i.me.pushHall;
  }
  function eg(i, e, t) {
    if (e.id) return;
    mxMonitor(i,e,t);const marching=i.armies[0].filter(svMarch)
    if(marching.length){
      if(!t)return marching.length+" en route to scouted ground · "+marching.filter(mxSiege).length+" siege"
      for(const u of marching)i.idle(u)
    }
    let n = e.pushHall && i.armies[0].filter((r) => r.hp > 0 && Fr(i, r));
    if (t && (e.age >= 4 && Vs(e) || n?.length) && (e.pushRest = i.time + 12), !e.pushHall) return;
    if (!n.length || !i.get(e.pushHall)) {
      delete e.pushHall;
      return;
    }
    if (t) {
      for (let r of n) !r.post && !r.climb && !r.gallery && r.order !== "post" && i.idle(r);
      delete e.pushHall;
      return;
    }
    let s = n.some((r) => r.action === "attack" || i.time - r.lastSwing < 2);
    return n.length+" troops · "+n.filter(mxSiege).length+" siege" + (s ? " engaged \xB7 " : " en route \xB7 ") + $t(i.teams[i.get(e.pushHall).team]);
  }
  function Bb(i, e, t) {
    let n = i.targetFor(e), s = e.focusUntil > i.time && n?.id === e.target, r = s ? [n] : i.opponents(e).sort((a, f) => +(f === n) - +(a === n) || $(e.fob || e.home, a.home) - $(e.fob || e.home, f.home) || a.id - f.id), o = false;
    let ground=null; for (let a of r) {
      if (!i.explored[Le(a.home.x, a.home.z)]) {const local=e.fob&&fbKnown(i,e,a,t);if(local)return {enemy:local};continue;}
      let f = i.get(a.hall);
      if(!f||!i.seen(f)){
        for(const b of i.towns[a.id]){
          if(!svTrains(b.kind)||!b.done||b.hp<=0||!i.seen(b))continue
          o=true
          if(i.nav.accessible(b,0,t))return {enemy:{...a,hall:b.id,home:{x:b.x,z:b.z}}}
        }
        o=true
        if(!ground&&!i.visible[Le(a.home.x,a.home.z)]&&i.nav.accessible({...a.home,size:Me.hall.size},0,t))
          ground={...a,hall:0}
        continue
      }
      if (!(!f || f.hp <= 0 || !i.hostile(0, f.team)) && (o = true, i.nav.accessible(f, 0, t))) return { enemy: a };
    }
    return ground?{enemy:ground}:{reason:o?"No reachable objective in sight":s?"Scout the pinned base":"Scout an enemy base"};
  }
  function Lb(i, e, t) {
    let n = Vs(e);
    if (!n) return;
    let s = (g) => ({ status: "Holding \xB7 " + g });
    if (e.age < 4) return s("Reach the Imperial Age");
    if (e.expedition) return s("Existing campaign assembling");
    if (!e.fob && i.armies[0].filter((g) => g.hp > 0 && g.mission && !g.manual && !g.raidUntil).filter((g) => te[g.kind].damage && !te[g.kind].cover).length >= n.minimum) return s("Existing campaign in progress");
    if (e.rallyUntil > i.time) return s("Answering allied call");
    if (e.pushRest > i.time) return s("Regrouping after raid \xB7 " + Math.ceil(e.pushRest - i.time) + "s");
    let o = e.fob;
    if (t === "home") return s("Defending home");
    if (t === "blocked") return s("Move the blocked FOB");
    if (t === "contested") return s("Defending the FOB");
    let k=stMusterStates.get(e);let a = o || (k&&i.time>=k.pause&&k.point) || i.nav.open({ x: e.home.x, z: e.home.z + e.home.sign * 3.55 }, 0, 5), f = a && i.nav.region(a, 0);
    if (!f) return s("Staging route blocked");
    const radius=mxRadius(i.armies[0].filter(u=>u.forward).length);let c = [], d = 0, u = 0, l = 0;
    for (let g of i.armies[0]) {
      let T = e.squads?.[g.squad];
      if(o&&(!fbGuard(i,g)||fbDuty.has(g)))continue;
      if (!(g.hp <= 0 || g.manual || g.mission || g.post || g.climb || g.gallery || g.order === "post" || g.raidUntil > i.time || g.aidUntil > i.time || T?.site && T.deadline >= i.time || g.squad && !/^(field|relief|siege)/.test(g.squad))) {
        if (g.hp * 100 < n.health * g.max) {
          u++;
          continue;
        }
        if (g.focus || g.action === "attack" || g.swing) {
          l++;
          continue;
        }
        if (!mxStage(i,e,g,radius) || i.nav.region(g, 0) !== f) {
          d++;
          continue;
        }
        c.push(g);
      }
    }
    let h = c.filter((g) => te[g.kind].damage > 0 && !te[g.kind].cover), p = h.filter((g) => te[g.kind].role !== "Siege" && te[g.kind].range < 2), A = h.filter((g) => te[g.kind].role === "Siege" && te[g.kind].siege >= 1.4), m = h.length < n.minimum ? h.length + "/" + n.minimum + " fighters ready" : h.length + " fighters ready", x = [d && d + " to stage", u && u + " wounded", l && l + " fighting"].filter(Boolean);
    const active=o?i.armies[0].filter(u=>svMarch(u)||Fr(i,u)):[];
    const relief=active.length>0;
    if(o){
      const escorts=c.filter(fbFighter).length;
      const need=(relief?Math.max(15,n.minimum):n.minimum)+5;
      if(escorts<need)return s(escorts+"/"+need+" escorts incl. reserve");
      m=escorts+" escorts ready";
    }
    if (h.length < n.minimum) return s([m, ...x].join(" \xB7 "));
    if (!A.length&&!active.some(mxSiege)) {
      const train=i.armies[0].filter(g=>mxSiege(g)&&g.hp>0)
      const status=train.some(g=>!g.manual&&g.forward&&g.hp*100>=g.max*n.health)?"Siege moving or fighting":train.some(g=>g.manual)?"Manual siege · U to delegate":train.some(g=>g.post)?"Siege posted · Unload":train.some(g=>g.hp*100<g.max*n.health)?"Siege wounded":"Awaiting siege"
      return s(status+" · "+m)
    }
    if(o&&d>0&&i.armies[0].some(u=>fbGuard(i,u)&&(mxSiege(u)||fbFighter(u))&&!u.focus&&u.hp*100>=n.health*u.max&&$(u,o)>(radius**2)&&$(u,o)<(radius+5)**2&&i.nav.region(u,0)===f)){
      if(!Number.isFinite(e.mxWait)||e.mxWait>i.time||e.mxWait<=(e.lastWave??-Infinity))e.mxWait=i.time
      if(i.time-e.mxWait<6)return s("Gathering column · "+m)
    }else void(e.mxWait=undefined)
    if (p.length < n.line) return s(p.length + "/" + n.line + " melee ready");
    let { enemy: b, reason: w } = Bb(i, e, f);
    if (!b) {const scout=o&&!relief&&t==="open"&&w==="Scout an enemy base"&&fbScout(i,e);return scout?{status:scout}:s(w);}
    if (e.pushHall && e.pushHall !== b.hall) return s("Finishing current objective");
    if(o){
      if(relief&&!fbSameFront(i,e,active,b))return s("Finishing current objective");
      c=fbColumn(c,n);
      if(!c)return s("Gathering melee escorts");
    }
    let y = Math.ceil((e.lastWave ?? -1 / 0) + n.interval - i.time);
    return y > 0 ? s(m + " \xB7 regroup " + y + "s") : { force: c, relief, enemy: b, status: m + " \xB7 " + $t(b) };
  }
  function fu(i, e, t, n) {
    if(!e.fob&&i.armies[0].some(svMarch))return n||"En route to scouted ground";
    let { force: s, enemy: r, status: o, relief } = Lb(i, e, t);
    return s ? fbSendColumn(i,e,s,r,relief) ? (s=s.filter(u=>r.hall?u.mission===r.hall:svMarch(u)), e.pushHall = r.hall, mxEscort(i,s,r.home), e.waves++, e.lastWave = i.time, e.nextWave = i.time + 88 + (e.waves >= 5 ? e.waves * 17 % 34 : 0), i.log("Steward sent " + s.length + " troops to " + $t(r) + ".", "Swords", r.home.x, r.home.z), s.length + (n ? " reinforcements en route \xB7 " : " en route \xB7 ") + $t(r)) : "Holding \xB7 Objective unavailable" : n || o;
  }
  var ts = { block: { name: "Block", tip: "A mixed force places infantry in front, riders on the wings, archers and siege behind." }, line: { name: "Line", tip: "Cover a wide front. Set spears here to stop cavalry." }, wedge: { name: "Wedge", tip: "Lead with mounted troops and shock infantry. Strike an exposed side." }, loose: { name: "Loose", tip: "Spread out to limit losses from siege blasts." }, column: { name: "Column", tip: "Move along tight roads with a short front." }, turtle: { name: "Turtle", tip: "Form an outward-facing ring around bows and crews. Infantry screen shots from their side. Stands ground on arrival." } }, qa = Object.keys(ts);
  function Mi(i) {
    let e = 0, t = 0;
    for (let n of i) e += n.x, t += n.z;
    return { x: e / i.length, z: t / i.length };
  }
  function tg(i, e) {
    let t = te[i.kind];
    return t.heal || t.aura || t.role === "Worker" ? 6 : t.role === "Siege" && !t.cover && i.kind !== "ram" ? 5 : t.range > 2 && !t.cover ? 4 : e === "wedge" ? t.mounted ? 0 : t.role === "Shock" ? 1 : 2 : t.mounted ? 3 : t.counter === "Cavalry" || t.shield ? 0 : t.role === "Shock" ? 2 : 1;
  }
  function Db(i, e, t) {
    let n = Math.ceil(Math.sqrt(i * 1.42));
    e === "line" && (n = Math.min(i, Math.max(9, Math.ceil(Math.sqrt(i * 6.2))))), e === "column" && (n = Math.ceil(Math.sqrt(i / 8)));
    let s = e === "wedge" && i > 1, r = Ie(t || (s ? Math.round(Math.sqrt(i)) : Math.ceil(i / n)), s ? 2 : 1, i);
    if (!s) return Array.from({ length: r }, (a, f) => Math.ceil((i - f) / r));
    let o = [1];
    for (let a = 1, f = i - r; a < r; a++) {
      let c = Math.round(f * (2 * a + 1) / (r * r - a * a));
      o.push(1 + c), f -= c;
    }
    return o;
  }
  function Hi(i) {
    let e = te[i.kind];
    return e.role === "Siege" ? "engines" : e.heal || e.aura || e.role === "Worker" ? "support" : e.mounted ? "horse" : e.range > 2 ? "bows" : "foot";
  }
  function Fb(i, e, t, n) {
    let s = { foot: [], bows: [], horse: [], engines: [], support: [] };
    for (let A of i) s[Hi(A)].push(A);
    let r = e === "turtle", o = s.horse;
    if (!r && (i.length < 4 || Object.values(s).filter((A) => A.length).length === 1)) return;
    let a = [], f = Math.max(3, Math.ceil(Math.sqrt(i.length * 1.52))), c = 0, d = 0, u = 0, l = 0;
    function h(A, m, x) {
      if (!A.length) return;
      let b = 0;
      for (let w = 0; w < m; w++) {
        let y = Math.ceil((A.length - b) / (m - w)), g = A.slice(b, b + y).sort((P, k) => n(P) - n(k) || P.id - k.id);
        b += y;
        let T = Math.max(...g.map((P) => ht[P.kind])), v = 0.46, S = (g.reduce((P, k) => P + 2 * ht[k.kind] + v, 0) - v) / 2;
        l && (c += T + d + (w ? 0.6 : x));
        let I = -S;
        for (let P of g) {
          let k = ht[P.kind];
          a.push({ id: P.id, kind: P.kind, side: I + k, depth: -c }), I += 2 * k + v;
        }
        l++, u = Math.max(u, S), d = T;
      }
    }
    if (r) {
      let A = s.foot;
      A.length || A.push(...(o.length ? o : s.bows.length ? s.bows : s.engines.length ? s.engines : s.support).splice(0));
      let m = s.bows.concat(s.support, s.engines), x = Math.ceil(m.length / Math.ceil(Math.sqrt(m.length || 1)));
      h(m, t ? Ie(t - 2, 1, m.length) : Math.ceil(m.length / Math.max(1, x)), 0.5);
      for (let S of a) S.depth += c / 2;
      let b = Math.max(...A.map((S) => ht[S.kind]), 0.25), w = Math.max(0, ...a.map((S) => Math.hypot(S.depth, S.side) + ht[S.kind] + b + 0.65)), y = Math.max(w, (2 * b + 0.36) / (2 * Math.sin(Math.PI / Math.max(2, A.length))), 0.7), g = w > 0 && A.length < Math.PI * y ? Math.PI : Math.PI * 2, T = A.slice().sort((S, I) => n(S) - n(I) || S.id - I.id), v = (A.length - 1) / 2;
      for (let S = 0; S < A.length; S++) {
        let I = (S - v) * g / A.length, P = T[S];
        a.push({ id: P.id, kind: P.kind, side: y * Math.sin(I), depth: y * Math.cos(I), face: I });
      }
      l += 2, u = Math.max(u, y + b);
    } else {
      let A = [{ units: s.foot, gap: 0.8 }, { units: s.bows, gap: 1.17 }, { units: s.support, gap: 0.61 }, { units: s.engines, gap: 1.3, limit: Math.max(2, Math.ceil(f * 0.68)) }].filter((m) => m.units.length);
      for (let m of A) m.rows = Math.ceil(m.units.length / (m.limit || f));
      if (t && t !== A.reduce((m, x) => m + x.rows, 0)) {
        let m = Math.min(t, i.length - o.length);
        for (; A.length > m; ) {
          let x = A.length === 2 ? 0 : 1;
          A[x].units.push(...A.splice(x + 1, 1)[0].units);
        }
        for (let x of A) x.rows = 1;
        for (let x = A.length; x < m; x++) {
          let b = A.reduce((w, y) => w.units.length / w.rows >= y.units.length / y.rows ? w : y);
          b.rows++;
        }
      }
      for (let m of A) h(m.units, m.rows, m.gap);
      for (let m of a) m.depth += c / 2;
    }
    if (o.length) {
      let A = o.slice().sort((x, b) => n(x) - n(b) || x.id - b.id), m = Math.floor(A.length / 2);
      for (let x of [-1, 1]) {
        let b = x < 0 ? A.slice(0, m) : A.slice(m);
        if (!b.length) continue;
        let w = Math.max(...b.map((S) => ht[S.kind])), y = w * 2 + 0.54, g = Math.ceil(Math.sqrt(b.length * 0.88)), T = t ? Math.min(b.length, t > i.length - o.length ? t : Math.min(g, t)) : g, v = Math.ceil(b.length / T);
        l = Math.max(l, T);
        for (let S = 0, I = 0; S < T; S++) {
          let P = t ? Math.ceil((b.length - I) / (T - S)) : Math.min(v, b.length - I);
          for (let k = 0; k < P; k++) {
            let L = b[I++], F = u + 1.06 + w + y * (x < 0 ? (t ? P : v) - k - 1 : k);
            a.push({ id: L.id, kind: L.kind, side: x * F, depth: ((T - 1) / 2 - S) * y });
          }
        }
      }
    }
    let p = Math.max(...a.map((A) => Math.abs(A.side) + ht[A.kind]));
    return { slots: a, span: p, half: Math.max(...a.map((A) => Math.abs(A.depth))), ranks: Math.max(1, Math.min(l, i.length)) };
  }
  function du(i, e, t = "block", n, s) {
    Object.hasOwn(ts, t) || (t = "block");
    let r = Mi(i), o = $(r, e) < 0.04 ? i[0].angle : Math.atan2(e.x - r.x, e.z - r.z), a = n ?? o, f = Math.sin(a), c = Math.cos(a), d = $(r, e) > 16 ? o : a, u = Math.sin(d), l = Math.cos(d), h = (S) => (S.x - r.x) * u + (S.z - r.z) * l, p = (S) => (S.x - r.x) * l - (S.z - r.z) * u, A = i.slice().sort((S, I) => tg(S, t) - tg(I, t) || h(I) - h(S) || p(S) - p(I) || S.id - I.id), m = (t === "block" || t === "turtle") && Fb(A, t, s, p);
    if (m) {
      for (let S of m.slots) S.x = e.x + c * S.side + f * S.depth, S.z = e.z - f * S.side + c * S.depth;
      return { origin: r, yaw: a, shape: t, ...m };
    }
    let x = t === "loose" ? 1.3 : t === "line" ? 0.35 : t === "wedge" ? 0.53 : t === "column" ? 0.38 : 0.46, b = [], w = 0, y = 0, g = 0, T = 0, v = Db(i.length, t, s);
    for (let S of v) {
      let I = A.slice(w, w + S).sort((F, D) => p(F) - p(D) || F.id - D.id);
      w += S;
      let P = Math.max(...I.map((F) => ht[F.kind]));
      b.length && (y += Math.max(P + g + x + 0.24, (P + g) * 1.47));
      let k = I.reduce((F, D) => F + 2 * ht[D.kind] + x, 0) - x, L = -k / 2;
      for (let F of I) {
        let D = ht[F.kind];
        b.push({ id: F.id, kind: F.kind, side: L + D, depth: -y }), L += 2 * D + x;
      }
      g = P, T = Math.max(T, k / 2);
    }
    for (let S of b) S.depth += y / 2, S.x = e.x + c * S.side + f * S.depth, S.z = e.z - f * S.side + c * S.depth;
    return { origin: r, yaw: a, shape: t, slots: b, span: T, half: y / 2, ranks: v.length };
  }
  function Nb(i, e, t, n, s, r, o) {
    let a = [];
    function f(d, u, l = true) {
      let h = ht[d.kind];
      if (!u || n && i.region(u, t) !== n) return false;
      for (let p of s) if ($(u, p) < (h + ht[p.kind] + 0.2) ** 2) return false;
      return !(l && o && !i.watchSpace(u, t) || l && r && !i.wide(r, u, t, Nt(d.kind)));
    }
    function c(d, u) {
      d.x = u.x, d.z = u.z, s.push(d);
    }
    for (let d of e.slots) {
      let u = i.footing(d, t, Nt(d.kind));
      f(d, u) ? c(d, u) : a.push(d);
    }
    for (let d of a) {
      let u = (h) => i.open(d, t, 18, (p) => f(d, i.footing(p, t, Nt(d.kind)), h)), l = u(true) || (o || r) && u(false);
      l ? c(d, i.footing(l, t, Nt(d.kind))) : d.blocked = true;
    }
  }
  function Nr(i, e, t, n, s, r, o = [], a, f = false) {
    let c = du(e, t, s, r, a), d = e[0].team, u = n === "march" ? 0 : i.region(e[0], d), l = [];
    if ((n === "move" || n === "guard" || f) && o.length) {
      let p = (Math.hypot(c.span, c.half) + 6) ** 2;
      for (let A of o) {
        if (A.hp <= 0 || A.post || !i.friendly(A.team, d) || e.includes(A)) continue;
        let m = A.guard || A.deploy || f && A.order === "march" && A.band ? A.destination : A.order === "hold" || f && A.order === "idle" || A.action === "build" || A.action === "gather" ? A : null;
        m && $(m, t) < p && l.push({ x: m.x, z: m.z, kind: A.kind });
      }
    }
    let h = n === "move" && e.length > 3 && i.fits(t.x, t.z, d, 0.44) ? t : null;
    if (Nb(i, c, d, u, l, h, n === "guard"), h) {
      let p = Math.sin(c.yaw), A = Math.cos(c.yaw);
      for (let m of c.slots) {
        let x = m.x - t.x, b = m.z - t.z, w = x * A - b * p, y = x * p + b * A;
        Math.abs(w - m.side) + Math.abs(y - m.depth) < 1e-3 || (m.side = w, m.depth = y, c.span = Math.max(c.span, Math.abs(w) + ht[m.kind]), c.half = Math.max(c.half, Math.abs(y)));
      }
    }
    return c;
  }
  function Ub(i, e, t, n, s, r) {
    let o = (A) => {
      let m = i.open(A, n);
      return m && i.footing(m, n, 0.44);
    }, a = o(e.origin), f = o(t), c = [];
    if (!a || !f || e.slots.length < 2 || $(a, f) < 16) return c;
    let d = e.span >= 1.6, u = i.route(a, f, 0.01, n, s === "march", r, 0.44, d);
    if (!u) return c;
    let l = u.findIndex((A) => A.block);
    l >= 0 && (u.length = l);
    let h = a, p = 0;
    for (let A = 0; A < u.length; A++) {
      for (; A + 1 < u.length && (!r || $(h, u[A + 1]) < 8) && i.wide(h, u[A + 1], n, 0.44) && (!d || i.wide(h, u[A + 1], n, 0.92)); ) A++;
      let m = u[A], x = Math.sqrt($(h, m));
      x < 1e-3 || (c.push({ x: h.x, z: h.z, fx: (m.x - h.x) / x, fz: (m.z - h.z) / x, start: p, end: p + x }), p += x, h = m);
    }
    return c;
  }
  function Ao(i, e, t = 0) {
    let n = 0;
    for (; n + 1 < i.length && i[n].end < e; ) n++;
    let s = i[n];
    return { x: s.x + (e - s.start) * s.fx + t * s.fz, z: s.z + (e - s.start) * s.fz - t * s.fx };
  }
  function zb(i, e, t, n) {
    let s = t.at(-1)?.end || 0, r = [], o = [], a = e.half * 2 + 5.2, f = -1 / 0;
    if (!s || e.span < 0.64) return r;
    let { slots: c, half: d, span: u } = e, l = Math.max(...c.map((A) => ht[A.kind])), h = Math.min(0.44, l), p = 2 * l + 0.12;
    for (let A = 2; A < s - 2; A += 0.5) {
      let m = function(y) {
        let g = 0;
        for (; g < u * 1.5; ) {
          let T = Ao(t, A, (g + 0.25) * y);
          if (!i.fits(T.x, T.z, n, h)) break;
          g += 0.25;
        }
        return g;
      }, x = m(-1);
      if (x >= u * 1.5) continue;
      let b = m(1), w = x + b + h * 2;
      if (!(w >= u * 1.54 || b >= u * 1.5)) {
        if (w + 0.12 < 2 * p) {
          for (; o.length && o.at(-1).d > f && A - o.at(-1).d < a; ) o.pop();
          f = A;
        } else if (A - f < a) continue;
        o.push({ d: A, width: w, offset: (b - x) / 2 });
      }
    }
    for (let { d: A, width: m, offset: x } of o) {
      let b = r.at(-1);
      (!b || A - b.exit >= a) && (b = { entry: A, exit: A, width: 1 / 0 }, r.push(b)), b.exit = A, m < b.width && Object.assign(b, { width: m, offset: x });
    }
    for (let A of r) {
      let m = Math.max(1, Math.floor((A.width + 0.12) / p)), x = c.slice().sort((y, g) => g.depth - y.depth || Math.abs(y.side - A.offset) - Math.abs(g.side - A.offset));
      A.begin = Math.max(0, A.entry - d - 2.6), A.end = Math.min(s, A.exit + d + 2.6), A.duration = 0, A.files = {};
      let b = 0, w = 0;
      for (let y = 0; y < x.length; y += m) {
        let g = x.slice(y, y + m).sort((v, S) => v.side - S.side), T = Math.max(...g.map((v) => ht[v.kind]));
        y && (b += T + w + 0.105), w = T;
        for (let [v, S] of g.entries()) {
          let I = Math.max(0, b + S.depth - d);
          A.files[S.id] = [I, A.offset + (v - (g.length - 1) / 2) * p], A.duration = Math.max(A.duration, I);
        }
      }
    }
    return r;
  }
  function Ob(i, e, t, n) {
    let s = i.travel, r = e.side + (i.waitOffset || 0);
    for (let d of i.gates) {
      if (s < d.begin) break;
      if (s >= d.end + d.duration) {
        s -= d.duration;
        continue;
      }
      let [u, l] = d.files[t.id];
      s = Ie(s - u, d.begin, d.end);
      let h = s + e.depth, p = Ie(1 - Math.max(d.entry - h, h - d.exit) / 2.6, 0, 1);
      r += (l - r) * p;
      break;
    }
    let o = s + e.depth, a = Ao(i.path, o, r), f = Nt(t.kind);
    if (!n.fits(a.x, a.z, t.team, f)) {
      let d = Ao(i.path, o);
      for (let u = 0; u < 4 && !n.fits(a.x, a.z, t.team, f); u++) a.x = (a.x + d.x) / 2, a.z = (a.z + d.z) / 2;
    }
    let c = Ie(1 - (i.length - s) / i.turn, 0, 1);
    if (c > 0 && r === e.side) {
      let d = Ao(i.path, s), u = i.yaw - i.rotation * (1 - c);
      a.x = d.x + Math.sin(u) * e.depth + Math.cos(u) * r + (t.destination.x - e.x) * c, a.z = d.z + Math.cos(u) * e.depth - Math.sin(u) * r + (t.destination.z - e.z) * c;
    }
    return n.footing(a, t.team, f);
  }
  function ic(i, e, t = false) {
    let n = i.nav, s = Nt(e.kind), r = e.team, o = n.region(e, r), a = [];
    for (let p of i.units) {
      if (p === e || p.hp <= 0 || p.post || !n.friendly(r, p.team)) continue;
      let A = p.band || p.guard ? p.destination : null;
      A && a.push({ ...A, kind: p.kind }), (p.order === "hold" || p.action === "build" || t && p.jam) && a.push(p);
    }
    let f = (p) => p && n.region(p, r) === o && a.every((A) => $(A, p) >= (ht[e.kind] + ht[A.kind] + 0.12) ** 2), c = e.destination, d = (p) => f(p) && (!t || !e.guard || n.watchSpace(p, r)) && (!t || $(p, c) > 0.45 && n.wide(e, p, r, s)), u = !t && n.footing(c, r, s) || null, h = (d(u) ? u : n.open(t ? e : c, r, t ? 5 : 18, (p) => d(n.footing(p, r, s)))) || t && e.jam >= 8 && !e.guard && n.open(e, r, 5, (p) => f(p) && $(p, c) > 0.45 && n.watchSpace(p, r));
    if (!h) return false;
    if (e.destination = n.footing(h, r, s), e.guard && (e.guard = e.destination), e.band) {
      let p = i.bands.find((A) => A.id === e.band)?.slots.find((A) => A.id === e.id);
      p && Object.assign(p, e.destination);
    }
    return e.atSlot = false, e.route = e.detour = e.lastStep = null, e.jam = e.again = e.stuck = e.delay = 0, true;
  }
  function go(i, e) {
    let t = e[0]?.band;
    return t && e.every((n) => n.band === t) ? i.bands.find((n) => n.id === t) : null;
  }
  function hu(i, e, t, n, s = {}) {
    let r = go(i, e);
    return !r || !r.manual || !r.slots.every((o) => i.get(o.id)?.band !== r.id || e.includes(i.get(o.id))) ? false : r.order === "attack" || r.queue.length >= 12 || r.queue.at(-1)?.order === "attack" ? null : (r.queue.push({ point: { x: t.x, z: t.z }, order: n, shape: s.shape || r.shape, angle: s.angle, ranks: s.ranks, target: n === "attack" ? t.id : void 0 }), r);
  }
  var uu = (i, e, t) => i && (e === "march" || e === "attack") || e === "move" && t === "flank";
  function Xf(i, e, t, n, s, r = {}) {
    let o = e.filter((y) => y.hp > 0 && (s || !y.manual));
    if (!o.length) return null;
    let a = { x: t.x, z: t.z };
    if (r.append) {
      let y = hu(i, o, t, n, r);
      if (y !== false) return y;
    }
    let f = o[0].team, c = r.shape;
    !c && !s && (o.filter((y) => te[y.kind].mounted).length >= o.length * 0.5 ? c = "wedge" : c = n === "guard" ? "line" : i.teams[f].counter === "Siege" ? "loose" : "block");
    let d = Nr(i.nav, o, a, r.victim ? "march" : n, c, r.angle, i.units, r.ranks, r.continuing), u = ++i.nextBand, l = d.slots.slice().sort((y, g) => g.depth - y.depth || Math.abs(y.side) - Math.abs(g.side));
    if (d.slots = d.slots.filter((y) => {
      let g = i.get(y.id);
      return y.blocked || !i.command(g, n, r.victim || y, s) ? false : (r.victim && (g.destination = { x: y.x, z: y.z }), g.band = u, g.rank = l.indexOf(y), g.shape = d.shape, g.facing = d.yaw + (y.face || 0), g.tactic = r.tactic || "", g.tactic === "flank" && n === "march" && r.mark && (g.target = r.mark), r.mission && (g.mission = r.mission), g.deploy = s && n === "move" && (o.length > 1 || r.angle != null) && g.kind !== "villager", true);
    }), !d.slots.length) return null;
    let h = uu(s, n, r.tactic) ? [] : Ub(i.nav, d, a, f, r.victim ? "march" : n, r.forts), p = zb(i.nav, d, h, f), A = h.at(-1)?.end || 0, m = A ? d.yaw - Math.atan2(h.at(-1).fx, h.at(-1).fz) : 0, x = Math.atan2(Math.sin(m), Math.cos(m)), b = Math.min(A, h.at(-1) ? A - h.at(-1).start : 0, Math.max(3, Math.hypot(d.span, d.half) * Math.abs(x) * 1.25)), w = { id: u, point: a, shape: d.shape, yaw: d.yaw, ranks: d.ranks, slots: d.slots, manual: s, order: n, team: f, path: h, gates: p, tactic: r.tactic || "", mission: r.mission || 0, travel: 0, length: A, turn: b, rotation: x, span: d.span, target: r.victim?.id, total: A + p.reduce((y, g) => y + g.duration, 0), queue: r.queue || [] };
    return s && (i.bands = i.bands.filter((y) => y.slots.some((g) => i.get(g.id)?.band === y.id))), i.bands.push(w), w;
  }
  function Gb(i, e) {
    let t = [];
    for (let n of e) {
      if (n.waiting = false, uu(n.manual, n.order, n.tactic)) continue;
      let s = n.travel;
      for (let r of n.gates) {
        if (s > r.end + r.duration) {
          s -= r.duration;
          continue;
        }
        if (s < r.begin - 6) break;
        let o = Ao(n.path, r.entry, r.offset), a = Ao(n.path, r.exit, r.offset);
        t.push({ b: n, gate: r, near: o, far: a, dist: r.begin - s });
        break;
      }
    }
    t.sort((n, s) => n.dist - s.dist || n.b.id - s.b.id);
    for (let n = 0; n < t.length; n++) {
      let s = t[n];
      for (let r = 0; r < n; r++) {
        let o = t[r];
        if (!i.friendly(s.b.team, o.b.team) || o.b.waiting || $(s.near, o.far) > 8 || $(s.far, o.near) > 8 || $(s.near, o.near) + $(s.far, o.far) <= $(s.near, o.far) + $(s.far, o.near)) continue;
        s.b.waiting = s.dist <= 1.2;
        let a = s.b.waitSide ?? 1, f = (s.b.span + o.b.span + 0.6) * a, c = Ao(s.b.path, s.b.travel, f);
        s.b.waitSide === void 0 && (s.b.waitSide = i.nav.pass(c.x, c.z, s.b.team) ? 1 : -1), s.b.waitOffset = f * Ie((6 - s.dist) / 4.8, 0, 1);
        break;
      }
    }
  }
  function Vb(i, e, t, n) {
    for (let s of e.slots) {
      let r = i.get(s.id);
      if (r === n || r?.band !== e.id || r.manual || !r.guard || r.onWatch || r.focus || r.kind !== n.kind || !r.jam || $(n, r) > 3 || $(n, r.guard) + $(r, n.guard) + 0.5 >= $(n, n.guard) + $(r, r.guard)) continue;
      let o = n.guard;
      n.guard = n.destination = r.guard, r.guard = r.destination = o, Object.assign(t, n.guard), Object.assign(s, r.guard);
      for (let a of [n, r]) a.route = a.detour = a.lastStep = null, a.jam = a.delay = a.stuck = a.again = 0;
      break;
    }
  }
  function Hb(i, e, t, n) {
    let s = n?.slots.map((u) => i.get(u.id)).filter((u) => u?.band === n.id && u.hp > 0 && !u.post && !u.climb && ["foot", "bows"].includes(Hi(u)));
    for (let u of t) u.pace = 0;
    if (!s?.length) return false;
    let r = Math.sin(n.yaw), o = Math.cos(n.yaw), a = (u) => u.x * r + u.z * o;
    s.sort((u, l) => a(l) - a(u));
    let f = s[Math.floor((s.length - 1) * 0.33)], c = a(f);
    if (a(e.point) - c <= 2 || s.some((u) => u.action === "attack" && $(u, e.point) < 14 ** 2)) return false;
    let d = Math.min(i.stats(f).speed, f.pace || 1 / 0);
    for (let u of t) {
      let l = a(u) - c;
      l >= 2.6 ? i.guides.set(u.id, u) : u.pace = Math.max(0.24, d + (0.65 - l) * 0.85);
    }
    return true;
  }
  function ig(i, e) {
    i.guides.clear();
    let t = i.bands;
    for (let n of t) n.waitOffset = 0;
    Gb(i, t), i.bands = [];
    for (let n of t) {
      let s = uu(n.manual, n.order, n.tactic), r = 1 / 0, o = 0, a = 0, f = 0, c = [], d = n.manual && n.order === "march" && n.queue.length && n.queue[0].order !== "move", u = n.tactic === "flank" && n.order === "move", l = d ? [] : null;
      for (let h of n.slots) {
        let p = i.get(h.id);
        p?.band !== n.id || p.hp <= 0 || !p.destination || (c.push(p), p.focus && a++, n.finish && p.guard && !p.manual && !p.focus && !p.onWatch && p.jam >= 2 && i.ticks % 10 === p.id % 10 && Vb(i, n, h, p), n.finish && i.time - n.finish > 10 && !p.focus && !p.post && (p.jam >= 4 || p.stuck >= 3) && i.ticks % 20 === p.id % 20 && $(p, p.destination) > 0.25 && $(p, p.destination) < 25 && (p.guard && !p.manual || !i.nav.watchSpace(p, p.team) || !i.nav.wide(p, p.destination, p.team, Nt(p.kind)) || n.slots.length === 1) && ic(i, p, true), s || (r = Math.min(r, i.stats(p).speed, (svMarch(p)||Fr(i,p))?1/0:p.pace||1/0)), p.forming = !!n.finish && (!s || $(p, p.destination) < 16), d ? !p.focus && $(p, p.destination) < 0.85 ** 2 && l.push(p) : (u ? $(p, p.destination) < 1.4 ** 2 : p.atSlot && $(p, p.destination) < 0.016) && o++);
      }
      if (c.length) {
        if (n.screen) {
          if (Hb(i, n, c, t.find((h) => h.id === n.screen && h.team === n.team && h.tactic === "screen"))) {
            i.bands.push(n);
            continue;
          }
          delete n.screen;
        }
        if (c.every((h) => h.post)) {
          i.bands.push(n);
          continue;
        }
        if (n.order === "attack") {
          let h = i.get(n.target);
          if (s && h && c.length > 1 && !c.some((p) => p.action === "attack")) {
            i.bands.push(n);
            continue;
          }
          if (s || !h || $(h, n.point) > 10 || n.travel >= n.total - 2 || c.length === 1) {
            for (let p of c) p.band = 0, p.destination = null, p.route = null;
            continue;
          }
        }
        if (!s && n.travel < n.total && (c.length > 1 || n.queue.length)) {
          let p = n.travel > n.total - n.turn && Math.abs(n.rotation) > 0.15 ? 0.59 : 0.95;
          if (p *= 0.5 + 0.5 * Ie(n.travel / 0.35, 0, 1), n.travel < 6 && !n.waiting && n.slots.length >= 5) {
            for (let A of n.slots) {
              let m = i.get(A.id);
              if (m?.band !== n.id) continue;
              let x = Ao(n.path, n.travel + A.depth, A.side);
              $(x, m) > 0.9 && f++;
            }
            f > c.length * 0.2 && (p *= f > c.length * 0.6 ? 0.64 : 0.81);
          }
          if (n.order === "march" && a >= Math.max(2, c.length * 0.24) && (p *= 0.7), n.waiting || (n.travel += r * e * p), n.travel < n.total) {
            for (let A of n.slots) {
              let m = i.get(A.id);
              if (m?.band !== n.id || !m.destination || m.focus || m.atSlot) continue;
              let x = Ob(n, A, m, i.nav);
              x && i.guides.set(m.id, x);
            }
            i.bands.push(n);
            continue;
          }
        }
        if (n.finish || (n.finish = i.time), o > (n.assembled || 0) && (n.assembled = o, n.progressAt = i.time), n.queue.length && (d ? l.length : o === c.length || o >= c.length * 0.65 && i.time - n.finish > 1)) {
          let h = n.queue[0], p = l || c, A = h.order === "attack" && i.get(h.target);
          if (A?.hp > 0 && i.hostile(n.team, A.team) ? i.attackGroup(p, A, h.shape, n.manual, n.tactic, n.mission) : Xf(i, p, h.point, h.order === "attack" ? "march" : h.order, n.manual, { shape: h.shape, angle: h.angle, ranks: h.ranks, queue: n.queue.slice(1), mark: h.target, tactic: n.tactic, mission: n.mission, continuing: !!d })) {
            p.length < c.length && i.bands.push(n);
            continue;
          }
          n.queue.shift(), i.event("error", h.point, "No room at that waypoint.", n.team);
        }
        if (!n.queue.length && (o === c.length || i.time - (n.progressAt || n.finish) > 60 || n.order === "march")) for (let h of c) h.atSlot && $(h, h.destination) < 0.016 && i.arrive(h);
        c.some((h) => h.band === n.id) && i.bands.push(n);
      }
    }
  }
  var Ur = 7, Za = 100, nc = (i) => i.kind === "keep" ? Se(0, 160, 60, 120) : Se(0, 80, 0, 50), zr = (i) => i.kind === "keep" ? 35 : 15, pu = "#bd843e", xo = (i) => i.kind === "keep" ? 108 : 72, ms = (i) => i?.type === "unit" && i.team>=0 && !i.post && !i.climb && i.hp > 0 && !["Worker", "Siege", "Support"].includes(te[i.kind].role), Hs = (i) => ({ x: i.x, z: i.z + i.size / 2 + 1.8 }), ng = ["Greenhollow", "Highfield", "Oakcross", "Timberwick", "Goldmere", "Kingsford", "Greystone", "Briar Tor"];
  function sc(i, e, war) {
    let t = e.length / roadW, n = [], s = (o, a) => {
      if (o < 9 || a < 9 || o > roadW-9 || a > t - 9) return false;
      let f = { x: o, z: a };
      if (i.some((c) => $(c, f) < 23 ** 2) || n.some((c) => $(c, f) < 20 ** 2)) return false;
      for (let c = o - 6; c <= o + 6; c++) for (let d = a - 6; d <= a + 6; d++) if (e[Le(c, d)]) return false;
      return true;
    };
    function r(o, a, f, c, d, u = true) {
      let l = 1 / 0, h;
      for (let A = -26; A <= 26; A++) for (let m = -26; m <= 26; m++) {
        let x = a + A + 0.5, b = f + m + 0.5, w = A * A + m * m;
        w >= l || !s(x, b) || u && (!s(roadW - x, t - b) || Math.hypot(roadW - 2 * x, t - 2 * b) < 22) || (l = w, h = { x, z: b });
      }
      if (!h) throw Error("No space for town");
      let p = (A, m, x) => {
        let b = Me[d].size, w = b / 2 + 2, y = -1 - n.length, g = [[-w, 1.5], [w - 1, -w], [w, -0.5]].map(([T, v], S) => ({ x: A + T, z: m + v, size: 2, type: "lot", id: y, variant: S }));
        n.push({ type: "site", id: y, x: A, z: m, kind: d, resource: c, name: x, size: b, lots: g, owner: -1, fort: 0, claimant: -1, progress: 0, contested: false, guarded: false, rebuild: 0 });
      };
      p(h.x, h.z, ng[o]), u && p(roadW - h.x, t - h.z, ng[o + 1]);
    }
if(roadW===224||roadW===288){
 const scale=roadW/128;
 if(i.length>=5){r(0,23*scale,106*scale,"food","tower");r(2,98*scale,106*scale,"wood","tower");r(4,60*scale,99*scale,"gold","keep");r(6,12*scale,136*scale,"stone","tower");}
 else if(i.length===3){r(0,19*scale,79*scale,"food","tower",false);r(2,108*scale,79*scale,"wood","tower",false);r(4,64*scale,23*scale,"gold","keep",false);}
 else if(i.length===2){r(0,18*scale,75*scale,"food","tower");r(4,15*scale,37*scale,"gold","keep");}
 else{r(2,11*scale,70*scale,"wood","tower");r(4,64*scale,14*scale,"gold","keep");}
 if(war)wrMoreTowns(i,e,n,r);return n;
}if(t===248){r(0,32,193,"food","tower");r(2,87,172,"wood","tower");r(4,157,154,"gold","keep");r(6,222,181,"stone","tower");return n}if(t===192){r(0,53,124,"food","tower");r(4,139,124,"gold","keep");return n}    return t > 128 ? (r(0, 23, 106, "food", "tower"), r(2, 98, 106, "wood", "tower"), r(4, 60, 99, "gold", "keep"), r(6, 12, 136, "stone", "tower")) : i.length === 3 ? (r(0, 19, 79, "food", "tower", false), r(2, 108, 79, "wood", "tower", false), r(4, 64, 23, "gold", "keep", false)) : i.length === 2 ? (r(0, 18, 75, "food", "tower"), r(4, 15, 37, "gold", "keep")) : (r(2, 11, 70, "wood", "tower"), r(4, 64, 14, "gold", "keep")), n;
  }
  var mu = ({ owner: i, fort: e, claimant: t, progress: n, contested: s, guarded: r = false, rebuild: o }) => ({ owner: i, fort: e, claimant: t, progress: n, contested: s, guarded: r, rebuild: o });
  function sg(i, e, t) {
    i.sites = t?.length === 0 ? [] : sc(e, i.grid, i.options.war);
    for (let [n, s] of i.sites.entries()) {
      t && Object.assign(s, mu(t[n]));
      for (let r of s.lots) i.nav.mark(r);
      i.nav.mark(s);
    }
  }
  function Au(i, e) {
    let t = i.get(e.site);
    !t || t.fort !== e.id || (Object.assign(t, { owner: -1, fort: 0, progress: 0, claimant: -1, contested: false, guarded: false, rebuild: i.time + Za }), i.nav.mark(t), i.log(t.name + " lies in ruins. Rebuild early or wait " + Za + "s.", "Flag", t.x, t.z));
  }
  function gu(i, e) {
    e.rebuild = 0, i.ruins = i.ruins.filter((t) => t.x !== e.x || t.z !== e.z), i.version++;
  }
  function Wb(i, e) {
    let t = i.teams[e.claimant], n = i.get(e.fort);const from=e.owner;
    if (n) {
      let r = n.hp / n.max, o = n.team;
      n.team = t.id, n.max = i.stats(n).hp, n.hp = Math.max(1, r * n.max), n.install = null, n.postMode = "", n.blockPost = 0, n.rally = null, n.cd = 0.8, n.emplacementCD = 1, n.hit = -100, i.nav.mark(n), i.version++, o === 0 && i.event("alarm", n, e.name + " lost to " + $t(t) + ".");
    } else n = i.structure(t, e.kind, e.x, e.z, 0, true), n.site = e.id;
    Object.assign(e, { owner: t.id, fort: n.id, claimant: -1, progress: 0, contested: false, guarded: true, rebuild: 0 });
    let s = (t.id === 0 ? "You" : $t(t)) + " claimed " + e.name + ".";
    gwRun("captured",i,e,t.id,from);t.id === 0 ? i.event("complete", n, s + " +" + lcTownIncome(i,e) + " " + e.resource + "/min, +" + lcTownBeds(i,e) + " population.") : i.log(s, "Flag", e.x, e.z);
  }
  function rg(i) {
    let e = false, t = new Uint16Array(i.teams.length);
    for (let n of i.sites) {
      if (n.rebuild) {
        if (n.rebuild > i.time) continue;
        gu(i, n);
      }
      let s = i.get(n.fort), r = !!s?.seats.length;
      n.guarded = r, t.fill(0);
      let o = -1, a = 0, f = -1, c = false, d = false, u = (l) => {
        !l || l.hp <= 0 || i.teams[l.team].out || (o < 0 && (o = l.team), i.hostile(o, l.team) && (c = true), s && i.friendly(s.team, l.team) && (n.guarded = true), s && i.hostile(s.team, l.team) && (d = true), t[l.team]++, a++);
      };
      if (i.nearby(n, Ur, (l) => {
        ms(l) && u(l);
      }), s?.invaders) for (let l of s.invaders) u(i.get(l));
      if (n.contested = s ? d : c, s && !d && i.ticks % 50 === 0 && i.credit(i.teams[n.owner], n.resource, xo(n)*(lcPerk(i.teams[n.owner],"vale",4)?2:1)/12), s && n.guarded) {
        d || (n.claimant = -1, n.progress = 0);
        continue;
      }
      if (!c) {
        if (n.claimant >= 0 && (o < 0 || i.hostile(n.claimant, o))) {
          if (n.progress = Math.max(0, n.progress - (o < 0 ? 1 / 32 : 1 / 14)), n.progress > 0) continue;
          n.claimant = -1;
        }
        if (a) {
          for (let l of i.teams) t[l.id] && (f < 0 || t[l.id] > t[f]) && (f = l.id);
          t[n.claimant] || (n.claimant = f), n.progress += Math.min(3, Math.sqrt(a)) / 36 * wrGrip(i, n, n.claimant), n.progress >= 1 - 1e-8 && (Wb(i, n), e = true);
        }
      }
    }
    return e;
  }
  var rc = 4, oc = 2.5;
  function jf(i, e, t) {
    let n = 0;
    for (let s of e) s.kind !== "trebuchet" || s.post || !i.command(s, "hold") || (s.battery = t ? 1 : -1, n++);
    return n;
  }
  function bo(i, e, t) {
    if (i.kind !== "trebuchet") return true;
    let n = i.setup || 0;
    if (n === (e ? 1 : 0)) return true;
    let r = n + (e ? t / rc : -t / oc);
    return i.setup = e ? Math.min(1, r) : Math.max(0, r), i.setting = e ? 1 : -1, i.action = "idle", false;
  }
  function Qf(i) {
    return i.setting ? (i.setting > 0 ? "Deploying " : "Packing ") + Math.round((i.setting > 0 ? i.setup : 1 - i.setup) * 100) + "%" : i.setup === 1 ? "Deployed" : i.battery === -1 ? "Packed \xB7 holding" : "Packed";
  }
  function og(i, e, t, n) {
    let s = { x: t.x + n.dx, z: t.z + n.dz }, r = Nt(e.kind);
    if (i.nav.fits(s.x, s.z, e.team, r) && i.nav.wide(t, s, e.team, r)) return s;
    let o = i.nav.region(e, e.team);
    return i.nav.open(s, e.team, 4, (a) => i.nav.fits(a.x, a.z, e.team, r) && i.nav.region(a, e.team) === o && $(a, t) > 1.1);
  }
  function ag(i, e) {
    let t = i.get(e.escort.id);
    if (!t?.guard || t.hp <= 0 || t.team !== e.team || t.tactic !== "breach") {
      e.escort = null;
      return;
    }
    let n = og(i, e, t, e.escort);
    !n || $(n, e.guard) < 0.09 || (e.destination = e.guard = n, e.onWatch = false, e.focus || (e.route = e.detour = null));
  }
  function lg(i, e, t, n, s) {
    let r = Mi(t), o = Math.atan2(n.x - r.x, n.z - r.z), a = Math.sin(o), f = Math.cos(o), c = (g, T) => (g.x - T.x) * f - (g.z - T.z) * a, d = (g, T) => ({ dx: f * g + a * T, dz: -a * g + f * T }), u = [], l = (s?.size || 0) / 2, h = (t.length - 1) * 0.86;
    for (let [g, T] of t.sort(c).entries()) {
      let v = i.stats(T).range, S = Math.min(h, (v + l) * 0.64), I = h ? (g * 1.72 - h) * S / h : 0, P = Math.max(Math.abs(I), Math.min(S, 1.72)), k = Math.sqrt((v + l - 0.42) ** 2 - P ** 2), L = d(I, -k), F = i.nav.region(T, T.team), D = i.nav.open({ x: n.x + L.dx, z: n.z + L.dz }, T.team, 6, (U) => {
        let H = Vt(U, s || n);
        return H < v - 0.2 && H > v * 0.55 && i.nav.fits(U.x, U.z, T.team, Nt(T.kind)) && i.nav.region(U, T.team) === F && u.every((q) => $(q.gun.guard, U) > 1.68);
      });
      !D || !i.command(T, "guard", D) || (T.tactic = "breach", T.depart = null, T.facing = o, T.target = s?.id || 0, !s && te[T.kind].splash && (T.barrage = { x: n.x, z: n.z }, T.order = "bombard"), u.push({ gun: T, x: c(D, n) }));
    }
    if (!u.length) return 0;
    let p = { line: [], horse: [], rear: [] };
    for (let g of e) {
      if (g.hp <= 0 || g.post || g.climb || g.kind === "villager" || t.includes(g)) continue;
      let T = Hi(g);
      p[T === "horse" ? "horse" : T === "foot" || T === "engines" ? "line" : "rear"].push(g);
    }
    let A = u.length, m = Math.max(1.4, ...u.map((g) => Math.abs(g.x))), x = Math.max(Math.ceil(2 * m) + 3, Math.ceil(Math.sqrt(2 * (p.line.length + p.rear.length)))), b = Math.ceil(p.rear.length / x), w = Math.max(4, Math.ceil(Math.sqrt(p.horse.length / 2))), y = Math.max(m + 2.15, (Math.min(x, Math.max(p.rear.length, p.line.length)) - 1) * 0.525 + 1.4);
    for (let [g, T] of Object.entries(p)) for (let [v, S] of T.sort(c).entries()) {
      let I = Math.floor(v / x), P = Math.min(x, T.length - I * x), k = (v % x - (P - 1) / 2) * 1.05, L = g === "line" ? I < 3 ? 2.1 + I : -1.55 - b - (I - 3) : -1.55 - I;
      if (g === "horse") {
        let H = v < T.length / 2, q = H ? v : T.length - 1 - v;
        k = (H ? -1 : 1) * (y + Math.floor(q / w) * 1.18), L = 1.7 - q % w * 1.18;
      }
      let F = u.reduce((H, q) => Math.abs(q.x - k) < Math.abs(H.x - k) ? q : H), D = { id: F.gun.id, ...d(k - F.x, L) }, U = og(i, S, F.gun, D);
      !U || !i.command(S, "guard", U) || (S.escort = D, S.tactic = "escort", S.facing = o, A++);
    }
    return A;
  }
  function _o(i, e, t) {
    return t?.site ? t.invaders?.some((n) => i.friendly(i.get(n)?.team, e.team)) ? true : !t.seats.length && i.friendly(i.get(t.site).claimant, e.team) : false;
  }
  var qb = { keep: 0, hall: 1, tower: 2 };
  function cg(i, e, t, n) {
    let s = te[e.kind];
    if (s?.role !== "Siege" || s.cover || t < 2) return;
    let r = e.kind === "trebuchet", o, a = 1 / 0;
    return i.nearby(e, t + 0.23, (f) => {
      if (f.type !== "building" || !i.hostile(e.team, f.team) || f.hp <= 0 || (Fr(i,e)||stKnownOwned(i,e)) && !i.seen(f)) return;
      let c = Vt(e, f);
      if (c > t + 0.231 || e.regroup && f.kind !== "keep" || e.depart && e.destination && Vt(e.depart, f) <= t + 0.231 && Vt(e.destination, f) > Vt(e.depart, f)) return;
      let d = qb[f.kind];
      if (d == null) {
        if (!r || n || e.regroup || ["farm", "gate", "wall", "palisade"].includes(f.kind)) return;
        d = ["barracks", "stable", "workshop", "range"].includes(f.kind) ? 3 : 4;
      }
      if (_o(i, e, f)) return;
      if (f.site && f.kind === "tower" && n) {
        let l = false;
        if (i.nearby(f, Ur, (h) => {
          ms(h) && (h.team === e.team || !e.manual && i.friendly(e.team, h.team)) && (l = true);
        }), !l) return;
      }
      f.done || (d += 2);
      let u = d * 50 + c + (f.id === e.focus ? -1 : 0);
      u < a && (a = u, o = f);
    }, true), o;
  }
  var Zb = Math.PI * 2, Dn = (i, e, t) => t + (e.type === "unit" ? Math.max(0.31, ht[e.kind]) : 0.23) + (t < 2 ? Math.max(0, ht[i.kind] - 0.39) : 0);
  function Yb(i, e, t, n) {
    let s = [], r = (e.size || 0) * 0.5, o = Math.max(Nt(n.kind) + 0.04, t - 0.105), a = Math.max(12, Math.ceil((r * 8 + Zb * o) * 2.6)), f = 2 * r + Math.PI * 0.5 * o;
    for (let c = 0; c < a; c++) {
      let d = c * 4 / a, u = Math.floor(d), l = (d - u) * f, h = (l - 2 * r) / o, p = l < 2 * r ? l - r : r + o * Math.sin(h), A = r + (l < 2 * r ? o : o * Math.cos(h)), m = e.x + [p, A, -p, -A][u], x = e.z + [A, -p, -A, p][u];
      i.nav.fits(m, x, n.team, Nt(n.kind)) && s.push({ x: m, z: x });
    }
    return s;
  }
  function Kf(i, e, t) {
    if (e.length < 2) return;
    let n = Mi(e), s = [], r = /* @__PURE__ */ new Map(), o = e.filter((a) => a.order === "attack" && a.target === t.id && !a.post && a.hp > 0);
    o.sort((a, f) => $(a, t) - $(f, t) || a.id - f.id);
    for (let a of o) {
      let f = i.stats(a);
      if (!f.damage) continue;
      let c = Dn(a, t, f.range);
      if (t.type === "unit" && f.range > 2 && Vt(a, t) <= c + 0.4) continue;
      let d = ht[a.kind], u = c + "-" + d;
      r.has(u) || r.set(u, Yb(i, t, c, a));
      let l = r.get(u), h = null, p = 1 / 0;
      for (let A of l) {
        let m = $(a, A) + $(n, A) * 0.13;
        if (m >= p) continue;
        let x = true;
        for (let b of s) if ($(A, b) < (d + b.radius + 0.27) ** 2) {
          x = false;
          break;
        }
        x && (h = A, p = m);
      }
      h && (s.push({ ...h, radius: d }), a.approach = { x: h.x, z: h.z, tx: t.x, tz: t.z });
    }
  }
  function fg(i, e, t, n) {
    let s = e.approach;
    if (!(!s || t.id !== e.target)) {
      if ((t.x - s.tx) ** 2 + (t.z - s.tz) ** 2 > 1.4 || e.stuck || e.delay > 6 || Vt(s, t) > n || !i.nav.fits(s.x, s.z, e.team, Nt(e.kind))) {
        e.approach = null;
        return;
      }
      if (!i.guides.has(e.id) || Vt(e, t) < n + 6) return s;
    }
  }
  function dg(i, e, t) {
    if (t.shape !== "turtle" || !t.steady || t.post || Hi(t) === "foot" || Hi(t) === "horse") return false;
    let n = e.x - t.x, s = e.z - t.z, r = Math.max(0.01, Math.hypot(n, s)), o = false;
    return i.nearby(t, 5.5, (a) => {
      if (o || a.team !== t.team || a.shape !== "turtle" || a.steady < 6 || a.post || Hi(a) !== "foot") return;
      let f = a.x - t.x, c = a.z - t.z, d = (n * f + s * c) / r;
      d > 0.1 && d < r && Math.abs(n * c - s * f) / r < 0.72 && n * Math.sin(a.front) + s * Math.cos(a.front) > 0 && (o = true);
    }), o;
  }
  function Jf(i) {
    return i.role === "Siege" ? 2 : i.mounted ? 0 : i.range > 2 && i.damage ? 1 : 3;
  }
  function hg(i, e, t, n) {
    let s = Math.sqrt($(t, n));
    if (s < 2) return;
    let r = (n.x - t.x) / s, o = (n.z - t.z) / s, a, f = 1 / 0;
    return i.nearby(t, Math.min(s + 4, 19), (c) => {
      if (!i.hostile(e.id, c.team) || !i.seen(c) || c.kind === "villager") return;
      let d = c.x - t.x, u = c.z - t.z, l = d * r + u * o, h = Math.abs(d * o - u * r);
      l < 0.4 || l > s + 2 || h > 7 || l + h >= f || (a = c, f = l + h);
    }), a;
  }
  function _f(i, e, t) {
    if (!t || !e.length) return;
    let n = new Set(e.map((s) => s.band));
    for (let s of i.bands) s.tactic === "flank" && n.has(s.id) && (s.screen = t.id);
  }
  function ug(i) {
    for (let e of i.bands) {
      if (e.queue.length < 2 || !e.scouting && !(e.screen && e.mission)) continue;
      let t = e.slots.map((f) => i.get(f.id)).filter((f) => f?.band === e.id && f.hp > 0);
      if (!t.length) continue;
      let n = Mi(t), s = e.queue.at(-1).point, r = e.screen && i.bands.find((f) => f.id === e.screen && f.team === e.team);
      if (!e.scouting) {
        let f = i.get(e.mission);
        f && r?.slots.some((c) => {
          let d = i.get(c.id);
          return d?.band === r.id && d.action === "attack" && ["foot", "bows"].includes(Hi(d)) && $(d, n) < 12 ** 2 && $(d, e.point) > 14 ** 2;
        }) && i.formation(t, f, "march", e.manual, { shape: "wedge", mission: e.mission, tactic: "flank" });
        continue;
      }
      let o = hg(i, i.teams[e.team], n, s);
      if (!o) continue;
      if (e.queue.at(-1).target && $(o, s) < 7 ** 2) {
        e.scouting = 0;
        continue;
      }
      let a = $f(i, t, n, s, true, o, 0, e.scouting);
      _f(i, a, r), e.scouting = 0;
    }
  }
  function Xb(i, e, t, n, s) {
    let r = Math.sqrt($(n, s)), o = r < 0.35 ? t[0].angle : Math.atan2(s.x - n.x, s.z - n.z), a = Math.sin(o), f = Math.cos(o), c = (p, A) => ({ x: Ie(s.x + a * p + f * A, 1, (roadW-1)), z: Ie(s.z + f * p - a * A, 1, i.height - 1) }), d = [{ sign: -1, width: 4.4, risk: 0 }, { sign: 1, width: 4.4, risk: 0 }], u = [], l = i.sidePlans[e.alliance];
    i.nearby(s, 11, (p) => {
      if (!i.hostile(e.id, p.team) || (e.alliance ? !((l.contacts?.[p.id]?.at ?? -12) > i.time - 5 || t.some((w) => $(w, p) < 9 ** 2)) : !i.seen(p))) return;
      let A = te[p.kind], m = (p.x - s.x) * f - (p.z - s.z) * a, x = (p.x - s.x) * a + (p.z - s.z) * f, b = d[m >= 0 ? 1 : 0];
      x < 2 && (b.width = Math.min(11, Math.max(b.width, Math.abs(m) + 3.1))), b.risk += A.counter === "Cavalry" ? 6 : A.range > 2 ? -1 : 0.5, (A.mounted || A.role === "Siege" || A.range > 2 || A.heal) && u.push(p);
    });
    let h = i.nav.region(t[0], e.id);
    for (let p of d) {
      let A = p.sign * (p.width + Math.min(1.7, t.length * 0.15)), m = (x) => i.nav.open(x, e.id, 4, (b) => i.nav.region(b, e.id) === h && i.nav.fits(b.x, b.z, e.id, 0.44));
      if (p.near = m(c(-Math.min(7, Math.max(2.5, r * 0.46)), A)), p.far = m(c(Math.min(4, Math.max(2.3, r * 0.21)), A * 0.92)), !(!p.near || !p.far)) {
        p.risk += 0.13 * Math.sqrt($(Mi(t), p.near)), i.nav.wide(p.near, p.far, e.id, 0.44) || (p.risk += 16);
        for (let x of Object.values(l.forts || {})) $(p.far, x) < x.radius ** 2 && (p.risk += 8);
        p.prey = u.slice().sort((x, b) => Jf(te[x.kind]) - Jf(te[b.kind]) || $(p.far, x) - $(p.far, b))[0];
      }
    }
    return d.filter((p) => p.near && p.far).sort((p, A) => p.risk - A.risk);
  }
  function $f(i, e, t, n, s = true, r = null, o = 0, a = 0) {
    if (!e.length) return [];
    let f = i.teams[e[0].team], c = s && !o, d = r || c && hg(i, f, t, n), u = Xb(i, f, e, t, d || n);
    if (!u.length) return [];
    a && u[1]?.sign === a && u[1].risk <= u[0].risk + 13 && u.reverse(), (a || e.length < 6 || u[1]?.risk > u[0].risk + 13) && (u.length = 1);
    let l = [...e], h = [];
    for (let p of u) {
      let A = u.length > 1 && !h.length ? Math.ceil(e.length / 2) : l.length, m = l.sort((v, S) => $(v, p.near) - $(S, p.near)).splice(0, A);
      if (!m.length) continue;
      let x = p.prey || d, b = c ? n : x || n, w = x && !c ? "attack" : "march", y = { point: { x: b.x, z: b.z }, target: x?.id, order: w, shape: "wedge" }, g = { point: p.far, order: "move", shape: "wedge" }, T = i.formation(m, p.near, "move", s, { shape: m.length > 3 ? "block" : "wedge", queue: [g, y], tactic: "flank", mission: o, angle: Math.atan2(p.far.x - p.near.x, p.far.z - p.near.z) });
      if (T) {
        c && !a && (!d || $(t, d) > 19 ** 2) && (T.scouting = p.sign);
        for (let v of T.slots) h.push(i.get(v.id));
      }
    }
    return h;
  }
  var As = { flank: { name: "Flank", icon: "Route", hint: "Riders advance with your line, then swing wide and hunt cavalry, ranged troops and engines in that order. X repeats Flank. Click again to clear." }, focus: { name: "Focus fire", icon: "Crosshair", hint: "Mark a target for archers, mounted shooters and tower crews. Other troops keep their orders." }, breach: { name: "Siege", icon: "Castle", hint: "Line up at firing range. Other selected troops escort and countercharge. Click ground for area fire. X repeats Siege. G stops the barrage." } };
  function Ya(i, e) {
    let t = te[i.kind];
    return e === "focus" ? Hi(i) === "bows" || t.mounted && t.range > 2 || !!i.post && Jt(i.kind) : e === "breach" ? t.role === "Siege" : e === "flank" && Hi(i) === "horse" && !i.post;
  }
  function ac(i) {
    let e = i[0]?.attackPlan;
    return e && i.every((t) => t.attackPlan === e) && i.some((t) => Ya(t, e)) ? e : "";
  }
  function pg(i, e, t, n, s) {
    let r = jb(i, e, t, n, s);
    if (r && (t === "flank" || t === "breach")) for (let o of e) !o.post && o.manual && o.hp > 0 && (o.tactic === t || o.tactic === (t === "flank" ? "screen" : "escort")) && (o.attackPlan = t);
    return r;
  }
  function jb(i, e, t, n, s) {
    let r = e.filter((c) => c.hp > 0 && Ya(c, t));
    if (!r.length) return 0;
    if (t === "flank") {
      let c = e.filter((A) => !A.post && A.hp > 0 && A.kind !== "villager"), d = s || n, u = $f(i, r, Mi(c), d, true, s);
      if (!u.length) return 0;
      let l = c.filter((A) => !u.includes(A));
      if (!l.length) return u.length;
      let h = l.length > 2 ? "block" : "line", p = i.formation(l, d, "march", true, { shape: h, tactic: "screen" });
      return _f(i, u, p), u.length + (p?.slots.length || 0);
    }
    if (t === "focus") return s ? i.attackGroup(r, s, "line", true, t) : 0;
    if (t !== "breach") return 0;
    let o = r.filter((c) => !c.post && te[c.kind].range > 2 && !te[c.kind].cover), a = r.filter((c) => c.post || !o.length), f = o.length ? lg(i, e, o, s || n, s) : 0;
    if (s) return f + (a.length ? i.attackGroup(a, s, "line", true, t) : 0);
    if (!gi(n.x, n.z, i.height)) return f;
    for (let c of a) !c.post || !te[c.kind].splash || $(c, n) > i.stats(c).range ** 2 || (i.idle(c), c.order = "bombard", c.manual = true, c.tactic = "breach", c.barrage = { x: n.x, z: n.z }, f++);
    return f;
  }
  function ja(i) {
    let e = te[i];
    return e.role === "Siege" ? e.interval >= 2.5 ? 0.6 : 0.4 : e.interval < 1 ? 0.2 : e.range > 2 ? e.pierce || e.volley ? 0.5 : e.interval < 1.4 ? 0.3 : 0.4 : e.interval > 1.4 ? 0.4 : 0.3;
  }
  var zi = 0.45, Qb = { swordsman: 2, manatarms: 3, spearman: 0, pikeman: 0, halberdier: 1, billman: 1, guard: 6, champion: 3, legionary: 6, huscarl: 4, samurai: 2, rodelero: 3, sergeant: 3, gendarme: 4, mauler: 1, vanguard: 2, zweihander: 2, skirmisher: 3, pavise: 5, knight: 5, cataphract: 6, paladin: 7, hussar: 3, elephant: 3, towerElephant: 4, camel: 1, sunlance: 4, ram: 9, siegeTower: 7, trebuchet: 3 }, Ag = (i) => Qb[i.key] ?? i.armor, lc = (i) => i.counter === "Cavalry" && !i.mounted, gg = (i) => i.role === "Infantry" || i.role === "Shock", yo = (i) => i.armor >= 3 && i.role !== "Siege", mg = (i) => i.role === "Ranged" || i.mounted && i.range > 2, xg = /* @__PURE__ */ new Set(["slinger", "archer", "yeoman", "yumi", "longbow", "repeater", "horsebow", "windbow", "falconer", "outrider"]), bg = /* @__PURE__ */ new Set(["militia", "swordsman", "manatarms", "guard", "huscarl", "champion", "rodelero"]), Jb = /* @__PURE__ */ new Set(["mauler", "ironmonk"]), yg = /* @__PURE__ */ new Set(["knight", "lancer", "hussar", "scout", "cataphract", "gendarme"]);
  function Or(i, e) {
    return !i || !e || !i.damage ? 1 : i.key === "samurai" && !e.mounted && e.faction && e.faction !== "japan" ? 1.5 : e.role === "Siege" && i.range < 2 ? i.counter === "Siege" ? i.factor : 1.38 : i.counter === "Cavalry" && e.mounted || i.counter === "Ranged" && mg(e) ? i.factor : i.counter === e.role ? (i.key === "lancer" || i.key === "gendarme") && lc(e) || i.key === "archer" && yo(e) ? 1 : i.factor : lc(e) && !(e.key === "samurai") && bg.has(i.key) ? 1.42 : xg.has(i.key) && gg(e) && !yo(e) || yg.has(i.key) && mg(e) ? 1.45 : i.pierce && yo(e) ? Jb.has(i.key) ? 1.38 : 1.32 : 1;
  }
  function Kb(i) {
    return i.damage ? i.role === "Siege" ? "Siege" : i.pierce ? i.range > 2 ? "Piercing shot" : "Crushing" : i.range > 2 ? "Missile" : lc(i) ? "Polearm" : "Melee" : "Healing";
  }
  function _b(i) {
    return i.damage ? i.role === "Siege" ? i.cover ? "Mobile cover" : i.siege >= 2 ? "Fortifications" : i.splash ? "Tight ranks" : "Heavy armour" : i.key === "samurai" ? "Cavalry and rival signature units" : i.counter ? i.key === "archer" ? "Light foot" : i.counter === "Ranged" ? "Ranged troops" : i.counter : i.pierce ? "Heavy armour" : xg.has(i.key) ? "Light foot" : bg.has(i.key) ? "Polearms" : yg.has(i.key) ? "Ranged troops" : i.siege ? "Buildings" : i.splash ? "Tight ranks" : "" : "";
  }
  function xu(i) {
    if (i.heal) return "Healing \xB7 Restores allied health";
    if (i.cover) return "Mobile cover \xB7 Reduces incoming missile damage";
    if (i.aura) return "Command \xB7 Inspires nearby allies";
    let e = _b(i);
    return Kb(i) + (e ? " \xB7 Strong against " + e.toLowerCase() : i.shield ? " \xB7 Resists missiles" : "");
  }
  function Qa(i) {
    return i.role === "Siege" ? "Hussars and other melee troops" : i.mounted ? "Braced spears and pikes" : i.role === "Ranged" ? "Skirmishers and riders" : yo(i) ? "Crossbows and maulers" : lc(i) ? "Swordsmen and archers" : i.role === "Shock" ? "Champions and javelineers" : gg(i) ? "Archers" : "";
  }
  function bu(i, e) {
    let t = i.steady && i.front != null ? i.front : i.angle, n = e.x - i.x, s = e.z - i.z;
    return n * Math.sin(t) + s * Math.cos(t) >= 0.259 * Math.sqrt(n * n + s * s);
  }
  function cc(i, e) {
    let t = te[i.kind];
    return !!t?.shield && (t.role === "Siege" || bu(i, e));
  }
  function $b(i, e, t = false) {
    return i?.role === "Siege" ? t ? 0 : 0.5 : i?.pierce ? e ? 0.25 : 0 : 1;
  }
  function ey(i, e, t, n, team) {
    return i && t?.mounted && canBrace(i.key,team) && e.steady >= 8 && !e.post && bu(e, n) ? 1.22 : 1;
  }
  function ty(i, e, t, n = false) {
    if (!e) return t.damage * (i?.siege || (t.range > 2 ? 0.55 : 1));
    if (n) return t.damage;
    if (!i) return t.damage * (t.splash ? e.role === "Siege" ? 1.2 : 1.1 : 1);
    if (i.role === "Siege" && t.range > 2) {
      let s = i.key === "trebuchet" ? 1.22 : 0.94;
      return t.damage * Or(i, e) * (s + (e.role === "Siege" ? 0.16 : 0));
    }
    return t.damage * Or(i, e) * (i.role === "Siege" ? 0.8 : 1);
  }
  function Xa(i, e, t = 0) {
    return Math.max(1, (i - e) * (1 - t));
  }
  function iy(i, e, t, n = false) {
    return (t ? e.missile : e.armor) * $b(i, t, n);
  }
  function ny(i) {
    return i?.role === "Siege" ? 0 : i?.pierce ? 0.25 : 0.5;
  }
  // Flat damage is applied once after counter and impact multipliers.
  const jpCavalry = { scout:2, rider:3, lancer:4 };
  const jpFoot = def => !def.mounted && (gg(def) || def.role === "Ranged");
  function jpTraining(team,def) {
    if (team.faction !== "japan") return "";
    if (jpFoot(def)) return " +20% attack against buildings before armour.";
    return jpCavalry[def.key] ? " +" + jpCavalry[def.key] + " damage against ranged troops, including mounted archers." : "";
  }
  function ed(i, e, t, n = i.stats(e), s = false) {
    let r = te[e.kind], o = te[t.kind], a = n.range > 2, f = po(i, e), c = ey(r, e, o, t, i.teams[e.team]), d = f ? 1 : Or(r, o), u = ty(r, o, n, f) * c, l = false, h = false, p = false, B = false;
    e.type === "unit" && (i.nearby(e, 7, (v) => {
      te[v.kind].aura && i.friendly(v.team, e.team) && (v.kind === "marshal" || $(v, e) <= 25) && (l = true), v.vrk >= 3 && v !== e && v.team === e.team && $(v, e) <= 16 && (B = true);
    }), l && (u *= 1.18), B && (u *= 1.1)), o && n.range > 2 && (!sbCarrier(t)||r?.role!=="Siege"&&!n.sbHeavy) && (i.nearby(t, 4.5, (v) => {
      te[v.kind].cover && i.friendly(v.team, t.team) && (h = true);
    }), !h && r?.role !== "Siege" && (h = dg(i, e, t)), h && (u *= 0.75)), o && n.range < 2 && i.teams[t.team].age >= 3 && i.teams[t.team].faction === "fjord" && (o.role === "Infantry" || o.role === "Shock") && (i.nearby(t, 1.42, (v) => {
      let S = te[v.kind].role;
      v.team === t.team && (S === "Infantry" || S === "Shock") && (p = true);
    }), p && (u *= 0.85));
    let A = o && r && !a ? QA(i, e, t, s) : 1;
    u *= A;
    if (r && e.type === "unit" && i.teams[e.team].faction === "japan") {
      if (t.type === "building" && jpFoot(r)) u *= 1.2;
      else if (o && jpCavalry[e.kind] && mg(o)) u += jpCavalry[e.kind];
    }
    let m = i.stats(t);
    m.parry && r?.role === "Infantry" && !a && bu(t, e) && (u *= 1 - m.parry / 100);
    let x = iy(f ? null : r, m, a, !o), b = a && o?.shield ? ny(f ? null : r) : 0, w = b && cc(t, e) ? b : 0, y = u ? Xa(u, x) : 0, g = w && u ? Xa(u, x, w) : y;
    const damp=sbDamage(t,r,a,n);
    return { damage: !o && r && r.role !== "Siege" ? g * (1 - m.protection / 100) : g*damp, mult: d * c, counter: d, armor: x, block: w, raw: u, shot: a, stone: f, shield: b, unblocked: y*damp, stance: c, impact: A, inspired: l, cover: h, wall: p };
  }
  var td = { villager: ["tool", 0, "", "straw"], militia: ["club", 0, "buckler", "cap"], spearman: ["spear", 0, "round"], swordsman: ["sword", 1, "kite"], pikeman: ["pike", 1], guard: ["sword", 2, "tower"], halberdier: ["halberd", 2], champion: ["greatsword", 3, "kite"], axeman: ["axe", 0, "round"], raider: ["axe", 1, "axe", "fur"], mauler: ["maul", 2], vanguard: ["glaive", 3, "round"], slinger: ["sling", 0, "buckler", "cap"], archer: ["bow", 0, "", "hood"], crossbow: ["crossbow", 1], longbow: ["longbow", 1, "", "hood"], arbalest: ["arbalest", 2], skirmisher: ["javelin", 0, "round", "cap"], scout: ["saber", 0, "buckler", "cap"], rider: ["saber", 1, "round"], lancer: ["lance", 1, "kite"], knight: ["sword", 3, "kite"], cataphract: ["glaive", 3, "tower"], horsebow: ["bow", 1, "", "hood"], dragoon: ["dragoon", 2], monk: ["staff", 0, "", "cowl"], herald: ["banner", 1, "buckler", "cap"], sunlance: ["sunlance", 3, "kite"], yeoman: ["longbow", 1, "", "feather"], huscarl: ["greataxe", 3, "round"], berserker: ["greataxe", 0, "axe", "fur"], camel: ["lance", 1, "round"], windbow: ["longbow", 1, "", "turban"], ironmonk: ["maul", 3, "", "beads"], repeater: ["repeater", 2], yumi: ["yumi", 1], samurai: ["odachi", 3], sergeant: ["mace", 1, "heater"], gendarme: ["lance", 3, "heater"], rodelero: ["sword", 1, "rodela"], conquistador: ["dragoon", 2], manatarms: ["mace", 1, "heater"], zweihander: ["zweihander", 2, "", "slashed"], legionary: ["shortsword", 3, "scutum"], billman: ["bill", 2, "", "kettle"], pathfinder: ["knife", 0, "", "hood"], falconer: ["falcon", 0, "", "feather"], pavise: ["arbalest", 1, "", "kettle"], handgunner: ["handgun", 1, "", "slashed"], javelineer: ["dart", 1, "buckler", "turban"], hussar: ["saber", 2, "", "furcap"], outrider: ["recurve", 0, "", "feather"], elephant: ["goad", 1, "round", "turban"], towerElephant: ["longbow", 2], paladin: ["sacred", 3, "heater"], abbot: ["crozier", 0, "", "mitre"], marshal: ["baton", 3, "buckler"] };
  var vSh = { buckler: 1, round: 1, heater: 2, kite: 2, rodela: 2, tower: 3, scutum: 3 }, vKC = /* @__PURE__ */ new Map(), vKit = (k, v) => {
    let y = k + "/" + v;
    if (vKC.has(y)) return vKC.get(y);
    let [p, t = 0, a = ""] = td[k] ?? [], c = nT[k]?.[v - 1] || p, h = k === "spearman" && v % 2 === 1 ? "" : a === "kite" && v === 1 ? "round" : a === "round" && v === 2 ? "heater" : a === "buckler" && v === 3 ? "round" : a, g = !!h && !K4.has(c) && !_4.has(c) && c !== "falcon" && c !== "odachi", r = { armor: t, missile: Math.floor(t / 2) + (g ? vSh[h] || 0 : 0), bare: k === "spearman" && !g };
    return vKC.set(y, r), r;
  }, VR = ["Recruit", "Veteran", "Elite", "Champion"], vEl = (i) => !!te[i] && te[i].role !== "Worker" && te[i].damage > 0, vCost = (i) => Math.max(50, ai.reduce((e, t) => e + (te[i].cost[t] || 0), 0)), vNext = (i, e) => vCost(i) * [2, 5, 10][e];
  var Ja = /* @__PURE__ */ new WeakMap(), Mu = /* @__PURE__ */ new WeakSet(), id = /* @__PURE__ */ new WeakMap(), sy = /* @__PURE__ */ new Set(["wall", "gate", "keep"]), fc = (i, e) => sy.has(e.kind) || e.kind === "tower" && (e.site || i.teams[e.team]?.age >= 2) || ["hall", "abbey", "smith"].includes(e.kind) && i.teams[e.team]?.age >= 3;
  function vu(i, e) {
    let t = i.get(e.from)?.kind;
    return t === "organCart" ? "salvo" : t === "bombard" || e.volley ? "cannon" : e.flight === "bolt" ? "bolt" : t === "trebuchet" ? "sling" : t === "siegeTower" ? "crossbow" : "siege";
  }
  function vg(i, e, t, n) {
    if (!Ja.has(i) || e.hp <= 0 || !n || Mu.has(n)) return;
    let s = (r) => t >= e.max * r && e.hp < e.max * r;
    s(0.55) ? vo(i, "damage/kindle", e, n) : s(0.72) && vo(i, fc(i, e) ? "damage/stoneCrack" : "damage/woodCrack", e, n);
  }
  var yu = (i, e) => !!i.visible[Le(e.x, e.z)], Mg = /* @__PURE__ */ new Set(["hit", "blast", "miss", "melee", "bow", "siege", "charge", "brace", "flank", "fall", "collapse", "alarm"]);
  function wg(i, e) {
    Ja.set(i, e);
  }
  function vo(i, e, t, ...n) {
    let s = Ja.get(i);
    if (!s) return;
    let [r, o = r, tone] = e.split("/"), a = [t, ...n].map((f) => Le(f.x, f.z));
    a.every((f) => i.visible[f]) && s({ cue: r, voice: o, x: t.x, z: t.z, tiles: a, tone });
  }
  function Sg(i, e, t) {
    if (!Ja.has(i)) return;
    let n = i.get(e.from) || e;
    if (!yu(i, n) || !yu(i, e) || e.to && !yu(i, t)) {
      Mu.add(e);
      return;
    }
    let s = e.big ? "siege" : e.volley ? "gun" : e.stone || e.flight === "sling" || e.flight === "dart" ? "cast" : "bow";
    e.big && id.set(e, vu(i, e));
    let r = e.big ? "siege/" + id.get(e) : s === "bow" && ["crossbow", "arbalest", "repeater", "pavise"].includes(n.kind) ? "bow/crossbow" : s;
    vo(i, r, e, n, ...e.to ? [t] : []);
  }
  function wu(i, e, t, n, s, r) {
    if (Mu.has(e)) return;
    let o = r ? "block" : e.big ? s ? "crash" : "ground" : s ? "hit" : "miss", a = o;
    if (s && !r) {
      let f = id.get(e) || vu(i, e), c = f === "bolt" || f === "crossbow", d = f === "cannon" || f === "salvo";
      if (n.type === "building") {
        let u = fc(i, n);
        e.big ? c ? a = u ? "boltStone" : "boltWood" : d ? a = u ? "wallBlast" : "beamBlast" : a = u ? "wallHit" : "beamHit" : a = u ? "stoneHit" : "structure";
      } else if (e.big) a = c ? "boltHit" : d ? "powder" : "crash";
      else if (te[n.kind]?.role === "Siege") a = "structure";
      else {
        let u = td[n.kind]?.[1] || 0;
        a = u >= 2 ? "plate" : u === 1 ? "mail" : "hit";
      }
    } else !s && e.big && ["bolt", "crossbow"].includes(id.get(e) || vu(i, e)) && (a = "miss");
    const woodBolt = cvFreesoundOn && s && !r && !e.big && n.type === "building" && a === "structure" && ["crossbow","arbalest","repeater","pavise"].includes(i.get(e.from)?.kind);
    vo(i, o + "/" + a + (woodBolt ? "/boltWoodHit" : ""), t, e, ...s ? [n] : []);
  }
  function nd(i, e, t) {
    let n = t.type === "building" ? e.kind === "ram" ? fc(i, t) ? "ram/ramStone" : "ram/ram" : fc(i, t) ? "melee/stoneHit" : "melee/structure" : ["mauler", "elephant", "ram", "axeman", "berserker", "zweihander"].includes(e.kind) ? "melee/heavy" : ["spearman", "pikeman", "lancer", "sunlance", "billman"].includes(e.kind) ? "melee/pierce" : "melee";
    const armor = td[t.kind]?.[1] || 0;
    const tone = t.type === "building" ? "" : n.endsWith("/heavy") ? "heavy" : n.endsWith("/pierce") ? armor >= 2 ? "steel" : "pierce" : armor >= 2 ? "steel" : armor === 1 ? "mail" : "contact";
    vo(i, tone ? n + (n.includes("/") ? "/" : "/melee/") + tone : n, t, e);
  }
  function Tg(i, e, t, n, s) {
    if (Ja.has(i)) if (e === "alarm" && n === 0) Ja.get(i)({ cue: "alarm", tiles: [] });
    else if (e === "fall") {
      let r = te[t.kind];
      vo(i, r.role === "Siege" ? "wreck" : "fall", t);
    } else e === "collapse" ? vo(i, fc(i, t) ? "collapse/rubble" : "collapse", t) : s && ["brace", "flank"].includes(e) && vo(i, e, t, s);
  }
  function Cg(i, e, t, n, s, r) {
    let o = /* @__PURE__ */ new Map();
    for (let a of e) {
      if (!a.tiles.every((h) => i.visible[h])) continue;
      let f = a.cue === "alarm", c = f ? null : t(a);
      if (!f && !(c && c.x > 0 && c.x < n && c.y > 0 && c.y < s)) continue;
      let d = f ? 0 : (c.x / n - 0.5) * 1.9, u = (a.voice || a.cue) + (cvSfxNew && a.tone ? ":" + a.tone : "") + (f ? "" : Math.floor(c.x * 3 / n)), l = o.get(u);
      l || o.set(u, l = { cue: a.cue, voice: a.voice, point: a, tone: a.tone, key: u, pan: 0, n: 0 }), l.pan += d, l.n++;
    }
    e.length = 0, r.burst([...o.values()]);
  }
  var rd = (i) => i.kind === "keep" ? 3 : 2, _a = (i, e) => $(i.lip, e.lip) < 0.52 ** 2, Tu = (i) => !i.wait && i.rise < 1;
  function Cu(i, e) {
    if (e.ladders) return e.ladders;
    let t = [];
    for (let n of e.invaders || []) {
      let s = i.get(n)?.climb;
      if (s && !t.some((r) => _a(s, r))) {
        let { from: r, lip: o, edge: a } = s;
        if (t.push({ from: r, lip: o, edge: a }), t.length === rd(e)) break;
      }
    }
    return t;
  }
  function ry(i, e, t, n) {
    let s = e.x - t.x, r = e.z - t.z, o = Math.abs(s) > Math.abs(r), a = Math.sign(o ? s : r) || 1, f = t.size * 0.5, c = f - 0.52, d = Ie(o ? r : s, -c, c), u = (l, h) => o ? { x: t.x + a * l, z: t.z + h } : { x: t.x + h, z: t.z + a * l };
    for (let l of [0, -0.57, 0.57, -1.14, 1.14, -1.71, 1.71, -2.28, 2.28, -2.85, 2.85]) {
      let h = Ie(d + l, -c, c), p = { from: u(f + 0.68, h), lip: u(f + 0.1, h), edge: u(f - 0.45, h) };
      if (!n.some((A) => _a(p, A)) && i.nav.wide(e, p.from, e.team, 0.25)) return p;
    }
  }
  function kg(i, e, t) {
    let n = t.invaders ??= [];
    if (n.length >= Oa(t)) return false;
    let s = Cu(i, t), r = n.map((d) => i.get(d)?.climb).filter(Boolean), o = r.filter((d) => d.wait || Tu(d) || d.out), a = s.filter((d) => i.nav.wide(e, d.from, e.team, 0.25)).sort((d, u) => $(e, d.from) - $(e, u.from)), f = a.find((d) => !o.some((u) => _a(d, u)));
    !f && s.length < rd(t) && (f = ry(i, e, t, [...s, ...o]), f && s.push(f));
    let c = !f;
    return c && (f = a.find((d) => !r.some((u) => u.wait && _a(d, u)))), f ? (t.ladders = s, e.climb = { fort: t.id, ...f, rise: 0, out: false, wait: c }, n.push(e.id), e.band = 0, e.route = e.detour = e.swing = e.approach = null, e.focus = t.id, e.breach = 0, e.angle = Math.atan2(t.x - e.x, t.z - e.z), e.action = c ? "idle" : "walk", e.vx = e.vz = 0, n.length === 1 && i.event("alarm", t, (i.get(t.site)?.name || Me[t.kind].name) + " is being stormed!", t.team), true) : false;
  }
  function $o(i, e) {
    let t = e.climb, n = i.get(t.fort);
    n?.invaders && (n.invaders = n.invaders.filter((o) => o !== e.id), n.invaders.length || delete n.ladders);
    let s = t.rise === 0 ? e : t.from, r = e.hp > 0 && (su(i, e, s) || s);
    r && (e.x = e.px = r.x, e.z = e.pz = r.z, e.vx = e.vz = 0), e.climb = null, e.swing = null, e.focus = 0, e.route = null, e.action = "idle", i.nextSectors = -1;
  }
  function Eu(i, e) {
    for (let t of e.invaders || []) {
      let n = i.get(t);
      n?.climb && $o(i, n);
    }
  }
  function Ka(i, e, t) {
    let n = e.x - i.x, s = e.z - i.z, r = Math.hypot(n, s);
    if (r <= 0.01) return;
    let o = Math.min(1, t / r);
    i.action = "walk", i.angle = Math.atan2(n, s), i.x += n * o, i.z += s * o, i.walk += r * o, i.vx = i.x - i.px, i.vz = i.z - i.pz;
  }
  function oy(i, e, t) {
    let n, s = 1 / 0;
    for (let r of e.post ? t.invaders : t.seats) {
      let o = i.get(r);
      if (!o || o.hp <= 0 || o.gallery || e.post && (o.climb?.rise !== 1 || o.climb.out)) continue;
      let a = $(e, o);
      if (!e.post) {
        let f = Jt(o.kind);
        a += f ? 0 : Mn(o.kind) ? 120 : 60;
        let c = 0;
        for (let d of t.invaders) d !== e.id && i.get(d)?.climb?.duel === o.id && c++;
        a += c * 4 + (c >= 2 ? 100 : 0);
      }
      o.id === e.swing?.to && (a -= 50), a < s && (n = o, s = a);
    }
    return n;
  }
  function ay(i, e, t, n) {
    let s = n.size / 2 - 0.29, r, o = 1 / 0;
    for (let a = 0; a < 12; a++) {
      let f = a * Math.PI / 6, c = { x: t.x + Math.sin(f) * 0.68, z: t.z + Math.cos(f) * 0.68 };
      if (Math.abs(c.x - n.x) > s || Math.abs(c.z - n.z) > s) continue;
      let d = $(e, c);
      for (let u of n.invaders) {
        let l = i.get(u);
        l !== e && l?.climb?.rise === 1 && $(l, c) < 0.45 ** 2 && (d += 20);
      }
      d < o && (r = c, o = d);
    }
    return r || t;
  }
  function dc(i, e) {
    if (e < 0.82) return (i + 0.35) * e / 0.82;
    let t = (e - 0.82) / 0.18;
    return i + 0.35 * (1 - t) + Math.sin(t * Math.PI) * 0.14;
  }
  function Su(i, e, t) {
    let n = i.x - e.x, s = i.z - e.z, r = Math.hypot(n, s);
    if (r >= t) return;
    let o = r > 1e-3 ? Math.atan2(n, s) : i.id * 2.4;
    i.x += Math.sin(o) * (t - r), i.z += Math.cos(o) * (t - r);
  }
  function sd(i, e, t) {
    let n = t.size / 2 - 0.38, s = t.kind === "tower" ? 0 : 0.63;
    for (let r = 0; r < 3; r++) {
      t.upgrade && t.upgrade !== "arrows" && Su(e, { x: t.x - Math.sin(t.rot * Math.PI / 2) * s, z: t.z - Math.cos(t.rot * Math.PI / 2) * s }, 0.53);
      for (let o of t.seats) {
        let a = i.get(o);
        a && a !== e && Su(e, a, Mn(a.kind) ? 0.79 : 0.49);
      }
      for (let o of t.invaders) {
        let a = i.get(o);
        a !== e && a?.climb?.rise === 1 && !a.climb.out && Su(e, a, 0.5);
      }
      e.x = Ie(e.x, t.x - n, t.x + n), e.z = Ie(e.z, t.z - n, t.z + n);
    }
  }
  function Eg(i, e, t) {
    let n = Jt(e.kind);
    e.vx = e.vz = 0, e.angle = Math.atan2(t.x - e.x, t.z - e.z), e.action = "attack", e.swing && (!e.swing.deck || e.swing.to !== t.id) && (e.swing = null), !e.swing && e.cd <= 0 && (e.swing = { at: i.time, delay: n ? ja(e.kind) : 0.3, to: t.id, deck: true, mobile: false, spent: false });
    let s = e.swing;
    if (!s) return;
    let r = i.time - s.at;
    if (!s.spent && r + 1e-7 >= s.delay) {
      s.spent = true;
      let o = i.stats({ ...e, post: 0 });
      if (t.type === "building") {
        i.strike(e, t, o), e.cd = Math.max(0.1, e.cd - s.delay);
        return;
      }
      let a = e.kind === "samurai" ? Or(te[e.kind], te[t.kind]) : 1, f = n ? o.damage * a * (e.post ? 1.25 : 1) : 5;
      e.cd = Math.max(0.1, (n ? o.interval : 1.7) - s.delay), nd(i, e, t), i.hurt(t, Xa(f, i.stats(t).armor), e.team, e), i.event("hit", t, "", e.team);
    }
    r >= s.delay / zi && (e.swing = null);
  }
  function roofMeleeContact(i, defender, fort) {
    let nearest, best = 1.03 ** 2;
    for (const id of fort.invaders || []) {
      const attacker = i.get(id), climb = attacker?.climb;
      if (!climb || climb.fort !== fort.id || climb.rise !== 1 || climb.out || climb.wait ||
          attacker.hp <= 0 || !Jt(attacker.kind) || !i.hostile(defender.team, attacker.team)) continue;
      const distance = $(defender, attacker);
      if (distance <= 1.03 ** 2 && defender.swing?.deck && defender.swing.to === attacker.id) return attacker;
      if (distance <= best && (!nearest || distance < best || attacker.id < nearest.id)) {
        nearest = attacker;
        best = distance;
      }
    }
    return nearest;
  }
  function Rg(i, e, t) {
    let n = e.climb, s = i.get(n?.fort || e.post);
    // A breached roof stops the fort's own weapons, not every ranged seat.
    if (!n && Qo(s) && !e.gallery && (zs(e.kind) || Mn(e.kind))) {
      const contact = roofMeleeContact(i, e, s);
      if (!contact) {
        if (e.swing?.deck || i.get(e.swing?.to)?.climb?.fort === s.id) e.swing = null;
        if (i.get(e.focus)?.climb?.fort === s.id) e.focus = 0;
        return false;
      }
      if (Mn(e.kind)) e.swing = null;
      else Eg(i, e, contact);
      return true;
    }
    if (!n && !us(i, s)) {
      if (e.swing?.deck && (e.swing = null), s && Jt(e.kind)) {
        let a = Hf(i, s, e);
        if ($(e, a) > 1e-4) return Ka(e, a, t * 2.45), true;
        if (s.site) return true;
      }
      return false;
    }
    if (n) {
      if (n.prev = n.rise, !s || s.hp <= 0) return $o(i, e), true;
      if (i.hostile(e.team, s.team) || (n.out = true), n.wait && (n.out ? $o(i, e) : s.invaders.some((a) => {
        let f = i.get(a)?.climb;
        return f && !f.wait && (Tu(f) || f.out) && _a(n, f);
      }) || (n.wait = false), !e.climb || n.wait)) return true;
      if (!n.out && n.rise === 0 && $(e, n.from) > 25e-4) return Ka(e, n.from, t * 2), true;
      if (n.out && n.rise === 1) {
        if (e.swing = null, s.invaders.some((a) => {
          let f = i.get(a)?.climb;
          return f && Tu(f) && _a(n, f);
        })) return true;
        if ($(e, n.edge) > 25e-4) return Ka(e, n.edge, t * 2.6), true;
      }
      if (n.rise < 1 || n.out) {
        let { from: a, edge: f, lip: c } = n, d = n.out ? -1 : 1;
        n.rise = Ie(n.rise + d * t / (s.kind === "keep" ? 2.8 : 2.2), 0, 1);
        let u = Math.min(1, n.rise / 0.82), l = Math.max(0, (n.rise - 0.82) / 0.18);
        return e.x = a.x + (c.x - a.x) * u + (f.x - c.x) * l, e.z = a.z + (c.z - a.z) * u + (f.z - c.z) * l, e.angle = Math.atan2(f.x - a.x, f.z - a.z), e.action = "walk", e.vx = e.x - e.px, e.vz = e.z - e.pz, e.walk += t * 1.55, n.rise === 0 && $o(i, e), n.rise === 1 && (n.entry = true), true;
      }
      if (n.entry) {
        let { edge: a, lip: f } = n, c = $(e, a);
        Ka(e, { x: 2.25 * a.x - 1.25 * f.x, z: 2.25 * a.z - 1.25 * f.z }, t * 2.45), sd(i, e, s);
        let d = $(e, a);
        if ((d <= c + 1e-3 || d >= 0.55 ** 2) && delete n.entry, d > c + 1e-3) return true;
      }
    }
    let r = oy(i, e, s);
    if (n && (n.duel = r?.id || 0), n && !r && !s.seats.length && !s.site) return sd(i, e, s), Eg(i, e, s), true;
    if (!r) return e.swing?.deck && (e.swing = null), !!n;
    if (Mn(e.kind)) return e.swing = null, true;
    let o = $(e, r);
    return e.post && Jt(e.kind) && o > 1.45 ** 2 ? (e.swing = null, Ka(e, r, t * 2.45), sd(i, e, s), true) : (n && (o > 0.89 ** 2 || o < 0.39 ** 2) ? Ka(e, ay(i, e, r, s), t * 2.45) : n || o <= (Jt(e.kind) ? 1.45 : 1.03) ** 2 ? Eg(i, e, r) : e.swing && (e.swing = null), n && sd(i, e, s), true);
  }
  var ea = { minVillagers: 480, farmTarget: 64 };
  function hc(i, e, t) {
    Object.hasOwn(ea, e) && (typeof t != "number" || !Number.isFinite(t) ? delete i[e] : i[e] = Ie(Math.trunc(t), 0, ea[e]));
  }
  var Mo = (i, e) => e.order === "gather" && i.get(e.target)?.kind === "farm";
  function uc(i, e, t, n) {
    if (t.type !== "node" || t.kind !== "food" || t.amount <= 0 || !i.seen(t) || $(t, e.home) > 16 ** 2 || $(t, n) > 20 ** 2) return false;
    let s = false;
    return i.nearby(t, 17, (r) => {
      i.hostile(e.id, r.team) && i.seen(r) && i.stats(r).damage && $(r, t) <= Math.max(6, i.stats(r).range + 1) ** 2 && (s = true);
    }, true), !s;
  }
  function ku(i, e) {
    let t = i.get(e.hall);
    if (!t?.done) return "Rebuild the Town Hall";
    if (t.wait > i.time) return "Training paused \xB7 " + Math.ceil(t.wait - i.time) + "s";
    if (e.pop + e.reserved + 0.5 > e.cap && !t.queue.length) return e.cap >= e.limit ? "Free population" : "Build a cottage";
    if (t.queue.length) return e.pop + 0.5 > e.cap ? "Build a cottage" : "Town Hall busy";
    if (e.danger >= 4) return "Defend the town first";
    let n = Math.ceil(Os(e, i.workers[e.id].length) / 4) + (e.bank.food || 0), s = i.unitCost(e, "villager").food + n - e.res.food;
    return s > 0 ? "Gather " + s + " food beyond reserves" : "";
  }
  function Ru(i, e) {
    let t = i.towns[e.id], n = i.workers[e.id];
    if (t.some((u) => u.kind === "farm" && !u.done)) return "Finish the current farm";
    if (e.cap < e.limit && e.cap - e.pop - e.reserved <= 5) return "Housing first";
    if (i.time <= 35) return "Opening \xB7 gather food first";
    let s = n.filter((u) => !u.manual && !Mo(i, u) && ["idle", "gather"].includes(u.order));
    if (!s.length) return "Delegate a villager";
    let r = s.find((u) => $(u, e.home) <= 10 ** 2) || s[0], o = i.nav.region(r, e.id), a = 0;
    for (let u of i.byRes.food) if (uc(i, e, u, r) && o && i.nav.accessible(u, e.id, o) && (a += u.amount), a >= Math.max(60, n.length * 5)) return "Gather nearby berries first";
    if (e.danger >= 4) return "Defend the town first";
    let f = t.filter((u) => u.kind === "farm").length;
    if (e.age === 1 && f >= 2) return "Advance to Feudal for more";
    let c = lcCosts(i,e,"farm").each.wood + Me.house.cost.wood + (e.bank.wood || 0) - e.res.wood;
    if (c > 0) return "Gather " + c + " more wood";
    if (e.sleep.farm > i.time) return "Clear space near town";
    let d = Math.ceil(Math.max(e.nextFarm || 0, e.canBuildAt) - i.time);
    return d > 0 ? "Next build in " + d + "s" : "";
  }
  function Ig(i, e, t) {
    let n = i.towns[e.id], s = t === "farmTarget", r = s ? n.filter((c) => c.kind === "farm" && c.done).length : i.workers[e.id].length, o = s ? n.filter((c) => c.kind === "farm" && !c.done).length : n.reduce((c, d) => c + d.queue.filter((u) => u.kind === "villager").length, 0), a = r + o, f = e.orders.economy ? e[t] == null ? "Automatic" : s && !e[t] ? "Manual builds only" : a >= e[t] ? o ? "In progress" : s ? "Target met" : "Floor met" : (s ? Ru(i, e) : ku(i, e)) || "Ready" : "Enable Economy";
    return r + (o ? " + " + o + (s ? " building" : " queued") : "") + (e[t] == null ? "" : " / " + e[t]) + " \xB7 " + f;
  }
  function ly(i, e, t) {
    let n = { x: Math.floor(e.x) + 0.5, z: Math.floor(e.z) + 0.5 }, s = [n], r = /* @__PURE__ */ new Set([Le(n.x, n.z)]), o = n;
    for (let f of s) {
      $(f, t) < $(o, t) && (o = f);
      for (let [c, d] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
        let u = f.x + c, l = f.z + d, h = Le(u, l);
        r.has(h) || !gi(u, l, i.height) || !i.visible[h] || $({ x: u, z: l }, e) > 36 || (r.add(h), i.nav.pass(u, l, e.team) && s.push({ x: u, z: l, prev: f }));
      }
    }
    let a = [];
    for (; o.prev; ) a.unshift({ x: o.x, z: o.z }), o = o.prev;
    return a;
  }
  function Pg(i, e) {
    let t = e.survey, n = (r) => {
      i.event("error", t, "Lookout unavailable \xB7 " + r), e.survey = e.route = null;
    };
    if (!Number.isInteger(t.x) || !Number.isInteger(t.z) || t.x < 1 || t.z < 1 || t.x >= roadW || t.z >= i.height) return n("Choose open land");
    if (t.until == null && (t.until = i.time + 40 + Math.sqrt($(e, t)) * 2), i.time > t.until) return n("No clear approach");
    if (!i.unknownSite(t.x, t.z) && $(e, t) <= 6 ** 2) {
      let r = i.placeIssue(i.me, "lookout", t.x, t.z);
      if (r) return n(r);
      if (Vt(e, { ...t, size: 2 }) <= 0.84) {
        let o = e.list, a = i.build(i.me, "lookout", [t], [e]);
        if (a) return n(a);
        e.list = o;
        return;
      }
    }
    t.path?.length || (t.path = ly(i, e, t));
    let s = t.path[0];
    if (!s) return n("No clear approach");
    if (!i.nav.pass(s.x, s.z, e.team)) {
      t.path = null;
      return;
    }
    e.route = [s], e.goalX = s.x, e.goalZ = s.z, i.move(e, s, 0.13) && t.path.shift();
  }
  function Iu(i, e, t, n) {
    if (t.hp <= 0 || t.post || !i.hostile(e.team, t.team) || _o(i, e, t) || Vt(e, t) > Dn(e, t, n)) return false;
    let s = i.friendly(e.team, 0);
    if (s && !i.seen(t)) return false;
    let r = Math.floor(e.x), o = Math.floor(e.z), a = t.x - e.x, f = t.z - e.z, c = Math.sign(a), d = Math.sign(f), u = c ? (r + (c > 0 ? 1 : 0) - e.x) / a : 1 / 0, l = d ? (o + (d > 0 ? 1 : 0) - e.z) / f : 1 / 0;
    for (; Math.min(u, l) <= 1; ) {
      u < l ? (r += c, u += 1 / Math.abs(a)) : (o += d, l += 1 / Math.abs(f));
      let h = r + roadW * o, p = i.nav.occ[h];
      if (s && !i.visible[h]) return false;
      if (p === t || t.climb && p?.id === t.climb.fort) return true;
      if (i.grid[h] === 3 || e.battery !== 1 && p?.type === "building" && p.id !== e.post && p.kind !== "farm") return false;
    }
    return true;
  }
  function Bg(i, e, t) {
    let n = te[e.kind].role === "Siege", s, r = 1 / 0, o = 1 / 0;
    return i.nearby(e, t + 1, (a) => {
      if (!Iu(i, e, a, t)) return;
      let f = te[a.kind], c = e.battery === 1 ? { keep: 0, hall: 1, tower: 2 }[a.kind] ?? (f ? 4 : 3) : n ? f ? 1 : 0 : f?.mounted || f?.role === "Ranged" ? 0 : 1, d = Vt(e, a);
      (c < r || c === r && (d < o || d === o && a.id < s.id)) && (s = a, r = c, o = d);
    }, true, true), s;
  }
  var Bu = (i) => i.id > 0 && (i.faction === "rome" || i.faction === "vale"), Pu = /* @__PURE__ */ new WeakMap();
  function Lg(i) {
    if (Pu.has(i.home)) return Pu.get(i.home);
    let { x: e, z: t, sign: n } = i.home, s = [], r = (o, a, f, c = false) => {
      s.push({ x: e + o * n, z: t + a * n, rot: (f + (n < 0 ? 2 : 0)) % 4, door: c });
    };
    for (let o = 12.5; o >= -10.5; o--) r(o, -5.5, 0, o === 0.5);
    for (let o = -4.5; o < 5.5; o++) r(12.5, o, 1, o === -0.5);
    for (let o = -4.5; o < 8.5; o++) r(-10.5, o, 3, o === 0.5);
    for (let o = 12.5; o >= 4.5; o--) r(o, 5.5, 2, o === 10.5);
    for (let o = 6.5; o < 8.5; o++) r(4.5, o, 1);
    for (let o = 4.5; o >= -10.5; o--) r(o, 8.5, 2, o === 0.5);
    return Pu.set(i.home, s), s;
  }
  function Dg(i, e, t) {
    if (!Bu(i) || !i.orders.army) return false;
    let n = t / 2;
    return Lg(i).some((s) => Math.abs(s.x - e.x) < n && Math.abs(s.z - e.z) < n);
  }
  function cy(i, e, t) {
    let n = i.nav, s = n.open(e.home, e.id, 6);
    if (!s) return false;
    let r = n.region(s, e.id), o = [];
    for (let { x: f, z: c } of t) {
      if (n.region({ x: f, z: c }, e.id) !== r) return false;
      for (let d of [{ x: f - 1, z: c }, { x: f + 1, z: c }, { x: f, z: c - 1 }, { x: f, z: c + 1 }]) n.pass(d.x, d.z, e.id) && !t.some((u) => u.x === d.x && u.z === d.z) && o.push(d);
    }
    let a = t.map((f) => ({ ...f, team: e.id, size: 1, kind: "wall" }));
    try {
      for (let c of a) n.mark(c);
      let f = n.region(s, e.id);
      return !!f && o.every((c) => n.region(c, e.id) === f);
    } finally {
      for (let f of a) n.mark(f, true);
    }
  }
  function Fg(i, e) {
    if (e.danger || i.workers[e.id].length < 12 || i.workers[e.id].filter((x) => x.order === "build" || x.order === "repair").length >= 3) return;
    e.sleep.fortify = i.time + 5;
    let t = (x) => e.res[x] - (e.bank[x] || 0), n = t("wood"), s = t("stone"), r = n >= Me.gate.cost.wood + 45 && s >= Me.gate.cost.stone + 50, o = Math.floor((s - 85) / lcCosts(i,e,"wall").each.stone), a = Math.floor((n - 115) / Me.palisade.cost.wood);
    if (!r && o < 1 && a < 1) return;
    let f = new Set(i.units.filter((x) => !x.post && !x.climb).map((x) => Le(x.x, x.z))), c = i.nav.open(e.home, e.id, 6);
    if (!c) return;
    let d = i.nav.region(c, e.id), u = Lg(e).filter((x) => !f.has(Le(x.x, x.z)) && !i.placeIssue(e, "wall", x.x, x.z, 0, true) && i.nav.region(x, e.id) === d);
    if (!u.length) {
      e.sleep.fortify = i.time + 24;
      return;
    }
    let l = (x, b) => i.build(e, x, b, [], true) ? false : (e.sleep.fortify = i.time + 10, true);
    if (r) {
      for (let x of u) if (x.door && l("gate", [x])) return;
    }
    let h = o > 0 && (a < 1 || u.find((x) => !x.door)?.rot === 0 || s > 260), p = h ? "wall" : "palisade", A = Math.min(4, h ? o : a);
    if (A < 1) return;
    let m = [];
    for (let x of u) if (!x.door && (m.length && (x.rot !== m[0].rot || Math.hypot(x.x - m.at(-1).x, x.z - m.at(-1).z) > 1) || (m.push(x), m.length === A))) break;
    for (; m.length; ) {
      let x = cy(i, e, m);
      if (x && l(p, m)) return;
      !x && m.length === 1 && r && l("gate", m), m.pop();
    }
  }
  function Lu(i, e) {
    let t = i.nav.open({ x: e.home.x, z: e.home.z + e.home.sign * 3.55 }, e.id, 5);
    return t && i.nav.region(t, e.id);
  }
// Temporary local duty leaves each guard's order and assigned slot intact.
const fbSignals=new WeakMap(),fbDuty=new WeakMap(),fbReform=new WeakMap(),fbPending=new WeakMap(),fbReview=new WeakMap();
const fbStandardRange=20,fbStrategicRange=24,fbEnemyRange=29;
function fbFree(g,u){
 const q=g.me.squads?.[u.squad];
 return !u.team&&u.hp>0&&!u.manual&&!u.cvFlag&&!u.homeGuard&&!u.post&&!u.gallery&&!u.climb&&
  !u.rd&&u.sentry==null&&!u.mission&&!u.escort&&!u.regroup&&!u.breakthrough&&
  !huntOrders.has(u)&&!cgPosts.has(u)&&!u.rxRelief&&!(u.raidUntil>g.time)&&!(u.aidUntil>g.time)&&
  !(q?.site&&q.deadline>=g.time)&&!u.survey&&!/^(watch|patrol|survey|recon)/.test(u.squad||"")&&
  !(u.order==="attack"&&u.squad?.startsWith("relief"));
}
function fbGuard(g,u){
 return u.forward&&u.guard&&u.order==="guard"&&fbFree(g,u);
}
function fbClaimLive(g,site){
 if(!site||site.owner>=0||!g.visible[Le(site.x,site.z)]||site.rebuild>g.time)return false;
 const f=g.me.cvFlags?.claim;
 if(f?.site===site.id&&f.until>g.time&&(f.stage==="claiming"||f.stage==="contested")&&
   g.armies[0].some(u=>u.hp>0&&u.cvFlag==="claim"&&u.manual&&$(u,site)<=Ur**2))return true;
 if(site.claimant<0||!g.friendly(0,site.claimant)||site.progress<=0)return false;
 let lead=false;
 g.nearby(site,Ur,u=>{if(u.hp>0&&ms(u)&&g.friendly(0,u.team)&&!u.forward&&!fbDuty.has(u))lead=true});
 return lead;
}
function fbPriority(g,v){
 if(v.type==="building"){
  const town=g.get(v.site);
  return town?.type==="site"&&town.fort===v.id&&town.owner>=0&&g.friendly(0,town.owner)?3:
   ["tower","keep","citadel","lookout"].includes(v.kind)?2:1;
 }
 if(v.type==="unit"){
  const f=g.me.cvFlags?.claim,active=f&&g.get(f.site);
  if(active&&$(v,active)<=Ur**2&&fbClaimLive(g,active))return active;
  const town=g.sites.find(s=>s.claimant>=0&&g.friendly(0,s.claimant)&&$(v,s)<=Ur**2&&fbClaimLive(g,s));
  if(town)return town;
 }
 return 1;
}
function fbSignal(g,v,side,a){
 const p=g.me.fob;
 if(!p||!cgEnabled(g)||!v||v.hp<=0||!g.friendly(0,v.team)||!g.hostile(0,side)||
    v.team&&!g.seen(v)||$(v,p)>(fbStrategicRange+Ur)**2)return;
 const badge=fbPriority(g,v),claim=typeof badge==="number"?null:badge,priority=claim?3:badge,goal=claim||v;
 if($(goal,p)>(priority>1?fbStrategicRange:fbStandardRange)**2)return;
 const seen=a&&g.seen(a);
 const local=$(goal,p)<=12.5**2,foeRadius=local?17:priority>1?fbEnemyRange:25;
 if(seen&&(a.type!=="unit"||a.hp<=0||a.post||a.climb||!g.hostile(0,a.team)||$(a,p)>foeRadius**2))return;
 // Unseen strikes carry no attacker coordinates. Neutral relief only supports a real claim.
 let q=fbPending.get(g);
 if(!q||q.p!==p){q={p,entries:new Map()};fbPending.set(g,q)}
 const site=goal.id,old=q.entries.get(site);
 const s=old||{p,party:new Set(),until:0,x:goal.x,z:goal.z,site,priority,local,foeRadius,
  travel:local?19:priority>1?30:26,walk:local?26:priority>1?46:38,claim:!!claim,foe:0};
 s.x=goal.x;s.z=goal.z;s.until=g.time+(seen?4.5:9);
 if(seen)s.foe=a.id;
 q.entries.set(site,s);
 if(q.entries.size>12){
  const active=fbSignals.get(g);
  const drop=[...q.entries.values()].filter(x=>x!==active).sort((a,b)=>a.priority-b.priority||a.until-b.until||$(b,p)-$(a,p))[0];
  if(drop)q.entries.delete(drop.site);
 }
}
function fbFoe(g,s){
 const a=g.get(s.foe);
 return a&&g.seen(a)&&a.hp>0&&!a.post&&!a.climb&&g.hostile(0,a.team)&&
  $(s.p,a)<=s.foeRadius**2&&$(s,a)<=(s.local||s.claim?9:s.priority>1?15:11)**2?a:null;
}
function fbRelease(u){
 const s=fbDuty.get(u);
 if(!s)return;
 s.party.delete(u);fbDuty.delete(u);
 if(u.forward&&!u.manual&&u.guard&&u.order==="guard"){
  u.route=u.detour=null;u.stuck=u.again=0;u.atSlot=false;u.onWatch=false;u.destination=u.guard;
 }
}
function fbDisband(g,s){
 if(s?.party.size){
  fbReform.set(s.p,{until:g.time+6,guards:[...s.party]});
  g.stTrace?.("fob-return",s.site,[...s.party].map(u=>u.id));
  for(const u of s.party)fbRelease(u);
 }
 fbSignals.delete(g);
}
function fbClear(g){
 const s=fbSignals.get(g);
 if(s)for(const u of s.party)fbRelease(u);
 fbSignals.delete(g);fbPending.delete(g);fbReview.delete(g);
}
function fbRoute(g,u,goal,r,s){
 if(Vt(u,goal)<=r)return true;
 const region=g.nav.region(u,0);
 if(!region||goal.type==="unit"&&region!==g.nav.region(goal,0))return false;
 const path=g.nav.route(u,goal,r,0,false,null,Nt(u.kind));
 if(!path?.length)return false;
 let d=0,last=u;
 for(const q of path){
  d+=Math.sqrt($(last,q));
  if(q.block||d>s.walk||$(s.p,q)>s.travel**2)return false;
  last=q;
 }
 return true;
}
function fbValid(g,s){
 const site=g.get(s.site);
 if(s.p!==g.me.fob||s.until<=g.time)return false;
 if(s.claim)return fbClaimLive(g,site)||site?.owner>=0&&g.friendly(0,site.owner);
 return (!site||site.hp<=0)?!!fbFoe(g,s):g.friendly(0,site.team);
}
function fbPosition(g,s){
 const site=g.get(s.site),radius=s.claim?Ur+.15:Math.max(1.2,(site?.size||0)/2+1);
 return {x:s.x,z:s.z,radius};
}
function fbChoices(g,s,p){
 const foe=fbFoe(g,s),site=g.get(s.site),pos=fbPosition(g,s);
 const goal=foe||((site?.type==="building"&&!s.claim)?site:pos);
 const local=g.armies[0].filter(u=>fbGuard(g,u)&&te[u.kind].damage&&te[u.kind].role!=="Siege"&&
  u.hp>=u.max*.48&&(s.party.has(u)||$(u,p)<=10**2));
 const limit=Math.min(6,Math.floor(local.length*.4),local.length-3);
 if(s.party.size>=limit)return [];
 const eta=u=>Math.max(0,Vt(u,goal)-g.stats(u).range)/g.stats(u).speed,out=[];
 for(const u of local.sort((a,b)=>eta(a)-eta(b)||a.id-b.id)){
  if(s.party.has(u)||u.swing||u.focus||u.stuck)continue;
  const r=foe?Dn(u,foe,g.stats(u).range):s.claim?pos.radius:1.2;
  if(!fbRoute(g,u,goal,r,s))continue;
  out.push(u);if(out.length+s.party.size>=limit)break;
 }
 return out;
}
function fbPulse(g){
 const p=g.me.fob;
 if(!cgEnabled(g)||!p||g.me.rallyUntil>g.time){fbClear(g);return}
 // A witnessed wind-up is evidence. Merely seeing a foreign unit is not.
 g.nearby(p,fbEnemyRange,a=>{
  if(a.swing?.to&&!a.swing.spent&&g.hostile(0,a.team)&&g.seen(a))
   fbSignal(g,g.get(a.swing.to),a.team,a);
 });
 const queue=fbPending.get(g);
 let s=fbSignals.get(g);
 if(s&&!fbValid(g,s)){fbDisband(g,s);s=null}
 if(queue?.p!==p)return;
 for(const [id,k] of queue.entries)if(!fbValid(g,k))queue.entries.delete(id);
 if(!s&&!queue.entries.size)return;
 if(s)for(const u of s.party)if(!fbGuard(g,u)||u.stuck>=2||$(u,p)>s.travel**2)fbRelease(u);
 if((fbReview.get(g)||0)>g.time)return;
 fbReview.set(g,g.time+2);
 // Finish the current response unless a reachable higher-priority objective needs help.
 const contenders=[...queue.entries.values()].filter(x=>x!==s&&(!s||!s.party.size||x.priority>s.priority))
  .sort((a,b)=>b.priority-a.priority||$(a,p)-$(b,p)||a.site-b.site);
 let picks=[];
 for(const k of contenders){
  picks=fbChoices(g,k,p);
  if(!picks.length)continue;
  if(s)fbDisband(g,s);
  s=k;fbSignals.set(g,s);break;
 }
 if(!s)return;
 if(!picks.length)picks=fbChoices(g,s,p);
 for(const u of picks){
  u.route=u.detour=null;u.again=0;u.atSlot=false;u.band=0;u.forming=false;
  fbDuty.set(u,s);s.party.add(u);
  g.stTrace?.("fob-send",s.site,u.id,u.kind,s.foe);
 }
}
function fbRespond(g,u){
 const s=fbDuty.get(u);
 if(!s||s.p!==g.me.fob||!cgEnabled(g)||!fbGuard(g,u)||u.stuck>=2||$(u,s.p)>s.travel**2){
  fbRelease(u);return false;
 }
 const stats=g.stats(u);
 let a=fbFoe(g,s);
 if(!a||Vt(u,a)>Dn(u,a,stats.range)+.001){
  g.nearby(u,stats.range+1,v=>{
   if(g.hostile(0,v.team)&&g.seen(v)&&te[v.kind]?.damage&&v.kind!=="villager"&&
      Vt(u,v)<=Dn(u,v,stats.range)+.001&&(!a||$(u,v)<$(u,a)))a=v;
  });
 }
 if(!a){const pos=fbPosition(g,s);g.move(u,pos,pos.radius,false);return true}
 const reach=Dn(u,a,stats.range);
 if(Vt(u,a)>reach+.001)g.move(u,a,reach,false);
 else{
  u.angle=Math.atan2(a.x-u.x,a.z-u.z);u.action="attack";
  if(u.cd<1e-4)g.beginStrike(u,a);
 }
 return true;
}
function fbDual(g){
 const s=fbSignals.get(g);
 if(!s?.party.size)return null;
 const keep=new Set(s.party);
 for(const u of g.armies[0])if(!keep.has(u)&&fbGuard(g,u)&&$(u,s.p)<9**2&&te[u.kind].damage&&te[u.kind].role!=="Siege"){
  keep.add(u);if(keep.size>=s.party.size+3)break;
 }
 return keep;
}
function fbReturning(g,p){
 const x=fbReform.get(p);
 if(!x)return false;
 if(g.time<x.until&&x.guards.some(u=>fbGuard(g,u)&&$(u,u.guard)>2.5**2))return true;
 fbReform.delete(p);return false;
}
function fbWave(g,t,enemy,stage){
 if(stage!=="open")return t.forwardStatus;
 if(t.age<2)return "FOB · Campaign waves start in Feudal";
 const ready=g.armies[0].filter(u=>fbGuard(g,u)&&mxStage(g,t,u,12)&&!u.focus&&!u.swing&&
  !fbDuty.has(u)&&u.hp>=u.max*.55&&te[u.kind].damage&&!te[u.kind].cover);
 const screen=ready.filter(u=>te[u.kind].role!=="Siege"&&te[u.kind].role!=="Support");
 if(screen.length<7)return "FOB · "+screen.length+"/7 escorts ready";
 const hall=g.get(enemy.hall);
 if(!hall||!g.seen(hall)){
  // The native blind approach already leaves two behind.
  if(screen.length<11)return "FOB · Scout the objective or stage 11 escorts";
  return Sy(g,t,ready,enemy);
 }
 const hold=new Set(screen.slice(-Math.min(3,Math.floor(screen.length*.25))));
 const wave=ready.filter(u=>!hold.has(u));
 return Sy(g,t,wave,enemy);
}
// A surplus pair can extend sight when the Imperial column lacks a known target.
const fbScans=new WeakMap(),fbSight=new WeakMap();
function fbRemember(g,t,b){
 if(!t.fob||!b||!g.seen(b)||!g.hostile(0,b.team))return;
 fbSight.set(t.fob,{team:b.team,x:b.x,z:b.z,size:b.size,until:g.time+100});
}
function fbKnown(g,t,r,region){
 const p=fbSight.get(t.fob);
 if(p?.team!==r.id||g.time>=p.until||!g.explored[Le(p.x,p.z)])return;
 const b=g.towns[r.id].find(u=>g.seen(u)&&u.done&&u.hp>0&&(u.kind==="hall"||svTrains(u.kind))&&$(u,p)<1);
 if(g.visible[Le(p.x,p.z)]&&!b){fbSight.delete(t.fob);return}
 if(!g.nav.accessible(b||p,0,region))return;
 return {...r,hall:b?.id||0,home:{x:p.x,z:p.z}};
}
// Use only surplus guards when Imperial Campaign lacks a confirmed objective.
function fbScreen(g,t,pool){
 const hall=g.get(t.hall);
 if(!hall?.done||hall.hp<hall.max*.9)return "FOB · Waiting for Hall repairs";
 if(g.time-hall.hit<30||t.danger||
    Ng(g,t,hall,18)||g.towns[0].some(b=>g.time-b.hit<9&&$(b,hall)<24**2)||
    g.workers[0].some(v=>g.time-v.hit<8&&$(v,hall)<24**2))return "FOB · Protecting home";
 const home=g.armies[0].filter(u=>cgReserve(g,u)&&$(u,hall)<=18**2);
 const line=u=>te[u.kind].range<=2;
 if(home.length<10||home.filter(line).length<3||home.filter(u=>!line(u)).length<3)return "FOB · Keeping a home reserve";
 const count=Math.min(30,pool.length-14,Math.floor(pool.length*.6));
 const front=pool.filter(line),back=pool.filter(u=>!line(u));
 if(count<15||front.length<5||back.length<5)return "FOB · Gathering a mixed force";
 const n=Math.min(count-5,front.length,Math.max(Math.ceil(count*.55),count-back.length));
 const body=[...front.slice(0,n),...back.slice(0,count-n)];
 const engines=g.armies[0].filter(u=>fbGuard(g,u)&&mxStage(g,t,u,12)&&!u.focus&&!u.swing&&
    mxSiege(u)&&u.hp>=u.max*.75);
 return {body,engines};
}
function fbScout(g,t){
 const p=t.fob,r=g.targetFor(t),last=fbScans.get(p);
 if(!r||t.pushHall||t.danger>=4||fbSignals.get(g)?.party.size)return;
 if(last?.advance>g.time&&last.next>g.time)return "FOB · Regrouping";
 const pool=g.armies[0].filter(u=>fbGuard(g,u)&&mxStage(g,t,u,12)&&!u.focus&&!u.swing&&
  te[u.kind].damage&&!te[u.kind].cover&&te[u.kind].role!=="Siege"&&u.hp>=u.max*.75);
 if(pool.length<2*Vs(t).minimum+3)return;
 const pair=pool.sort((a,b)=>g.stats(b).speed-g.stats(a).speed||a.id-b.id).slice(0,2);
 const group=last?.advance>g.time?"FOB · Checking route":fbScreen(g,t,pool);
 const waiting=typeof group==="string";
 if(waiting&&last?.next>g.time)return group;
 const heading=Math.atan2(r.home.x-p.x,r.home.z-p.z),region=g.nav.region(p,0);
 const scan={next:last?.next||0,advance:last?.advance||0,recent:last?.recent||[]};
 fbScans.set(p,scan);
 let fallback,checks=0;
 route:for(let d=Math.ceil(Math.sqrt($(r.home,p)));d>=12;d-=4)for(const side of [0,6,-6,12,-12]){
  const v=ta(g,p,heading,d,side);
  if(!g.explored[Le(v.x,v.z)]||g.visible[Le(v.x,v.z)]||scan.recent.some(x=>$(v,x)<8**2))continue;
  const q=g.nav.open(v,0,2,x=>g.explored[Le(x.x,x.z)]&&g.nav.region(x,0)===region);
  if(!q||stWorkRisk(g,t,q)||!g.nav.route(pair[0],q,1,0,false,null,Nt(pair[0].kind))?.length)continue;
  fallback??=q;
  if(waiting||++checks>8)break route;
  if(stBlindLaneCooling(g,t,r.id,q)||stKnownPath(g,group.body[0],q)==null)continue;
  const train=group.engines.filter(u=>stKnownPath(g,u,q)!=null).slice(0,3);
  const sent=g.formation([...group.body,...train],q,"march",false,{shape:"block",tactic:"scoutedMarch"});
  const accepted=(sent?.slots||[]).map(z=>g.get(z.id)).filter(svMarch);
  const escorts=accepted.filter(u=>!mxSiege(u));
  if(escorts.length<12||escorts.filter(u=>te[u.kind].range<=2).length<4||escorts.filter(u=>te[u.kind].range>2).length<4){
   for(const u of accepted)g.idle(u);
   break route;
  }
  stWatchBlind(g,t,r.id,q,accepted);
  scan.next=scan.advance=g.time+55;scan.recent=[q,...scan.recent.slice(0,2)];
  g.stTrace?.("fob-advance",accepted.map(u=>u.id),q.x,q.z);
  return accepted.length+" troops · Advancing from FOB";
 }
 if(!waiting)scan.advance=g.time+12;
 if(scan.next>g.time)return "FOB · Checking route";
 scan.next=g.time+12;
 if(!fallback)return "FOB · No explored approach";
 const sent=g.formation(pair,fallback,"march",false,{tactic:"scoutedMarch"});
 if(!sent?.slots.length)return;
 scan.next=g.time+65;scan.recent=[fallback,...scan.recent.slice(0,2)];
 g.stTrace?.("fob-scout",sent.slots.map(u=>u.id),fallback.x,fallback.z);
 return "FOB · Scouting ahead";
}
function fbSendColumn(g,t,force,b,relief){
 if(!g.assault(t,force,false,b))return false;
 if(!t.fob)return true;
 const sent=force.filter(u=>svMarch(u)||u.mission),escorts=sent.filter(fbFighter);
 const policy=Vs(t),siege=sent.filter(u=>te[u.kind].role==="Siege").length;
 if(escorts.length>=Math.max(relief?15:policy.minimum,siege*2,sent.filter(mxSiege).length*3)&&escorts.filter(u=>te[u.kind].range<2).length>=policy.line)return true;
 for(const u of sent)g.idle(u);
 return false;
}
function fbFighter(u){
 const k=te[u.kind];
 return k.damage>0&&!k.cover&&k.role!=="Siege"&&k.role!=="Support";
}
function fbSameFront(g,t,active,b){
 if(t.pushHall)return t.pushHall===b.hall;
 // Match the existing order, never an unseen enemy's current position.
 const bands=new Set(active.map(u=>u.band).filter(Boolean));
 return active.some(u=>u.destination&&$(u.destination,b.home)<=6**2)||g.bands.some(a=>bands.has(a.id)&&a.tactic==="scoutedMarch"&&a.point&&$(a.point,b.home)<=6**2);
}
function fbColumn(force,policy){
 const body=force.filter(fbFighter),line=body.filter(u=>te[u.kind].range<2);
 if(body.length<policy.minimum+5||line.length<policy.line)return;
 const stay=new Set([...line.slice(policy.line).reverse(),...body.filter(u=>te[u.kind].range>=2)].slice(0,5));
 const engines=force.filter(u=>te[u.kind].role==="Siege");
 const train=new Set([...engines.filter(mxSiege).slice(0,Math.floor((body.length-5)/3)),...engines.filter(u=>!mxSiege(u))].slice(0,Math.floor((body.length-5)/2)));
 return force.filter(u=>!stay.has(u)&&(te[u.kind].role!=="Siege"||train.has(u)));
}
  function zg(i, e, keep=null) {
    if(!keep)fbClear(i);
    for (let t of Object.values(e.squads || {})) t.task === "forward" && (delete t.task, delete t.point);
    for (let t of i.armies[e.id]) t.forward && !keep?.has(t) && (void(t.forward=undefined), !t.manual && t.order === "guard" && i.idle(t));
    i.bands = i.bands.filter((t) => t.tactic !== "forward" || t.team !== e.id);
  }
  function Du(i, e) {
    let t = i.me;
    if (t.out || i.trial || i.winner !== null) return "Unavailable";
    if (e) {
      if (!gi(e.x, e.z, i.height) || !i.visible[Le(e.x, e.z)]) return "Scout the rally point first.";
      if (i.nav.occ[Le(e.x, e.z)] || !i.nav.watchSpace(e, 0) || !i.nav.pass(e.x, e.z, 0) || i.nav.region(e, 0) !== Lu(i, t)) return "Choose open land reachable from home.";
    }
    return zg(i, t), t.fob = e ? { x: e.x, z: e.z } : null, t.report.army === t.forwardStatus && (t.report.army = e ? "Rally set" : "Resuming squad duties"), t.forwardStatus = "", "";
  }
  function Ng(i, e, t, n) {
    let s = null;
    return i.nearby(t, n, (r) => {
      !i.hostile(e.id, r.team) || !i.seen(r) || !i.stats(r).damage || r.kind === "villager" || (!s || $(r, t) < $(s, t)) && (s = r);
    }, true), s;
  }
  var Ug = ["barracks", "range", "stable", "workshop", "abbey"];
  function fy(i, e, t, n) {
    let s = Me[t].size, r = e.fob, o = { x: tn(r.x, s), z: tn(r.z, s) };
    for (let a = 4; a <= 7; a++) for (let f = -a; f <= a; f++) for (let [c, d] of [[f, a], [f, -a], [a, f], [-a, f]]) {
      let u = { x: o.x + c, z: o.z + d, rot: e.home.sign > 0 ? 0 : 2 };
      if ($(r, u) > 64 || $(r, u) < (s / 2 + 2) ** 2 || i.placeIssue(e, t, u.x, u.z, 1, true)) continue;
      let l = { x: u.x, z: u.z + e.home.sign * (s / 2 + 0.55) };
      if (i.nav.region(l, e.id) !== n || i.units.some((A) => A.hp > 0 && !A.post && Math.abs(A.x - u.x) < s / 2 + 0.5 && Math.abs(A.z - u.z) < s / 2 + 0.5)) continue;
      let h = { ...u, kind: t, size: s, team: e.id }, p = i.folk[e.id].filter((A) => !A.post && !A.climb && i.nav.region(A, e.id) === n);
      i.nav.mark(h);
      try {
        let A = Lu(i, e);
        if (A && i.nav.region(r, e.id) === A && i.nav.region(l, e.id) === A && p.every((m) => i.nav.region(m, e.id) === A)){
          const local=stTownLayout(i,e,[],12,r),tag=local.at(Math.round(r.x),Math.round(r.z));
          if(tag&&stDoorWide({...local,main:tag},{...u,size:s}))return u;
        }
      } finally {
        i.nav.mark(h, true);
      }
    }
  }
  function dy(i, e, t) {
    let n = i.workers[0], s = i.towns[0];
    if (!e.orders.economy || e.age < 2 || n.length < 10 || e.pop + e.reserved + 5 >= e.cap || i.time < e.canBuildAt || i.time < e.forwardAt || i.time < 40 || e.res.food < (e.bank.food || 0) + Math.max(120, Os(e, n.length)) || s.some((u) => !u.done && (u.forward || u.kind === "house" || u.kind === "farm")) || n.filter((u) => u.order === "build" || u.order === "repair").length >= 2) return;
    let r = s.filter((u) => $(u, e.fob) <= 10 ** 2), o = Ug.filter((u) => Me[u].age <= e.age && !r.some((l) => l.kind === u));
    o.sort((u, l) => Number(s.some((h) => h.kind === u)) - Number(s.some((h) => h.kind === l)));
    let a = [], f = r.filter((u) => Ug.includes(u.kind)).length;
    !f && o.length && a.push(o[0]);
    for (let u of ["tower", "lookout"]) r.some((l) => l.kind === u) || a.push(u);
    f === 1 && o.length && a.push(o[0]);
    let c = n.filter((u) => !u.manual && !u.load && !Mo(i, u) && !u.returning && (u.order === "idle" || u.order === "gather") && $(u, e.fob) <= 48 ** 2 && i.nav.region(u, 0) === t).sort((u, l) => $(u, e.fob) - $(l, e.fob))[0];
    if (!c) return;
    let d = { wood: 160 + (e.farmTarget > s.filter((u) => u.kind === "farm").length ? lcCosts(i,e,"farm").each.wood : 0), food: Math.max(140, Os(e, n.length)), stone: 80, gold: 80 };
    for (let u of a) {
      let l = Me[u];
      if (l.age > e.age || !ai.every((p) => !lcCosts(i,e,u).each[p] || e.res[p] >= lcCosts(i,e,u).each[p] + (e.bank[p] || 0) + d[p])) continue;
      let h = fy(i, e, u, t);
      if (!(!h || i.build(e, u, [h], [c], true))) {
        i.get(c.target).forward = true, e.canBuildAt = i.time + 8, e.forwardAt = i.time + 45, i.log("Forward base \xB7 " + l.name + " commissioned.", "Hammer", h.x, h.z);
        return;
      }
    }
  }
  function Fu(i, e, t = false) {
    if (e.id || !e.fob) return;
    let n = e.fob, s = Lu(i, e), r = !e.orders.army || e.policy.army === "muster", o = t || Ng(i, e, e.home, 14) || i.time - (i.get(e.hall)?.hit??-100) < 5, a = !s || i.nav.region(n, 0) !== s || i.seen(n) && (i.nav.occ[Le(n.x, n.z)] || !i.nav.watchSpace(n, 0));
    if (r || o || a || e.rallyUntil > i.time) return zg(i, e, o&&!r&&!a&&e.rallyUntil<=i.time?fbDual(i):null), e.forwardStatus = r ? "Enable Military \xB7 Guard, Fortify or Campaign" : o ? "Defending home" : a ? "Route blocked \xB7 move rally" : "Answering allied call", o ? "home" : a ? "blocked" : "away";
    const party=fbSignals.get(i)?.party.size||0;
    const returning=fbReturning(i,n);
    let f = party||returning||Ng(i, e, n, 9), c = [], d = [], u = 0, l = 0, h = 0;
    for (let b of i.armies[0]) {
      if (b.hp <= 0) continue;
      let w = e.squads?.[b.squad];
      if (b.manual) h++;
      else if (b.post || b.climb || b.gallery || b.order === "post" || b.mission || svMarch(b) || b.raidUntil > i.time || b.aidUntil > i.time || w?.site && w.deadline >= i.time) l++;
      else if (/^(watch|patrol)/.test(b.squad)) u++;
      else if (!fbFree(i,b)) l++;
      else if (d.push(b), i.nav.region(b, 0) === s) {
        if (b.forward === true && b.order === "guard" && b.guard && i.nav.region(b.guard, 0) === s && i.nav.pass(b.guard.x, b.guard.z, 0)) continue;
        c.push(b);
      }
      b.forward && (void(b.forward=undefined), !b.manual && b.order === "guard" && i.idle(b));
    }
    if (c.length) {
      let b = i.targetFor(e)?.home || { x: Na, z: i.height / 2 }, w = Math.atan2(b.x - n.x, b.z - n.z), y = i.formation(c, n, "guard", false, { shape: "block", angle: w, tactic: "forward" });
      for (let g of y?.slots || []) {
        let T = i.get(g.id);
        T.forward = true;
        let v = e.squads?.[T.squad];
        v && (v.task = "forward", v.point = { ...n }, v.until = 0);
      }
    }
    let p = d.filter((b) => b.forward), A = mxRadius(p.length), m = p.filter((b) => mxStage(i,e,b,A)).length, x = [party ? party+" responding" : returning ? "Reforming guards" : f ? "Contact near FOB" : e.policy.army==="campaign" ? "" : "Holding perimeter", d.length ? m + "/" + d.length + " at FOB" : "No free troops", p.some(mxSiege)?p.filter(u=>mxSiege(u)&&mxStage(i,e,u,A)).length+"/"+p.filter(mxSiege).length+" siege staged":"", p.length > m ? p.length - m + " en route" : "", d.length > p.length ? d.length - p.length + " blocked" : "", u ? u + " guard/patrol" : "", h ? h + " manual" : "", l ? l + " committed" : ""];
    return e.forwardStatus = x.filter(Boolean).join(" \xB7 "), !f && !e.danger && i.seen(n) && dy(i, e, s), f ? "contested" : "open";
  }
  var Is = { watch: { name: "Town watch", icon: "Shield", jobs: ["line", "line", "bow", "bow"], about: "Defends gates and the Hall. Holds a line against raids." }, patrol: { name: "Patrol", icon: "Route", jobs: ["line", "line", "bow"], about: "Intercepts passing scouts, breaks off short pursuits and resumes the perimeter route." }, survey: { name: "Explorer", icon: "Compass", jobs: ["eyes"], about: "Claims neutral towns, explores and falls back from danger." }, recon: { name: "Forward scouts", icon: "Eye", jobs: ["eyes", "eyes"], about: "Watches rival roads, secures distant towns and reports approaching armies." }, relief: { name: "Reaction riders", icon: "FastForward", jobs: ["horse", "horse", "horse"], about: "Hunts visible trebuchets, prioritizing fire on allied towers and Citadels. Flanks visible escorts where possible." }, field: { name: "Field company", icon: "Swords", jobs: ["army", "army", "army", "army", "army", "army"], about: "Reinforces the town or joins an allied march. Uses your army preference." }, siege: { name: "Siege train", icon: "Truck", jobs: ["engine", "engine"], about: "Brings engines to an assault and holds behind the line at home." } }, od = Object.keys(Is), $a = 8, el = (i, e) => rvLevel(i, e);
  function Nu(i, e) {
    let t = e.age, n = e.policy.army, s = n === "campaign", r = el(e, i.options.mode), o = r === "peace", a = r === "easy", f = r === "hard", c = t === 4 && s && e.waves >= 5;
    return { watch: 1 + ((n === "fortify" || e.faction === "rome") && t >= 3 ? 1 : 0), patrol: t === 4 && !o && !a && !c ? 2 : 1, survey: o ? 0 : 1, recon: t >= 2 && !o ? 1 : 0, relief: t >= 2 ? 1 + (t === 4 && (e.faction === "dune" || e.faction === "france") && !a ? 1 : 0) + (e.siegeAlarm > i.time ? 1 : 0) : 0, field: o ? 1 : Math.max(0, (s ? [0, 1, 2, 4, 6] : [0, 0, 1, 2, 4])[t] + (f && t >= 2 ? 1 : 0) - (a ? Math.min(3, t - 1) : 0)), siege: t < 3 || o ? 0 : 1 + (t === 4 && s ? a ? 0 : c ? 3 : 1 : 0) };
  }
  function Uu(i, e) {
    let t = rvQuota(i,e,rdArmy(i,e,Nu(i,e)));
    for (let n of od) {
      let s = e.squadTargets?.[n];
      Number.isInteger(s) && (t[n] = Ie(s,0,rdMax(i.options,n)));
    }
    return t;
  }
  function wo(i, e) {
    let t = te[e];
    switch (i) {
      case "eyes":
        return t.vision >= 13;
      case "horse":
        return t.mounted && !t.large && t.range < 2 && !t.aura;
      case "line":
        return t.role === "Infantry" || t.role === "Shock";
      case "bow":
        return t.role === "Ranged" || t.mounted && t.range > 2;
      case "engine":
        return t.role === "Siege" && t.siege >= 1.4;
      default:
        return t.role !== "Worker";
    }
  }
  function tl(i, e, t = false) {
    let n = Uu(i, e), s = [], r = /* @__PURE__ */ new Map(), o = e.squads || {};
    t && (e.squads = {});
    let a = 0;
    for (let l of od) {
      let h = Is[l].jobs;
      a += n[l] * h.length;
      for (let p = 1; p <= n[l]; p++) {
        let A = l + p, m = o[A] || { leg: p - 2 }, x = { role: l, id: A, n: p, state: m, members: [], queue: [], jobs: h.slice() };
        s.push(x), r.set(A, x), t && (e.squads[A] = m);
      }
    }
    function f(l, h, p = false) {
      if (!l || !l.jobs.length) return false;
      let A = l.jobs.findIndex((m) => wo(m, h.kind));
      return A < 0 ? false : (l.jobs.splice(A, 1), p ? l.queue.push(h) : l.members.push(h), t && (h.squad = l.id), true);
    }
    let c = 0, d = [], u = [];
    for (let l of i.towns[e.id]) for (let h of l.queue) h.kind !== "villager" && (c++, !f(r.get(h.squad), h, true) && h.auto && d.push(h));
    for (let l of i.armies[e.id]) l.hp <= 0 || l.post || l.climb || l.order === "post" || l.manual || f(r.get(l.squad), l) || u.push(l);
    if (t) for (let l of [...u, ...d]) {
      let h = !l.type;
      l.squad = "";
      let p = te[l.kind];
      p.vision >= 13 && s.some((A) => (A.role === "survey" || A.role === "recon") && f(A, l, h)) || p.role === "Siege" && s.some((A) => A.role === "siege" && f(A, l, h)) || p.mounted && s.some((A) => A.role === "relief" && f(A, l, h)) || s.some((A) => f(A, l, h));
    }
    return { items: s, byId: r, goal: a, counts: n, training: c };
  }
// Player-set orders; normal Campaign/FOB planning is unchanged when no flags exist.
const cvFlagDefs={claim:{label:"Scout & Claim",ink:"#7fe6d2",mark:"C"},march:{label:"Attack-Move",ink:"#ffae79",mark:"A"}};
const cvFlagLive=new Set(["waiting","scouting","claiming","moving","contested"]);
function cvFlagValid(g,k,f){
 return f&&typeof f==="object"&&Number.isFinite(f.x)&&Number.isFinite(f.z)&&gi(f.x,f.z,g.height)&&
   typeof f.stage==="string"&&Number.isFinite(f.until)&&(k==="march"||Number.isSafeInteger(f.site)&&g.get(f.site)?.type==="site");
}
function cvFlagLoad(g){
 const fs=g.me.cvFlags;
 if(fs&&typeof fs==="object"&&!Array.isArray(fs)){
   for(const k of Object.keys(fs))if(!Object.hasOwn(cvFlagDefs,k)||!cvFlagValid(g,k,fs[k]))delete fs[k];
 }else if(fs!=null)delete g.me.cvFlags;
 for(const u of g.units)if(u.cvFlag!=null&&(u.team||!Object.hasOwn(cvFlagDefs,u.cvFlag)||!cvFlagLive.has(g.me.cvFlags?.[u.cvFlag]?.stage)||!u.manual))void(u.cvFlag=undefined);
}
function cvFlagUnits(g,k){return g.armies[0].filter(u=>u.hp>0&&u.manual&&u.cvFlag===k)}
function cvFlagRelease(g,k){for(const u of cvFlagUnits(g,k)){void(u.cvFlag=undefined);if(!u.post&&!u.climb)g.command(u,"release",null,true)}}
function cvFlagClear(g,k){cvFlagRelease(g,k);if(g.me.cvFlags){delete g.me.cvFlags[k];if(!Object.keys(g.me.cvFlags).length)delete g.me.cvFlags}}
function cvFlagFinish(g,k,f,s){cvFlagRelease(g,k);f.stage=s;f.at=g.time;g.log(cvFlagDefs[k].label+" · "+cvFlagStatus(f),"Flag",f.x,f.z)}
function cvFlagStatus(f){return ({waiting:"Waiting for troops",scouting:"Scouting",claiming:"Claiming",moving:"On the move",contested:"Contested",arrived:"Arrived",secured:"Secured",aborted:"Ended · reflag to try again",quiet:"Waiting for two reachable squads"})[f?.stage]||"Not set"}
function cvFlagPoint(g,p,u,max=4){
 const region=g.nav.region(u,0);return region?g.nav.open(p,0,max,q=>g.nav.region(q,0)===region&&g.nav.fits(q.x,q.z,0,Nt(u.kind))):null
}
function cvFlagEligible(g,u){
 if(cgPosts.has(u))return false;
 return u.team===0&&u.hp>0&&te[u.kind]?.damage&&!u.manual&&!u.cvFlag&&!u.post&&!u.climb&&!u.gallery&&!u.homeGuard&&!u.onWatch&&u.sentry==null&&u.order!=="post"&&!u.mission&&!u.regroup&&!u.rd&&!u.breakthrough&&!u.escort&&!(u.aidUntil>g.time)&&!(u.raidUntil>g.time)&&!u.focus&&!huntOrders.get(u)&&!beaconRecovering(g,g.me,u)&&!(u.hit>g.time-3)
}
function cvFlagIssue(g,u,verb,d,k){
 if(!d||!g.command(u,verb,d,true))return false;u.cvFlag=k;return true
}
function cvFlagPlace(g,k,p,b){
 if(g.winner!==null||g.me.out||g.trial)return "Start a skirmish to use flags.";
 if(!gi(p.x,p.z,g.height))return "Choose a point on the map.";
 let site=k==="claim"?(b?.type==="site"?b:b?.site?g.get(b.site):rn(g.sites,p,q=>$(q,p)<27.04)):null;
 if(k==="claim"&&!site)return "Choose a capturable town marker or its fort.";
 if(k==="claim"&&g.visible[Le(site.x,site.z)]&&site.owner>=0&&g.friendly(0,site.owner))return "Your alliance already holds this town.";
 if(k==="march"&&g.visible[Le(p.x,p.z)]&&!g.nav.open(p,0,2))return "Choose open ground for Attack-Move.";
 cvFlagClear(g,k);
 (g.me.cvFlags??={})[k]={x:site?.x??p.x,z:site?.z??p.z,...site?{site:site.id}:{},stage:"waiting",until:g.time+190};
 g.log(cvFlagDefs[k].label+" flag placed.","Flag",site?.x??p.x,site?.z??p.z);return ""
}
function cvFlagWait(f,g){f.retry=g.time+4}
function cvFlagClaim(g,f){
 const site=g.get(f.site),u=cvFlagUnits(g,"claim"),seen=site&&g.visible[Le(site.x,site.z)];
 if(!site||g.time>f.until)return cvFlagFinish(g,"claim",f,"aborted");
 if(seen&&site.owner>=0&&g.friendly(0,site.owner))return cvFlagFinish(g,"claim",f,"secured");
 if(seen&&site.rebuild>g.time){f.stage="waiting";f.retry=g.time+4;return}
 const now=g.time;
 if(f.stage==="claiming"||f.stage==="contested"){
   if(!u.length)return cvFlagFinish(g,"claim",f,"aborted");
   f.stage=seen&&site.contested?"contested":"claiming";
   // Reissue only a stranded order, never divert an engaged unit.
   if(!(f.retry>now)){for(const a of u)if(a.order==="idle"&&!a.focus&&$(a,site)>37){const d=cvFlagPoint(g,Hs(site),a,3);if(d&&$(d,site)<44)cvFlagIssue(g,a,"guard",d,"claim")}cvFlagWait(f,g)}
   return
 }
 if(f.retry>now)return;
 const pool=g.armies[0].filter(a=>cvFlagEligible(g,a)&&ms(a)&&/^(recon|survey|field)/.test(a.squad||"")&&$(a,site)<85**2).sort((a,b)=>$(a,site)-$(b,site));
 if(!seen){
   if(u.length&&u.some(a=>a.order!=="idle"||a.focus))return cvFlagWait(f,g);
   const a=u[0]||pool.find(a=>/^(recon|survey)/.test(a.squad||"")&&cvFlagPoint(g,Hs(site),a,3))||pool.find(a=>cvFlagPoint(g,Hs(site),a,3));
   if(a){
     const len=Math.hypot(a.x-site.x,a.z-site.z)||1, sight=Math.max(te[a.kind].vision||7.8,g.stats(a).range+1.5)+lcSight(g.me,a),r=Math.max(4.5,Math.min(9.5,sight-2));
     const q={x:site.x+(a.x-site.x)*r/len,z:site.z+(a.z-site.z)*r/len};
     let d=cvFlagPoint(g,q,a,3);if(!d||$(d,site)>(sight-1)**2)d=cvFlagPoint(g,Hs(site),a,3);
     if(cvFlagIssue(g,a,"move",d,"claim"))f.stage="scouting";
   }
   return cvFlagWait(f,g);
 }
 // Native capture or fighting inside the circle; no reveal or ownership shortcuts.
 const lead=[...u,...pool].filter((a,j,v)=>v.indexOf(a)===j).slice(0,14);let count=0;
 for(const a of lead){const d=cvFlagPoint(g,Hs(site),a,4);if(d&&$(site,d)<44&&cvFlagIssue(g,a,"guard",d,"claim")&&++count>=3)break}
 if(count)f.stage="claiming";else if(f.stage==="scouting"&&!u.length)f.stage="waiting";
 return cvFlagWait(f,g)
}
function cvFlagMarch(g,f){
 const active=cvFlagUnits(g,"march");
 if(g.time>f.until)return cvFlagFinish(g,"march",f,"aborted");
 if(f.stage==="moving"){
   if(!active.length)return cvFlagFinish(g,"march",f,"aborted");
   const arrived=active.filter(u=>$(u,f)<=10**2&&(u.order!=="march"||!u.destination||$(u,u.destination)<=2.25)),fighting=active.some(u=>u.focus||u.action==="attack");
   if(arrived.length>=Math.ceil(active.length*.75)&&!fighting){f.settled??=g.time;if(g.time-f.settled>=5)return cvFlagFinish(g,"march",f,"arrived")}else delete f.settled;
   if(g.time-(f.at??g.time)>32&&active.every(u=>u.order!=="march"&&!u.focus)&&arrived.length<Math.ceil(active.length*.75))return cvFlagFinish(g,"march",f,"aborted");
   return;
 }
 if(f.retry>g.time)return;
 const squads=new Map();
 for(const u of g.armies[0])if(cvFlagEligible(g,u)&&/^field[0-9]+$/.test(u.squad||"")&&$(u,f)<72**2){
   const v=squads.get(u.squad)||[];v.push(u);squads.set(u.squad,v)
 }
 const ranked=[...squads].map(([key,members])=>{
   const ready=members.filter(u=>cvFlagPoint(g,f,u,4));return {key,ready,dist:ready.reduce((s,u)=>s+$(u,f),0)/Math.max(1,ready.length)}
 }).filter(x=>x.ready.length>=2).sort((a,b)=>a.dist-b.dist||a.key.localeCompare(b.key)).slice(0,4);
 if(ranked.length<2){f.stage="waiting";return cvFlagWait(f,g)}
 let groups=0,body=0;
 for(const [index,{ready}] of ranked.entries()){
   const from=Mi(ready),length=Math.hypot(f.x-from.x,f.z-from.z)||1,side=(index-(ranked.length-1)/2)*3;
   const point={x:f.x-(f.z-from.z)*side/length,z:f.z+(f.x-from.x)*side/length};
   const q=cvFlagPoint(g,point,ready[0],3)||cvFlagPoint(g,f,ready[0],4);
   if(q&&g.formation(ready,q,"march",true,{shape:"line"})){
     let sent=0;for(const u of ready)if(u.manual&&u.order==="march"){u.cvFlag="march";sent++}
     if(sent){groups++;body+=sent}
   }
 }
 if(groups<2){cvFlagRelease(g,"march");return cvFlagWait(f,g)}
 const riders=g.armies[0].filter(u=>huntFree(u)&&cvFlagEligible(g,u)&&$(u,f)<60**2&&cvFlagPoint(g,f,u,4)).sort((a,b)=>$(a,f)-$(b,f));
 const pack=riders.filter(u=>u.squad===riders[0]?.squad).slice(0,8),dest=pack[0]&&cvFlagPoint(g,f,pack[0],4);let cavalry=0;
 if(dest&&g.formation(pack,dest,"march",true,{shape:"wedge"}))for(const u of pack)if(u.manual&&u.order==="march"){u.cvFlag="march";cavalry++}
 f.stage="moving";f.at=g.time;f.groups=groups;f.body=body;f.cavalry=cavalry;
 g.log("Attack-Move · "+groups+" field squads, "+cavalry+" reaction cavalry.","Flag",f.x,f.z);
}
function cvFlagStep(g){
 const fs=g.me.cvFlags;if(!fs||g.me.out||g.trial||g.winner!==null)return;
 if(cvFlagLive.has(fs.claim?.stage))cvFlagClaim(g,fs.claim);
 if(cvFlagLive.has(fs.march?.stage))cvFlagMarch(g,fs.march);
}
function cvFlagDraw(g,ctx,project,check,mini=false){
 for(const k of ["claim","march"]){const f=g.me.cvFlags?.[k];if(!f||!check(f))continue;
 const d=project(f);if(!d||!Number.isFinite(d.x+d.y))continue;
 const {ink,mark,label}=cvFlagDefs[k];ctx.save();ctx.translate(d.x,d.y);ctx.globalAlpha=cvFlagLive.has(f.stage)?1:.55;ctx.fillStyle=ink;
 ctx.shadowColor="#172018";ctx.shadowBlur=4;ctx.fillRect(-1,-24,2,24);ctx.beginPath();ctx.moveTo(1,-24);ctx.lineTo(19,-24);ctx.lineTo(14,-19);ctx.lineTo(19,-14);ctx.lineTo(1,-14);ctx.fill();
 ctx.font="bold 10px Inter, sans-serif";ctx.fillStyle="#142029";ctx.fillText(mark,4,-15.5);
 if(!mini){ctx.fillStyle=ink;ctx.fillText(label,5,-29)}ctx.restore();
 }
}
function cvFlagPanel(g){
 if(g.trial)return "";
 const s=g.me.cvFlags;
 return '<div class="forward"><div class="between"><strong>Map orders</strong></div><p class="hint">One flag of each type. Click the field or minimap.</p>'+
 '<div class="row">'+
 $e("cvFlag:claim","Scout &amp; Claim","Choose a capturable town","second")+
 (s?.claim?$e("cvFlag:claim:clear","Clear claim","Stop this order only","second"):"")+ri(cvFlagStatus(s?.claim))+'</div>'+
 '<div class="row">'+$e("cvFlag:march","Attack-Move Flag","Send 2–4 nearby field squads plus available reaction cavalry","second")+
 (s?.march?$e("cvFlag:march:clear","Clear attack","Stop this order only","second"):"")+ri(cvFlagStatus(s?.march))+'</div></div>';
}
  function Og(i, e) {
    if (e.returnIdle === false || i.trial || (i.ticks + e.id * 3) % 50) return;
    let t = 0;
    for (let n of i.folk[e.id]) {
      if (n.rd || n.cvFlag || n.lg || !n.manual || n.post || n.climb || n.focus || n.order !== "idle" && !(n.order === "hold" && n.parked)) continue;
      let s = n.kind === "villager";
      !s && (e.fob || Vs(e) || e.pushHall) || (s ? !e.orders.economy : !e.orders.army || e.policy.army === "muster") || Math.max(n.freeSince ?? 0, n.hit ?? 0, n.lastSwing ?? 0) + (s ? 60 : 30) > i.time || i.command(n, "release", null, true) && t++;
    }
    t && (e.recovered = (e.recovered || 0) + t);
  }
  function Gg(i, e) {
    return e.members.length ? e.members.some((t) => t.aidUntil > i.time) ? wrErrandName(i, e.members) || "Aiding allies" : e.members.some((t) => t.raidUntil > i.time) ? "Raiding" : e.members.some((t) => t.mission) ? "On campaign" : e.members.some((t) => t.action === "attack") ? "In combat" : { forward: "Forward base", watch: "On watch", patrol: "Patrolling", survey: "Exploring", claim: "Claiming a town", relieve: "Holding a town", recon: "Scouting", relief: "On call", fallback: "Falling back", cover: "Defending town", wing: "Guarding the flank", screen: "Covering scout report", intercept: "Intercepting", flank: "Covering flank", hunt: "Hunting siege", huntTreb: "Hunting trebuchet", saveTower: "Tower under fire", saveKeep: "Citadel under fire", road: "Guarding the road", huntBlocked: "Approach blocked", field: "In reserve", siege: "Supporting" }[e.state.task] || "Forming" : e.queue.length ? "Training" : "Planned";
  }
  function ta(i, e, t, n, s) {
    return { x: Ie(e.x + Math.sin(t) * n + Math.cos(t) * s, 2, roadW-2), z: Ie(e.z + Math.cos(t) * n - Math.sin(t) * s, 2, i.height - 2) };
  }
  function mc(i, e, t, n) {
    let s = i.nav.region(n, e.id);
    return i.nav.open(t, e.id, 9, (r) => i.nav.region(r, e.id) === s && i.nav.fits(r.x, r.z, e.id, 0.44));
  }
  function pc(i, e, t, n, s, r, o, a, f = "guard", c = 2) {
    let d = t.state;
    if (!n.length || !s) return;
    if(!e.id&&f==="guard"&&(t.role==="patrol"||t.role==="watch"))s=stPatrolPoint(i,e,s,n[0]);
    let u = d.point, l = d.task !== r || !u || $(s, u) > 12;
    !l && d.retry > i.time || !l && n.every((h) => h.order === f) && (!d.until || d.until > i.time) || !l && n.some((h) => h.focus) && r !== "fallback" || t.role === "patrol" && n.some((h) => h.focus && i.get(h.focus)?.hp > 0) || i.formation(n, s, f, false, { angle: o, shape: a, tactic: t.role === "patrol" ? "patrol" : "" }) && (d.point = { x: s.x, z: s.z }, d.task = r, d.retry = i.time + c, d.issued = i.time, f === "guard" && (d.until = 0));
  }
  function hy(i, e, t, n, s) {
    let r = t.state, o = e.home, a = s?.home || { x: Na, z: i.height / 2 }, f = Math.atan2(a.x - o.x, a.z - o.z), c = t.n - 1, d = Math.atan2(Na - o.x, i.height / 2 - o.z), u;
    if (r.leg++, t.role === "patrol") {
      let l = (r.leg + 2 * c) % 4, h = l === 0 || l === 1, p = l === 0 || l === 3 ? 1 : -1;
      if (u = ta(i, o, d, h ? 16 + c % 3 * 2 : -3, p * (h ? 9 : 13)), !h) {
        let A = 169;
        for (let m of i.workers[e.id]) {
          if (m.order !== "gather" || $(m, o) < 100 || $(m, o) > 784) continue;
          let x = $(m, u);
          x < A && (u = ta(i, m, d, 2, 0), A = x);
        }
      }
    } else if (t.role === "recon") {
      let l = (r.leg + c) % 2 ? 1 : -1, h = Math.sqrt($(o, a)), p = [0.42, 0.66, 0.81, 0.56][r.leg % 4];
      u = ta(i, o, f, Math.max(12, Math.min(h - 19, h * p)), l * (7 + c * 3));
    } else {
      let l = (r.leg + c * 3) % 9, h = [-0.72, 0.55, 1.18, 0.29, -1.04, -0.25, 0.84, -0.78, 0.1][l];
      u = ta(i, o, d + h, [32, 42, 57, 64, 70, 96, 85, 96, 36][l], 0);
    }
    return mc(i, e, u, n[0]);
  }
  function Vg(i, e, t, n, s) {
    let r = t.state, o = t.role === "field";
    if (!i.sites.length || i.time < 6 || r.avoidUntil > i.time || t.role === "recon" && i.teams.length < 5 || o && (e.age < 2 || e.danger > 2 || t.n > wrClaimers(e) || n.length < 3)) return false;
    let a = rvTown(i, e, i.get(r.site));
    if (a && (i.time > r.deadline || a.rebuild > i.time || a.fort && i.friendly(a.owner, e.id) && (!o || !a.contested) || !o && (a.contested && !i.friendly(a.claimant, e.id) || a.fort && a.guarded))) return r.site = 0, r.avoidUntil = i.time + (o ? 22 : 12), false;
    if (!a) {
      if (r.nextTown > i.time) return false;
      r.nextTown = i.time + 7;
      let d = Mi(n), u = 1 / 0;
      for (let l of i.sites) {
        if ((l = rvTown(i, e, l)).rebuild > i.time) continue;
        let h = l.fort && i.hostile(l.owner, e.id);
        if (l.fort && !h && !(o && l.contested) || h && !o && (l.guarded || l.kind === "keep" || n.length < 2) || h && o && l.guarded && n.length < 5 || !o && l.contested) continue;
        let p = Math.sqrt($(e.home, l));
        if (p > wrReach(i, o) || !o && s && $(s.home, l) < 22 ** 2 || o && !wrSettles(e) && !h && !l.contested && !(l.claimant >= 0 && i.hostile(l.claimant, e.id)) || i.teams.some((x) => !x.out && x.orders.army && x.alliance === e.alliance && Object.values(x.squads || {}).some((b) => b !== r && b.site === l.id && b.deadline >= i.time)) && !l.contested) continue;
        let m = Math.sqrt($(d, l)) + p * 0.25 - (l.kind === "keep" ? 9 : 0) - (l.owner === e.id ? 26 : 0) + (h && l.guarded ? 14 : 0) - wrWorth(i, e, l, s);
        m < u && (u = m, a = l);
      }
      if (!a) return false;
      r.site = a.id, r.deadline = i.time + Math.sqrt($(d, a)) * (i.options.road?1.25:.91) + 39;
    }
    let f = mc(i, e, Hs(a), n[0]);
    if (!f) return r.site = 0, false;
    let c = s ? Math.atan2(s.home.x - a.x, s.home.z - a.z) : 0;
    return pc(i, e, t, n, f, o ? "relieve" : "claim", c, o ? "line" : "column", "guard", 4), true;
  }
  function uy(i, e, t, n, s) {
    let r = t.state, o = t.role === "patrol", a = Mi(n);
    if (!o && (n.some((l) => i.time - l.hit < 3) || t.spotted) && $(a, e.home) > 13 ** 2) {
      r.site = 0, r.avoidUntil = i.time + 24;
      let l = Math.atan2(a.x - e.home.x, a.z - e.home.z), h = mc(i, e, ta(i, e.home, l, 10, 0), n[0]);
      pc(i, e, t, n, h, "fallback", void 0, "column", "move", 6), r.until = i.time + 14;
      return;
    }
    if (r.task === "fallback" && r.until > i.time && $(a, e.home) > 15 ** 2 || !o && Vg(i, e, t, n, s)) return;
    let c = o ? "march" : "move";
    if (o && n.some((l) => l.focus && i.get(l.focus)?.hp > 0)) return;
    let d = r.point && n.some((l) => $(l, r.point) < 3.6);
    if (r.task === t.role && r.point && r.until > i.time && !d && (n.every((l) => l.order === c || l.order === "idle") && n.some((l) => l.order === c) && r.joined === n.length || r.retry > i.time)) return;
    let u = hy(i, e, t, n, s);
    u && (pc(i, e, t, n, u, t.role, void 0, o ? "line" : "column", c, 3), r.until = i.time + 12 + Math.sqrt($(a, u)) * 0.87, r.joined = n.length);
  }
  function zu(i, e, t, n, s) {
    if (!n.length) return;
    if (["survey", "recon", "patrol"].includes(t.role)) return uy(i, e, t, n, s);
    if (t.role === "field" && Vg(i, e, t, n, s) || t.role === "relief" && wrEscort(i, e, t, n)) return;
    let r = Math.atan2(Na - e.home.x, i.height / 2 - e.home.z), o = (t.n % 2 ? 1 : -1) * (i.options.road?Math.floor(t.n/2)%6:Math.floor(t.n/2)) * 3.8, a = t.role === "watch" ? 13 : t.role === "relief" ? 6 : t.role === "siege" ? 4 : i.options.road?9+Math.floor(t.n/12)*2.4:9, f = mc(i, e, ta(i, e.home, r, a, o + (t.role === "relief" ? 6 : t.role === "siege" ? -5 : 0)), n[0]);
    pc(i, e, t, n, f, t.role, r, t.role === "relief" ? "wedge" : "line");
  }
  function Ou(i, e, t, n, s, r, o) {
    if (!n.length) return;
    let a = r && (t.role === "patrol" || t.role === "relief" && !o || t.role === "field" && t.n % 2 === 0);
    if(!e.id&&t.role==="relief"&&!o){
      const contact=a?r:s, region=i.nav.region(contact,0)
      if(region&&!n.some(u=>i.nav.region(u,0)===region))return zu(i,e,t,n,i.targetFor(e))
    }
    if (t.role === "relief" && o) {
      if (e.guns?.length && (o = i.get(e.guns[(t.n - 1) % e.guns.length]) || o), !n.every((w) => w.order === "attack" && w.target === o.id)) for (let w of n) i.command(w, "attack", o, false);
      t.state.task = "hunt", t.state.point = { x: o.x, z: o.z };
      return;
    }
    let f = a ? r : s, c = Math.atan2(f.x - e.home.x, f.z - e.home.z), d = Math.sqrt($(e.home, f)), u = t.role === "siege" ? 6 : t.role === "watch" ? 3.3 : t.role === "relief" ? 1 : 2.75, l = t.role === "field" ? (t.n % 2 ? -1 : 1) * (i.options.road?Math.ceil(t.n/2)%6:Math.ceil(t.n/2))*3 : t.role === "patrol" ? -2 : 0, p = t.role === "relief" || t.role === "patrol" ? 23 : t.role === "watch" ? 11 : t.role === "siege" ? 6 : 10, A = ta(i, e.home, c, Math.min(p, d - Math.min(u, d * 0.45)), l), m = mc(i, e, A, n[0]), b = !o && (r || e.counter === "Cavalry") && (t.role === "watch" || t.role === "field") && n.length >= 4 && n.some((w) => te[w.kind].role === "Ranged") && n.some((w) => wo("line", w.kind)) ? "turtle" : o ? "loose" : t.role === "relief" ? "wedge" : "line";
    pc(i, e, t, n, m, a ? "flank" : "intercept", c, b, "guard", 3);
  }
  function ad(i, e) {
    let t = e[0];
    if (!(!t?.squad || t.team !== 0 || !i.me.orders.army || i.me.policy.army === "muster" || e.some((n) => n.squad !== t.squad || n.manual || n.mission || n.aidUntil > i.time))) return i.me.squads?.[t.squad];
  }
  function Vu(i, e, t) {
    return Ps(i.towns[e.id], (n) => n.kind === t && !(t==="tower"&&i.options.worldSize&&n.satGuard) ? 1 : 0);
  }
  function il(i, e, t = 0) {
    return ai.every((n) => !e[n] || i.res[n] >= e[n] + (i.bank[n] || 0) * t);
  }
  function Wg(i, e) {
    let t = el(e, i.options.mode);
    return t === "hard" ? 1.18 : t === "easy" ? 0.74 : t === "peace" ? 0.7 : 1;
  }
// Player Steward only. Bounded local 2x2 clearance graph; no extra saved state.
// Vertices of the wide graph are tile intersections occupied by a passable 2x2 square.
// Adjacent vertices overlap in two tiles. A diagonal touch or a single-tile alley never joins them.
const stTownCache=new WeakMap();
const stArmyKind=k=>['barracks','range','stable','workshop','abbey'].includes(k);
const stWideKind=k=>stArmyKind(k)||['tower','keep','lookout'].includes(k);
const stTownRange=43;
function stTownLayout(g,t,blocks=[],radius=stTownRange,center=t.home){
 const x0=Math.max(0,Math.floor(center.x)-radius),z0=Math.max(0,Math.floor(center.z)-radius);
 const W=Math.min(roadW,Math.ceil(center.x)+radius+1)-x0,H=Math.min(g.height,Math.ceil(center.z)+radius+1)-z0,N=W*H;
 const land=new Uint8Array(N),queue=new Int32Array(N);
 for(let z=0;z<H;z++)for(let x=0;x<W;x++)land[x+z*W]=g.nav.pass(x+x0+.5,z+z0+.5,t.id)?1:0;
 for(const b of blocks)if(b.kind!=='gate'&&b.kind!=='farm'){
  for(let z=Math.max(z0,b.z-b.size/2);z<Math.min(z0+H,b.z+b.size/2);z++)for(let x=Math.max(x0,b.x-b.size/2);x<Math.min(x0+W,b.x+b.size/2);x++)land[x-x0+(z-z0)*W]=0;
 }
 function label(wide){
  const ids=new Int32Array(N),areas=[0];let n=0;
  for(let k=0;k<N;k++)if(!land[k]||wide&&(!(k%W)||k<W||!land[k-1]||!land[k-W]||!land[k-1-W]))ids[k]=-1;
  for(let k=0;k<N;k++)if(!ids[k]){
   let r=0,w=1;queue[0]=k;ids[k]=++n;
   while(r<w){const j=queue[r++],x=j%W;
    if(x&&!ids[j-1]){ids[j-1]=n;queue[w++]=j-1;}
    if(x+1<W&&!ids[j+1]){ids[j+1]=n;queue[w++]=j+1;}
    if(j>=W&&!ids[j-W]){ids[j-W]=n;queue[w++]=j-W;}
    if(j+W<N&&!ids[j+W]){ids[j+W]=n;queue[w++]=j+W;}
   }areas[n]=w;
  }
  return {ids,areas};
 }
 const large=label(true),small=label(false);
 const val=(x,z,layer)=>x<x0||z<z0||x>=x0+W||z>=z0+H?0:Math.max(0,layer.ids[x-x0+(z-z0)*W]);
 const at=(x,z)=>val(x,z,large),one=(x,z)=>val(Math.floor(x),Math.floor(z),small);
 const hall=g.get(t.hall)||{...t.home,size:6}, roots=new Set(),singles=new Set();
 const l=hall.x-hall.size/2,r=l+hall.size,u=hall.z-hall.size/2,d=u+hall.size;
 for(let x=l+1;x<r;x++)for(const z of [u-1,d+1])roots.add(at(x,z));
 for(let z=u+1;z<d;z++)for(const x of [l-1,r+1])roots.add(at(x,z));
 for(let x=l;x<r;x++)for(const z of [u-1,d])singles.add(one(x,z));
 for(let z=u;z<d;z++)for(const x of [l-1,r])singles.add(one(x,z));
 roots.delete(0);singles.delete(0);
 const main=[...roots].sort((a,b)=>large.areas[b]-large.areas[a])[0]||0,homeTags=new Set(main?[main]:[]);
 const primary=[...singles].sort((a,b)=>small.areas[b]-small.areas[a])[0]||0;
 const tags=(p,dist=2.2)=>{const q=new Set();for(let x=Math.ceil(p.x-dist);x<=p.x+dist;x++)for(let z=Math.ceil(p.z-dist);z<=p.z+dist;z++){
  const a=at(x,z);if(a&&Math.hypot(x-p.x,z-p.z)<=dist&&g.nav.wide(p,{x,z},t.id,.31))q.add(a);
 }return q;};
 const lanes=[0,0,0,0];
 for(let z=0;z<H;z++)for(let x=0;x<W;x++){if(!main||large.ids[x+z*W]!==main)continue;const dx=x+x0-center.x,dz=(z+z0-center.z)*t.home.sign;
  if(Math.abs(dx)<=12){if(dz<=-19)lanes[0]++;if(dz>=19)lanes[1]++;}
  if(Math.abs(dz)<=13){if(dx<=-19)lanes[2]++;if(dx>=19)lanes[3]++;}
 }
 return {at,one,main,primary,homeTags,tags,lanes};
}
function stTownBase(g,t){const c=stTownCache.get(t);if(c?.g===g&&c.v===g.version&&c.tick===g.ticks)return c.layout;
 const layout=stTownLayout(g,t);stTownCache.set(t,{g,v:g.version,tick:g.ticks,layout});return layout;}
function stDoorWide(M,b){
 if(!M.main)return false;
 const dir=b.rot===2?-1:1,z=b.z+dir*(b.size/2+1);
 // Must meet the actual central spawn tile, not a pocket around the back corner.
 return [Math.floor(b.x),Math.ceil(b.x)].some(x=>M.at(x,z)===M.main&&M.at(x,z+dir)===M.main);
}
function stDoorOne(M,b){
 if(!M.primary)return false;const a=b.size/2;
 for(let u=0;u<b.size;u++)if([[b.x-a+u,b.z-a-1],[b.x-a+u,b.z+a],[b.x-a-1,b.z-a+u],[b.x+a,b.z-a+u]].some(([x,z])=>M.one(x,z)===M.primary))return true;return false;
}
function stGateRoute(g,t,plan,M=stTownBase(g,t)){
 const [a,b]=plan.gates||[];if(!a||!b||!M.main)return false;
 const h=a.z===b.z,x=(a.x+b.x)/2,z=(a.z+b.z)/2,across=h?x:z,along=Math.floor(h?z:x);
 if(Math.abs(a.x-b.x)+Math.abs(a.z-b.z)!==1||!Number.isInteger(across))return false;
 for(let v=-2;v<=3;v++)if((h?M.at(across,along+v):M.at(along+v,across))!==M.main)return false;
 return true;
}
function stCitySafe(g,t,points,kind,base=stTownBase(g,t)){
 if(t.id||!points.length)return true;
 const blocks=points.map(p=>({...p,size:Me[kind].size,kind})),all=g.towns[t.id].filter(b=>b.hp>0),h=t.home;
 // Field fort/FOB placement farther than the home graph is checked against its own muster point by fy().
 if(blocks.every(b=>Math.max(Math.abs(b.x-h.x),Math.abs(b.z-h.z))>=stTownRange-3))return false;
 const after=(kind==='gate'||kind==='farm')?base:stTownLayout(g,t,blocks);
 if(base.main&&!after.main||base.primary&&!after.primary||base.lanes.some((v,i)=>v&&!after.lanes[i]))return false;
 if(stWideKind(kind)&&!blocks.every(b=>stDoorWide(after,b)))return false;
 if(!['gate','wall','palisade'].includes(kind)&&!blocks.every(b=>stDoorOne(after,b)))return false;
 const gates=all.filter(b=>b.kind==='gate');
 for(const a of gates)for(const b of gates)if(a.id<b.id&&Math.abs(a.x-b.x)+Math.abs(a.z-b.z)===1){
  if(stGateRoute(g,t,{gates:[a,b]},base)&&!stGateRoute(g,t,{gates:[a,b]},after))return false;
 }
 for(const b of all){
  if(Math.abs(b.x-h.x)>stTownRange-4||Math.abs(b.z-h.z)>stTownRange-4)continue;
  if(stWideKind(b.kind)&&stDoorWide(base,b)&&!stDoorWide(after,b))return false;
  if(!['wall','palisade','gate','farm'].includes(b.kind)&&stDoorOne(base,b)&&!stDoorOne(after,b))return false;
 }
 for(const u of g.armies[t.id])if(u.hp>0&&!u.manual&&!u.post&&!u.climb&&/^(patrol|watch|relief)/.test(u.squad??'')&&blocks.some(b=>Math.abs(b.x-u.x)<b.size/2+6&&Math.abs(b.z-u.z)<b.size/2+6)){
  if(base.primary&&base.one(u.x,u.z)===base.primary&&after.one(u.x,u.z)!==after.primary)return false;
  if(base.main&&base.tags(u).has(base.main)&&!after.tags(u).has(after.main))return false;
 }
 return true;
}

function stPatrolPoint(g,t,p,u){
 if(t.id||!p||!u||Math.abs(p.x-t.home.x)>20||Math.abs(p.z-t.home.z)>20||Math.abs(u.x-t.home.x)>20||Math.abs(u.z-t.home.z)>20)return p;
 const map=stTownBase(g,t),component=map.tags(u);
 if(!component.size)return p; // Old blocked saves keep engine routing; never teleport or seize manual orders.
 const near=q=>[...map.tags(q)].some(id=>component.has(id));
 const r=g.nav.region(u,t.id);
 return (r&&g.nav.open(p,t.id,5,q=>g.nav.watchSpace(q,t.id)&&g.nav.region(q,t.id)===r&&near(q)))||p;
}
// Player Steward: pick a connected frontier edge and keep a real two-cell route through it.
// Derived cache only (not part of the save); update after terrain/foundation changes.
// Threat planning uses actual traversable terrain, configured opposing starts, and sighted
// combat forces. Unseen moving units/fort HP/queues never contribute to prioritization.
const stThreatCache=new WeakMap();
function stExposure(g,t,home){
 const last=stThreatCache.get(t);
 if(last?.g===g&&last.tick===g.ticks&&last.v===g.version)return last.q;
 const W=roadW,H=g.height,N=W*H,D=1e4,queue=new Int32Array(N);
 const geo=new Uint8Array(N),open=new Uint8Array(N),threat=new Float32Array(N),nx=new Float32Array(N),nz=new Float32Array(N);
 // Keep one terrain-only field for strategic approach shape; actual paths include friendly defense.
 const hostile=g.teams.filter(e=>!e.out&&g.hostile(t.id,e.id));
 for(let j=0;j<N;j++){
  if(g.grid[j]===1||g.grid[j]===3)continue;
  geo[j]=1;
  const b=g.nav.occ[j];
  if(!b||b.kind==='farm'||b.hp<=0||b.kind==='gate'&&hostile.some(e=>g.nav.friendly(b.team,e.id)))open[j]=1;
 }
 const root=(p,r=2)=>{
  const found=[],x0=Math.floor(p.x),z0=Math.floor(p.z);
  for(let z=z0-r;z<=z0+r;z++)for(let x=x0-r;x<=x0+r;x++)if(x>=0&&x<W&&z>=0&&z<H){
   const j=x+z*W;if(geo[j]&&(x-x0)**2+(z-z0)**2<=r*r)found.push(j);
  }
  return found;
 };
 const bfs=(pass,starts,bounds=null,changed=null)=>{
  const d=new Int16Array(N);d.fill(D);let r=0,w=0;
  for(const j of starts)if(pass[j]&&!changed?.has(j)&&d[j]===D){d[j]=0;queue[w++]=j;}
  const put=(j,k)=>{if(d[j]===D&&pass[j]&&!changed?.has(j)){d[j]=k;queue[w++]=j;}};
  const [x0,x1,z0,z1]=bounds||[0,W-1,0,H-1];
  for(;r<w;r++){
   const j=queue[r],x=j%W,z=(j-x)/W,k=d[j]+1;
   if(x>x0)put(j-1,k);if(x<x1)put(j+1,k);if(z>z0)put(j-W,k);if(z<z1)put(j+W,k);
  }
  return d;
 };
 const focus=[home,...g.towns[t.id].filter(b=>b.hp>0&&b.done&&!b.site&&['market','mill','barracks','stable','range','workshop'].includes(b.kind)&&$(b,home)<17**2)];
 const targets=[];
 for(const b of focus){
  const f=b.size/2;
  for(let u=-f+.5;u<f;u++)for(const p of [{x:b.x+u,z:b.z-f-.5},{x:b.x+u,z:b.z+f+.5},{x:b.x-f-.5,z:b.z+u},{x:b.x+f+.5,z:b.z+u}])if(gi(p.x,p.z,H)&&open[Le(p.x,p.z)])targets.push(Le(p.x,p.z));
 }
 const geoTown=bfs(geo,root(home));
 const sx=Math.round(home.x),sz=Math.round(home.z);
 const x0=Math.max(0,sx-39),x1=Math.min(W-1,sx+39),z0=Math.max(0,sz-39),z1=Math.min(H-1,sz+39),box=[x0,x1,z0,z1];
 const local=bfs(open,targets,box);
 const sources=g.teams.filter(e=>e.id!==t.id&&!e.out&&g.hostile(t.id,e.id)).map(e=>({p:e.home,w:1,local:false}));
 const sightings=new Map();
 g.nearby(home,42,b=>{
  if(b.hp<=0||b.type!=='unit'||b.kind==='villager'||b.post||!g.hostile(t.id,b.team)||!g.seen(b)||$(home,b)<11**2)return;
  const key=Math.floor(b.x/8)+':'+Math.floor(b.z/8);
  const q=sightings.get(key)||{p:b,n:0};q.n++;sightings.set(key,q);
 },true);
 for(const q of [...sightings.values()].sort((a,b)=>b.n-a.n).slice(0,4))if(q.n>=2)sources.push({p:q.p,w:Math.min(.65,.2+q.n*.07),local:true});
 const seeds=[],cost=new Int16Array(N).fill(D);
 for(const s of sources){
  const from=bfs(geo,root(s.p,3)),best=from[Le(home.x,home.z)];
  if(best===D)continue;
  const w=s.w*Math.min(1,48/(best+12))**.55;
  for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
   const j=x+z*W;
   if(!geo[j]||from[j]===D||geoTown[j]===D)continue;
   if(!s.local||from[j]<=32)cost[j]=Math.min(cost[j],from[j]+(s.local?8:0));
   const detour=from[j]+geoTown[j]-Math.max(0,best-2),r=Math.hypot(x+.5-home.x,z+.5-home.z);
   if(detour>23||r<8||from[j]>best-4)continue;
   // Tactical units that are mostly inside the prospective ring shouldn't turn the whole city around.
   if(s.local&&r>Math.sqrt($(home,s.p))+3)continue;
   const a=w*Math.exp(-Math.max(0,detour)/7);
   const off=(a1,b1)=>Math.max(0,from[a1]<D?from[j]-from[a1]:0)-Math.max(0,from[b1]<D?from[j]-from[b1]:0);
   threat[j]+=a;nx[j]+=a*off(x>0?j-1:j,x<W-1?j+1:j);nz[j]+=a*off(z>0?j-W:j,z<H-1?j+W:j);
  }
  if(s.local){
   for(const j of root(s.p,2).filter(j=>local[j]!==D).slice(0,4))seeds.push({j,w:w*.2});
  }
 }
 // Only count hostile approaches that still reach actual city assets. Sample inner ingress
 // points rather than map edges; coastlines cannot outvote a traversable road.
 for(let z=z0+2;z<=z1-2;z+=2)for(let x=x0+2;x<=x1-2;x+=2){
  const j=x+z*W,r=Math.hypot(x+.5-home.x,z+.5-home.z);
  if(r<27||r>31||local[j]===D||threat[j]<.04)continue;
  seeds.push({j,w:threat[j]});
 }
 const line=plan=>{
  let crossing=0,exposed=0,unbuilt=0;
  const cells=new Set();
  const axis=plan.rot%2,n=axis?nx:nz;
  const s=Math.sign(axis?plan.x-home.x:plan.z-home.z);
  for(const c of plan.cells){
   const j=Le(c.x,c.z);if(!geo[j])continue;
   cells.add(j);
   const f=Math.max(0,-n[j]*s);
   crossing+=f;if(open[j])exposed+=f;if(!c.o)unbuilt++;
  }
  return {cells,crossing,exposed,unbuilt};
 };
 const value=(cells,a=local)=>{
  if(!seeds.length||!cells.size)return 0;
  const b=bfs(open,targets,box,cells);let relief=0;
  for(const {j,w} of seeds)if(a[j]!==D&&b[j]>a[j])relief+=w*Math.min(18,b[j]-a[j]);
  return relief;
 };
 // Check an independent ring of plausible ingress points. A partial wall that
 // eventually creates a detour still qualifies. A plan whose completed footprint
 // cannot add even a four-tile detour to a credible route does not.
 const guardRing=[];
 for(let z=z0+1;z<z1;z++)for(let x=x0+1;x<x1;x++){
  const j=x+z*W,dd=Math.hypot(x+.5-home.x,z+.5-home.z);
  if(dd>=19&&dd<=25&&local[j]!==D&&cost[j]!==D)guardRing.push(j);
 }
 const closure=(cells=new Set())=>cells.size?bfs(open,targets,box,cells):local;
 const credible=(cells,prior=new Set(),old=closure(prior))=>{
  if(!guardRing.length)return false;
  const minimum=guardRing.reduce((n,j)=>Math.min(n,cost[j]+old[j]),D);
  if(minimum>=D)return false;
  const merged=new Set([...prior,...cells]),next=closure(merged);
  let count=0;
  for(const j of guardRing)if(old[j]!==D&&cost[j]+old[j]<=minimum+12&&next[j]-old[j]>=4&&++count>=2)return true;
  return false;
 };
 const q={line,value,closure,credible,threat,nx,nz,local,seeds};stThreatCache.set(t,{g,tick:g.ticks,v:g.version,q});return q;
}

// Player Steward: pick a connected frontier edge and keep a real two-cell route through it.
// Derived cache only (not part of the save); update after terrain/foundation changes.
const stFrontCache=new WeakMap();
function stFrontPlan(g,t){
 const cached=stFrontCache.get(t);
 if(cached?.g===g&&cached.version===g.version&&cached.tick===g.ticks)return cached.plan;
 const hall=g.get(t.hall),home=hall?.hp>0?hall:t.home, live=g.towns[t.id].filter(b=>b.hp>0);
 const gates=live.filter(b=>b.kind==='gate'),forts=live.filter(b=>b.done&&['tower','keep'].includes(b.kind));
 const risk=stExposure(g,t,home);
 // Infer committed two-bay projects from the actual footprint. Foundations are commitments
 // too. No save metadata, hidden timer, or duplicate project is needed.
 const committed=[];
 for(const a of gates)for(const b of gates)if(a.id<b.id&&a.rot%2===b.rot%2&&
   (a.rot%2?a.x===b.x&&Math.abs(a.z-b.z)===1:a.z===b.z&&Math.abs(a.x-b.x)===1)&&
   $(a,home)<32**2&&$(b,home)<32**2){
  if(committed.some(q=>q.ids.has(a.id)||q.ids.has(b.id)))continue;
  committed.push({x:(a.x+b.x)/2,z:(a.z+b.z)/2,rot:a.rot,ids:new Set([a.id,b.id]),done:a.done&&b.done});
 }
 const usefulRail=q=>{
  const axis=q.rot%2;
  let built=0,anchors=0;
  for(const n of [-1,1])for(let d=1.5;d<=4.5;d++){
   const x=q.x+(axis?0:n*d),z=q.z+(axis?n*d:0);
   if(!gi(x,z,g.height))break;
   const j=Le(x,z),b=g.nav.occ[j];
   if(g.grid[j]===1||g.grid[j]===3){anchors++;break;}
   if(!b||b.team!==t.id||!b.done||b.kind==='farm'||b.kind==='gate')break;
   built++;
  }
  return built>=3||built>=1&&anchors>0;
 };
 const sameFace=(a,b)=>{
  const k=a.rot%2;if(k!==b.rot%2)return false;
  return k?Math.sign(a.x-home.x)===Math.sign(b.x-home.x):Math.sign(a.z-home.z)===Math.sign(b.z-home.z);
 };
 const overlap=(a,b)=>sameFace(a,b)&&Math.abs(a.x-b.x)<18&&Math.abs(a.z-b.z)<18;
 const rows=[],used=new Set(),lineKinds=['house','wall','palisade','gate','tower','keep'];
 const danger=[];
 g.nearby(home,43,b=>{
  if(b.hp>0&&g.hostile(t.id,b.team)&&g.seen(b)&&(b.type==='unit'&&!b.post&&b.kind!=='villager'||b.type==='building'&&b.done&&Me[b.kind].range))danger.push(b);
 },true);
 const offer=(x,z,rot)=>{
  const axis=rot%2, key=x+':'+z+':'+axis;if(used.has(key))return;used.add(key);
  if(x<2||x>=roadW-2||z<2||z>=g.height-2)return;
  const dx=axis?0:1,dz=axis?1:0,nx=axis?1:0,nz=axis?0:1;
  const p=(k)=>{
   const q={x:x+(k+.5)*dx,z:z+(k+.5)*dz,rot,k,door:k===-1||k===0};
   if(q.x<.5||q.x>roadW-.5||q.z<.5||q.z>g.height-.5)return null;
   const j=Le(q.x,q.z),o=g.nav.occ[j],owned=o?.team===t.id&&o.hp>0;
   if(q.door){
    if((o&&!(owned&&o.kind==='gate'&&o.rot%2===axis))||(!o&&g.placeIssue(t,'gate',q.x,q.z,0,true)))return null;
   }else if(o?!(owned&&o.kind!=='farm'||o.type==='node'):g.grid[j]!==3&&g.grid[j]!==1&&g.placeIssue(t,'palisade',q.x,q.z,0,true))return null;
   return {...q,o,reuse:owned&&o.kind==='house',terrain:o?.type==='node'||!o&&(g.grid[j]===3||g.grid[j]===1)};
  };
  const pair=[p(-1),p(0)];if(pair.some(q=>!q))return;
  if(danger.some(b=>$(b,{x,z})<9**2))return;
  // Local straight squeeze gate must fit engines, independently of the longer connected route check.
  const near={x:x-3*nx,z:z-3*nz},far={x:x+3*nx,z:z+3*nz};
  if(!g.nav.wide(near,far,t.id,.85))return;
  const wings=[[],[]];
  for(let side=0;side<2;side++)for(let j=1;j<=14;j++){
   const q=p(side?j:-1-j);if(!q)break;wings[side].push(q);
   if(q.terrain)break; // End against a tree/cliff; don't fragment construction on its far side.
  }
  const existing=pair.filter(q=>q.o).length;
  if(wings.some(w=>w.length<2)&&!existing)return;
  const inherited=existing===2;
  if(!inherited&&(committed.length>=2||committed.some(q=>!q.done||!usefulRail(q)||overlap({x,z,rot},q))))return;
  const cells=[...wings[0].slice().reverse(),...pair,...wings[1]], reuse=cells.filter(q=>q.reuse).length;
  const work=cells.filter(q=>q.o&&['wall','palisade'].includes(q.o.kind)).length;
  const coverage=Math.max(0,...forts.map(b=>6-Math.sqrt($(b,{x,z}))*.4));
  const approach=Math.hypot(x-home.x,z-home.z);
  // Beyond the current settlement, building space is not itself a defensive benefit.
  const anchors=wings.filter(w=>w.at(-1)?.terrain||['tower','keep'].includes(w.at(-1)?.o?.kind)).length;
  const P={x,z,rot,gates:pair,wings,cells,reuse,near,far,existing,work,anchors,inherited};
  const scored=risk.line(P);
  if(scored.crossing<.46||scored.exposed<.14||!scored.unbuilt)return;
  const heading=rot%2?Math.sign(x-home.x):Math.sign(z-home.z);
  P.face=(rot%2)*2+(heading===1?1:0);
  P.pressure=p=>Math.max(0,-(rot%2?risk.nx:risk.nz)[Le(p.x,p.z)]*heading);
  const direction=scored.crossing;
  // Prior work / natural anchors prefer continuity *only* on a threatened approach.
  P.rank=scored.exposed*5+direction*.8+Math.min(5,work)*.55+existing*1.6+
     Math.min(5,reuse)*.6+anchors*1.8+coverage*.32-Math.abs(approach-15)*.34-scored.unbuilt*.08;
  rows.push({...P,scored});
 };
 // A pre-existing bay may extend into an empty adjacent cell. Never replace an old wall or gate.
 for(const b of gates)if($(home,b)<34**2)for(const off of [-.5,.5]){
  const axis=b.rot%2;offer(b.x+(axis?0:off),b.z+(axis?off:0),b.rot);
 }
 for(const [axis,sign] of [[0,-1],[0,1],[1,-1],[1,1]]){
  const rot=axis?(sign<0?1:3):(sign<0?0:2);
  for(const depth of [11.5,14.5,17.5,20.5,23.5])for(const offset of [0,-3,3,-6,6,-9,9,-12,12]){
   const x=axis?tn(home.x+depth*sign,1):Math.round(home.x)+offset;
   const z=axis?Math.round(home.z)+offset:tn(home.z+depth*sign,1);
   offer(x,z,rot);
  }
 }
 // Evaluate the best shape on every threatened face, not 20 near-identical slices of one.
 rows.sort((a,b)=>b.rank-a.rank||a.x-b.x||a.z-b.z);
 const frontCount=[0,0,0,0],short=[];
 for(const p of rows){
  if(frontCount[p.face]>=5||!stGateRoute(g,t,p))continue;
  frontCount[p.face]++;
  p.relief=risk.value(p.scored.cells);
  p.utility=p.rank+p.relief*2.2;
  // A second gate must buy independent residual route coverage after the existing
  // barrier is already in the path model. A corner screen with no measurable
  // obstruction may extend an existing rail, but it does not buy a fresh gate.
  if(!p.inherited&&committed.length&&p.relief<Math.max(12,p.scored.exposed*1.4))continue;
  short.push(p);
 }
 short.sort((a,b)=>b.utility-a.utility||b.rank-a.rank);
 const primary=short.find(p=>p.inherited);
 const likely=primary?.scored.cells||new Set(),afterPrimary=risk.closure(likely);
 for(let j=short.length-1;j>=0;j--){
  const p=short[j];
  // Existing useful work can be finished. A competing new gate or wholly
  // new stand-alone belt must produce a real delimited route impact.
  if(!p.inherited&&!risk.credible(p.scored.cells,likely,afterPrimary))short.splice(j,1);
 }
 const leader=short[0];
 // Finish a still valuable started flood line before walking a builder to a
 // competing site. A completed or newly bypassed front can lose to residual need.
 const retained=short.find(p=>(p.inherited||p.work>=3)&&p.utility>=leader?.utility*.67);
 const plan=retained||leader||null;
 if(plan)plan.alternatives=short.filter(p=>p.face!==plan.face).map(p=>({x:p.x,z:p.z,relief:p.relief,utility:p.utility})).slice(0,3);
 stFrontCache.set(t,{g,version:g.version,tick:g.ticks,plan});
 return plan;
}

function stHouseSpot(g,t,route=null){
 if(t.id||t.age<2||t.policy.army!=='fortify'||!t.orders.army||t.danger>=4)return null;
 const plan=route||stFrontPlan(g,t);if(!plan)return null;
 const axis=plan.rot%2, sz=Me.house.size,rows=[];
 const home=g.get(t.hall)||t.home;
 const inward=Math.sign(axis?home.x-plan.x:home.z-plan.z)||1;
 const houses=g.towns[t.id].filter(b=>b.hp>0&&b.kind==='house');
 const edgeTouch=(a,b)=>{
  const x=Math.abs(a.x-b.x)-sz,z=Math.abs(a.z-b.z)-sz;
  return Math.abs(x)<.01&&z<-.01||Math.abs(z)<.01&&x<-.01;
 };
 for(const wing of plan.wings)for(let j=0;j+sz<=wing.length;j++){
  const fill=wing.slice(j,j+sz);if(fill.some(q=>q.o||q.terrain))continue;
  // Leave one rail tile either side of the two bays. The housed edge grows along the row.
  if(j<1)continue;
  const middle=fill[Math.floor(sz/2)];
  for(const inset of [0,1]){
   const p={x:tn(middle.x+(axis?inward*inset:0),sz),z:tn(middle.z+(axis?0:inward*inset),sz),rot:plan.rot};
   if($(p,home)<11**2||g.placeIssue(t,'house',p.x,p.z,0,true))continue;
   const joins=houses.filter(h=>edgeTouch(p,h)).length;
   // Seed room for the second house so the first one does not consume the only useful segment.
   const neighbors=[-sz,sz].some(a=>{
    const q={x:p.x+(axis?0:a),z:p.z+(axis?a:0)};
    if(g.placeIssue(t,'house',q.x,q.z,0,true))return false;
    return wing.filter(v=>!v.o&&!v.terrain&&Math.abs(q.x-v.x)<sz/2&&Math.abs(q.z-v.z)<sz/2).length===sz;
   });
   if(!joins&&!neighbors)continue;
   rows.push({p,score:joins*24+(neighbors?5:0)-j*.9-inset*1.8});
  }
 }
 rows.sort((a,b)=>b.score-a.score);
 return rows.slice(0,12).find(({p})=>stCitySafe(g,t,[p],'house')&&stGateRoute(g,t,plan,stTownLayout(g,t,[{...p,kind:'house',size:sz}])))?.p??null;
}
// Keep fortification spending discretionary: research reserves plus an economy wood floor
// and enough stone for one Citadel and one Guard Tower, using actual realm prices.
function stFortCanSpend(g,t,kind,count){
 const cost=lcCosts(g,t,kind,count).total;
 if(!il(t,cost,1))return false;
 const free=k=>t.res[k]-(t.bank[k]||0);
 const stone=lcCosts(g,t,'keep').each.stone+lcCosts(g,t,'tower').each.stone;
 return (!cost.stone||free('stone')-cost.stone>=stone)&&
  (!cost.wood||(kind==='house'&&t.cap-t.pop-t.reserved<=5)||free('wood')-cost.wood>=120);
}
function stWallTown(g,t){
 if(t.age<2||t.danger>=10||t.sleep.fortify>g.time||g.time<t.canBuildAt||
   g.workers[t.id].filter(u=>['build','repair'].includes(u.order)).length>=3)return;
 const postpone=s=>{t.sleep.fortify=g.time+s;};
 // Most calls cannot afford any segment; don't calculate a frontier in those calls.
 if(!['house','gate','palisade','wall'].some(k=>stFortCanSpend(g,t,k,1))){postpone(14);return;}
 const plan=stFrontPlan(g,t);
 if(!plan){postpone(28);return;}
 const gates=plan.gates.filter(p=>!p.o), gateBill=lcCosts(g,t,'gate',gates.length).total;
 const free=k=>t.res[k]-(t.bank[k]||0);
 const stoneFloor=lcCosts(g,t,'keep').each.stone+lcCosts(g,t,'tower').each.stone;
 const emergencyHousing=kind=>kind==='house'&&t.cap-t.pop-t.reserved<=5;
 const budget=(kind,n)=>{
  if(!stFortCanSpend(g,t,kind,n))return false;
  if(kind==='gate'||!gates.length||emergencyHousing(kind))return true;
  const bill=lcCosts(g,t,kind,n).total;
  return (!bill.wood||free('wood')-bill.wood>=120+gateBill.wood)&&
   (!bill.stone||free('stone')-bill.stone>=stoneFloor+gateBill.stone);
 };
 const occupied=new Set(g.units.filter(u=>u.hp>0&&!u.post&&!u.climb).map(u=>Le(u.x,u.z)));
 const commission=(kind,points)=>points.length&&budget(kind,points.length)&&
  points.every(p=>!g.placeIssue(t,kind,p.x,p.z,0,true))&&
  stCitySafe(g,t,points,kind)&&
  (kind==='gate'||stGateRoute(g,t,plan,stTownLayout(g,t,points.map(p=>({...p,kind,size:Me[kind].size})))))&&
  !g.build(t,kind,points,[],true);
 const close=(kind,pts,label)=>{
  if(!commission(kind,pts))return false;
  t.canBuildAt=g.time+10;g.log(label,'Shield',pts[0].x,pts[0].z);return true;
 };
 if(t.danger>2){
  const started=plan.gates.some(p=>p.o)||plan.wings.some(w=>w.slice(0,2).some(p=>p.o&&['palisade','wall'].includes(p.o.kind)));
  const crew=g.workers[t.id].some(u=>u.hp>0&&!u.manual&&!u.post&&u.order!=='build'&&u.order!=='repair'&&(t.farmTarget==null||!Mo(g,u))&&$(u,plan)<=14**2);
  let threat=false;
  g.nearby(plan,12,b=>{
   if(b.hp>0&&g.hostile(t.id,b.team)&&g.seen(b)&&$(b,plan)<=12**2)threat=true;
  },true);
  if(started&&crew&&!threat&&close('gate',gates,'Steward completed a sheltered two-tile approach gate.'))return;
  postpone(12);return;
 }
 if(close('gate',gates,'Steward commissioned a two-tile approach gate.'))return;
 // If a gate is not yet affordable, don't spend its stockpile on a wing.
 // Keep the two tiles naturally open for friendly movement while saving for the bays.
 if(plan.gates.some(p=>p.o&&!p.o.done)){postpone(8);return;}
 const workers=g.workers[t.id].length,need=t.cap-t.pop-t.reserved;
 const onEdge=new Set(plan.cells.filter(q=>q.reuse).map(q=>q.o.id));
 const house=workers>=10&&t.cap<t.limit&&(need<=12||onEdge.size<2)?stHouseSpot(g,t,plan):null;
 // A defensible two-house block substitutes for 6 rail tiles. A large inherited population
 // allowance is not a reason to leave a lone cottage disconnected from its intended mate.
 if(house&&close('house',[house],'Steward used a house to connect the perimeter.'))return;
 const reserves=house?[house]:[];
 if(house&&!onEdge.size){
  const sz=Me.house.size,ax=plan.rot%2;
  for(const direction of [-1,1]){
   const q={...house,x:house.x+(ax?0:direction*sz),z:house.z+(ax?direction*sz:0)};
   if(g.placeIssue(t,'house',q.x,q.z,0,true))continue;
   const seats=plan.cells.filter(v=>!v.door&&!v.o&&!v.terrain&&Math.abs(q.x-v.x)<sz/2&&Math.abs(q.z-v.z)<sz/2);
   if(seats.length===sz&&stCitySafe(g,t,[house,q],'house')){reserves.push(q);break;}
  }
 }
 const runs=[];
 for(const wing of plan.wings){
  const free=q=>!q.o&&!q.terrain&&!occupied.has(Le(q.x,q.z))&&
   !reserves.some(h=>Math.abs(q.x-h.x)<Me.house.size/2&&Math.abs(q.z-h.z)<Me.house.size/2);
  // Grow from the reserved gate or connect toward an existing wall/house; never jump past traffic.
  for(let i=0;i<wing.length;i++){
   if(!free(wing[i]))continue;
   const l=wing[i-1],r=wing[i+1];
   if(i!==0&&!l?.o&&!r?.o&&!l?.terrain&&!r?.terrain)continue;
   const dir=l?.o||l?.terrain||i===0?1:-1, run=[];
   for(let k=i;k>=0&&k<wing.length&&run.length<4&&free(wing[k]);k+=dir)run.push(wing[k]);
   if(run.length)runs.push({run,rank:(l?.o?2.5:0)+(r?.o?2.5:0)+(run.length>1?1:0)-i*.18+
      run.reduce((a,p)=>a+(plan.pressure?.(p)||0),0)*7});
  }
 }
 runs.sort((a,b)=>b.rank-a.rank);
 for(const kind of ['palisade','wall'])for(const {run} of runs)for(const n of [4,2,1]){
  if(close(kind,run.slice(0,n),kind==='palisade'?'Steward extended the palisade with surplus wood.':'Steward extended the wall with surplus stone.'))return;
 }
 postpone(15);
}
// Emergency economy bypasses only the research bank; ordinary affordability/cap/danger/queue rules continue to apply.
function stOpeningWorker(g,t,hall,workers){
 if(t.id||t.age!==1||g.time>150||!t.orders.economy||t.danger>0)return false;
 const goal=Math.min(14,t.minVillagers||14);
 if(workers.length>=goal||!hall?.done||hall.hp<=0||hall.queue.length||hall.wait>g.time)return false;
 if(t.orders.research&&(g.lcPrompt||lcSite(g,t,2)||Ac(t,GA[2].cost)))return false;
 if(t.res.food<g.unitCost(t,"villager").food+Math.ceil(Os(t,workers.length)/4))return false;
 return !g.trainIssue(hall,"villager");
}
function stWorkerRecovery(g,t){
 if(t.id||g.workers[t.id].length>=3||t.danger>=4)return false;
 const hall=g.get(t.hall);
 return !!(hall?.done&&hall.hp>0&&!hall.queue.length&&!(hall.wait>g.time)&&!g.trainIssue(hall,'villager'));
}

// Player Steward only: reuse reachable food districts, and grow from defended side streets.
function stDistrict(g,t){
 const home=g.get(t.hall)||t.home;
 const live=g.towns[t.id].filter(b=>b.hp>0);
 const near=(p,r)=>$(home,p)<=r*r;
 const forts=live.filter(b=>b.done&&(b.kind==='tower'||b.kind==='keep')&&near(b,38)&&b.hp>=b.max*.45&&
   (b.site==null||!g.sites?.[-b.site-1]?.contested));
 const enemies=[];
 g.nearby(home,51,b=>{
  if(b.hp>0&&b.kind!=='villager'&&g.hostile(b.team,t.id)&&g.seen(b)&&
    (b.type==='unit'&&!b.post||b.type==='building'&&b.done&&Me[b.kind].range))enemies.push(b);
 },true);
 const zone=p=>{
  let risk=0;
  for(const u of enemies){
   const d=$(u,p);
   if(d<(u.type==='unit'?9:12)**2)return Infinity;
   if(d<17**2)risk+=.7;
  }
  return risk;
 };
 const regions=new Set();
 const w=(home.size??6)/2;
 for(const o of [-2,-1,0,1,2])for(const j of [-1,1])for(const q of [{x:home.x+o,z:home.z+j*(w+.58)},{x:home.x+j*(w+.58),z:home.z+o}]){
  if(!g.nav.fits(q.x,q.z,t.id,.43))continue;
  const r=g.nav.region(q,t.id);if(r)regions.add(r);
 }
 const working=new Set(g.workers[t.id].filter(u=>u.hp>0&&!u.post&&!u.manual).map(u=>g.nav.region(u,t.id)).filter(Boolean));
 for(const cut of [...regions])if(!working.has(cut))regions.delete(cut);
 if(!regions.size)for(const r of working)regions.add(r);
 const reached=q=>regions.has(g.nav.region(q,t.id));
 const family=k=>stArmyKind(k)?'army':k==='market'||k==='smith'?'trade':k==='house'?'homes':null;
 const peers=k=>live.filter(b=>family(k)&&family(b.kind)===family(k)&&!b.forward&&near(b,29));
 const riskStock=forts.filter(f=>f.site!=null);
 const protectedBy=p=>forts.reduce((best,f)=>Math.max(best,Math.max(0,1-Math.sqrt($(p,f))/16)*(f.site!=null?9:6)),0);
 const anchorScore=(p,k)=>{
  const f=family(k);if(!f)return 0;
  const group=peers(k); if(!group.length){
   // Seed the trading block near the Hall, behind friendly cover, away from the main barracks door.
   return (f==='trade'?10-Math.abs(Math.sqrt($(p,home))-10)*.9:0)+protectedBy(p)*.6;
  }
  let best=-Infinity,count=0;
  for(const b of group){
   const h=(Me[k].size+b.size)/2,dx=Math.abs(p.x-b.x),dz=Math.abs(p.z-b.z);
   const gap=Math.max(dx,dz)-h,off=Math.min(dx,dz),target=f==='army'?2:1;
   // Same block or row, not a general attraction to an overcrowded central point.
   const weight=f==='trade'&&b.kind!==k?1.4:1;
   best=Math.max(best,weight*(28-2.9*Math.abs(gap-target)-1.05*off));
   if(Math.max(dx,dz)<=h+3&&off<=h)count++;
  }
  return Math.max(-26,best)+Math.min(3,count)*2;
 };
 const hallGap=(p,size,pad)=>Math.max(Math.abs(home.x-p.x),Math.abs(home.z-p.z))<(home.size??6)/2+size/2+pad;
 // Protect the route to each nearby strongpoint without making a single fixed planning corridor mandatory.
 const street=(p,size)=>forts.some(f=>{
  const dx=f.x-home.x,dz=f.z-home.z,d=Math.hypot(dx,dz);
  if(d<13)return false;
  const along=((p.x-home.x)*dx+(p.z-home.z)*dz)/d;
  const across=Math.abs((p.x-home.x)*dz-(p.z-home.z)*dx)/d;
  return along>4&&along<d+1&&across<size*.55+1.45;
 });
 const sp=(p,kind,size=Me[kind].size)=>{
  if(!regions.size||!Number.isFinite(zone(p))||hallGap(p,size,stWideKind(kind)||Me[kind].lcIndex!=null?2:1))return false;
  if(street(p,size))return false;
  return !live.some(b=>{
   if(b.kind==='wall'||b.kind==='palisade'||b.kind==='farm')return false;
   const gap=b.kind==='gate'?2:Me[b.kind].lcIndex!=null||stWideKind(kind)||stWideKind(b.kind)?2:kind==='farm'?0.5:1;
   return Math.abs(p.x-b.x)<(size+b.size)/2+gap&&Math.abs(p.z-b.z)<(size+b.size)/2+gap;
  });
 };
 const doorFor=(p,kind,gap=.63)=>{
  const v=Me[kind].size/2+gap;
  return [{x:p.x,z:p.z+v,rot:0},{x:p.x,z:p.z-v,rot:2},{x:p.x+v,z:p.z},{x:p.x-v,z:p.z}];
 };
 const safeSide=(p,kind)=>{
  for(const q of doorFor(p,kind)){
   if(!reached(q)||!g.nav.fits(q.x,q.z,t.id,.44))continue;
   if(!stWideKind(kind))return q;
   if(q.rot==null)continue;
   const shape={...p,size:Me[kind].size,rot:q.rot};
   if(stDoorWide(stTownBase(g,t),shape))return q;
  }
  return null;
 };
 const ring=(m,limit=8)=>{
  const tiles=[],seen=new Set();
  for(const dx of [-4.5,0,4.5])for(const dz of [-4.5,0,4.5]){
   if(!dx&&!dz)continue;
   const p={x:tn(m.x+dx,4),z:tn(m.z+dz,4),rot:t.home.sign>0?0:2};
   const key=Le(p.x,p.z),d=$(p,m);
   if(seen.has(key)||d<15||d>49||!sp(p,'farm')||g.placeIssue(t,'farm',p.x,p.z,0,true)||!safeSide(p,'farm'))continue;
   seen.add(key);
   const mid={x:p.x+(m.x-p.x)*.36,z:p.z+(m.z-p.z)*.36};
   const drop=doorFor(m,'mill').filter(q=>reached(q)&&g.nav.wide(mid,q,t.id,.31));
   if(drop.length)tiles.push({p,walk:Math.min(...drop.map(q=>$(q,p)))});
  }
  return tiles.sort((a,b)=>a.walk-b.walk||a.p.x-b.p.x||a.p.z-b.p.z).slice(0,limit);
 };
 const candidates=(kind)=>{
  const size=Me[kind].size,out=[],used=new Set();
  const limit=t.age===1?22:35;
  const scan=(p,r,step)=>{
   for(let dx=-r;dx<=r;dx+=step)for(let dz=-r;dz<=r;dz+=step){
    const a={x:tn(p.x+dx,size),z:tn(p.z+dz,size),rot:t.home.sign>0?0:2};
    // Check bounds before flattening coordinates.
    if(a.x<size/2||a.z<size/2||a.x+size/2>roadW||a.z+size/2>g.height)continue;
    const key=Le(a.x,a.z),d=Math.sqrt($(a,home));
    if(used.has(key))continue;used.add(key);
    if(d>limit||t.danger>=4&&d>14||!sp(a,kind)||g.placeIssue(t,kind,a.x,a.z,0,true))continue;
    let score=-zone(a)*4-.28*Math.abs(d-(kind==='mill'?16:14));
    let cover=0;
    for(const f of forts){
     const q=Math.sqrt($(f,a));
     if(q<13)cover=Math.max(cover,(f.site!=null?14:8)-q*.47);
    }
    score+=cover;
    if(d>21&&cover<=0)continue;
    const density=live.filter(b=>b.kind!=='farm'&&b.kind!=='wall'&&b.kind!=='palisade'&&$(a,b)<8**2).length;
    score-=(family(kind)?0.5:1.6)*density;score+=anchorScore(a,kind);
    if(kind==='mill'||kind==='camp'||kind==='mine')score-=.45*Math.max(0,d-14);
    if(kind==='camp'||kind==='mine'){
     const res=kind==='camp'?['wood']:['gold','stone'];
     let nearRes=Infinity;
     for(const key of res)for(const n of deposits[key])nearRes=Math.min(nearRes,$(n,a));
     if(!Number.isFinite(nearRes))score-=12;
     else score+=Math.max(-18,9-Math.sqrt(nearRes)*1.8);
    }
    out.push({p:a,score,cover,d});
   }
  };
  const deposits={};
  if(kind==='camp'||kind==='mine')for(const res of kind==='camp'?['wood']:['gold','stone'])
   deposits[res]=g.byRes[res].filter(n=>n.type==='node'&&n.amount>0&&near(n,48));
  scan(home,19,2);
  for(const b of peers(kind))scan(b,8,1);
  for(const f of forts){
   const dx=home.x-f.x,dz=home.z-f.z,v=Math.hypot(dx,dz)||1;
   if(v>13)scan({x:f.x+dx/v*6,z:f.z+dz/v*6},8,2);
  }
  return out.sort((a,b)=>b.score-a.score||a.d-b.d||a.p.x-b.p.x||a.p.z-b.p.z);
 };
 return {live,forts,zone,sp,ring,candidates,safeSide};
}
function stFarmPlot(g,t,ctx){
 const mills=ctx.live.filter(m=>m.kind==='mill'&&m.done&&Number.isFinite(ctx.zone(m)));
 const plots=[];
 for(const m of mills)for(const q of ctx.ring(m)){
  // Do not send the farm traffic into the nearest reported threat.
  plots.push({p:q.p,score:q.walk+ctx.zone(q.p)*14+$(m,t.home)*.002});
 }
 return plots.sort((a,b)=>a.score-b.score)[0]?.p??null;
}
function stDistrictSpot(g,t,kind,ctx=stDistrict(g,t)){
 if(kind==='farm')return stFarmPlot(g,t,ctx);
 const candidates=[];
 const reserve=kind==='mill'?[]:ctx.live.filter(b=>b.kind==='mill').flatMap(b=>ctx.ring(b,5).map(q=>q.p));
 for(const row of ctx.candidates(kind).slice(0,52)){
  const p=row.p;
  const gap=Me[kind].size/2+Me.farm.size/2;
  if(reserve.some(q=>Math.abs(q.x-p.x)<gap&&Math.abs(q.z-p.z)<gap))continue;
  const door=ctx.safeSide(p,kind);if(!door)continue;
  if(door.rot!=null)p.rot=door.rot;
  if(kind==='mill'){
   if(ctx.live.some(b=>b.kind==='mill'&&$(b,p)<13**2))continue;
   const tiles=ctx.ring(p);
   if(tiles.length<3)continue;
   const old=ctx.live.filter(b=>b.kind==='farm'&&$(p,b)<=49&&!ctx.live.some(m=>m.kind==='mill'&&m.done&&$(m,b)<=49)).length;
   row.score+=tiles.length*2+Math.min(old,3)*2;
  }
  candidates.push(row);
 }
 candidates.sort((a,b)=>b.score-a.score||a.d-b.d);
 for(const row of candidates.slice(0,18)){
  if(stCitySafe(g,t,[row.p],kind))return row.p;
  if(stWideKind(kind)){const q={...row.p,rot:row.p.rot===2?0:2};if(stCitySafe(g,t,[q],kind))return q;}
 }
 return null;
}
// Last resort for a paid age choice: denser search, not relaxed clearance or hostile siting.
function stCivicOverflow(g,t,kind){
 const ctx=stDistrict(g,t),half=Me[kind].size/2,rows=[],home=g.get(t.hall)||t.home;
 for(let z=-18;z<=18;z++)for(let x=-18;x<=18;x++){
  if(x*x+z*z>18**2)continue;
  const p={x:tn(home.x+x,half*2),z:tn(home.z+z,half*2),rot:t.home.sign>0?0:2};
  if(g.placeIssue(t,kind,p.x,p.z,0,true)||!ctx.sp(p,kind)||!ctx.safeSide(p,kind))continue;
  rows.push({p,score:ctx.zone(p)*10+Math.abs(Math.hypot(x,z)-13)});
 }
 rows.sort((a,b)=>a.score-b.score);
 for(const {p} of rows.slice(0,18))if(stCitySafe(g,t,[p],kind))return p;
 return null;
}
// A destroyed mill does not cancel the surviving farm district. When gathering is safe again,
// consider a single replacement serving 2+ completed orphan fields before claiming new land.
function stRecoverMill(g,t,farms,built){
 if(!t.farmTarget||farms.length<2||t.danger>0||t.canBuildAt>g.time||t.sleep.mill>g.time||g.time%6!==0||
   t.res.wood<(t.bank.wood||0)+lcCosts(g,t,'mill').each.wood+Me.house.cost.wood||
   built.some(b=>b.kind==='mill'&&!b.done&&b.hp>0))return false;
 const mills=built.filter(b=>b.kind==='mill'&&b.done&&b.hp>0);
 const orphans=farms.filter(b=>b.done&&!mills.some(m=>$(b,m)<=49));
 if(orphans.length<2)return false;
 const ctx=stDistrict(g,t),pts=new Map(),sz=Me.mill.size;
 for(const f of orphans)for(const a of [-4.5,0,4.5])for(const b of [-4.5,0,4.5]){
  if(!a&&!b)continue;const p={x:tn(f.x+a,sz),z:tn(f.z+b,sz),rot:t.home.sign>0?0:2};
  if($(p,t.home)>35**2||g.placeIssue(t,'mill',p.x,p.z,0,true)||!ctx.sp(p,'mill')||!ctx.safeSide(p,'mill')||ctx.zone(p)>0)continue;
  const n=orphans.filter(f=>$(f,p)<=49).length;if(n<2)continue;pts.set(Le(p.x,p.z),{p,n});
 }
 for(const {p} of [...pts.values()].sort((a,b)=>b.n-a.n||$(a.p,t.home)-$(b.p,t.home)).slice(0,6))if(stCitySafe(g,t,[p],'mill')&&ld(g,t,'mill',1,p))return true;
 return false;
}

function stFarmExpand(g,t,goal){
 const built=g.towns[t.id],farms=built.filter(b=>b.kind==='farm'&&b.hp>0);
 if(stRecoverMill(g,t,farms,built))return true;
 if(t.canBuildAt>g.time||t.danger>=4||farms.length>=goal||farms.some(b=>!b.done)||built.some(b=>b.kind==='mill'&&b.hp>0&&!b.done))return false;
 if(t.farmTarget!=null&&Ru(g,t))return false;
 const ctx=stDistrict(g,t),plot=stFarmPlot(g,t,ctx),kind=plot?'farm':'mill';
 if((t.sleep[kind]||0)>g.time)return false;
 if(kind==='mill'){
  // Only finance a new district if we can still fund its first field and a cottage.
  const wood=lcCosts(g,t,'mill').each.wood+lcCosts(g,t,'farm').each.wood+Me.house.cost.wood+(t.bank.wood||0);
  if(t.res.wood<wood)return false;
 }
 if(!ld(g,t,kind,t.farmTarget!=null?1:.65,plot))return false;
 if(kind==='farm'&&t.farmTarget!=null)t.nextFarm=g.time+30;
 return true;
}

  function py(i, e, t, aim) {
    const district=!e.id&&!aim&&['farm','mill','camp','mine','market','house','smith','range','stable','abbey','workshop','keep','barracks','tower','lookout'].includes(t);
    if(district){
      const p=stDistrictSpot(i,e,t);if(p||t==='farm'||t==='mill')return p;
      return null;
    }
    const town=e.id?null:stTownBase(i,e);
    let n = Me[t].size, s = e.home.sign, r = { farm: [-7, 5], camp: [-11.5, 4.5], mine: [9.5, 9.5], house: [-2.5, 7.5], smith: [2.5, 10.5], range: [5, 7], stable: [-6, 11], market: [-11, 9], abbey: [-3, -8], workshop: [12, 7], keep: [11.5, -10.5], mill: [-7.5, -5.5], barracks: [7, 2], tower: [12.5, -4.5], lookout: [5, -14] }, [o, a] = r[t] || [0, 4], f = { x: tn(aim?.x??(e.home.x + o * s), n), z: tn(aim?.z??(e.home.z + a * s), n) };
    for (let c of [1, 0]) for (let d = 0; d < (c ? 8 : 13); d++) for (let u = -d; u <= d; u++) for (let l = -d; l <= d; l++) {
      if (Math.max(Math.abs(l), Math.abs(u)) !== d) continue;
      let h = { x: f.x + l * s, z: f.z + u * s, rot: s === 1 ? 0 : 2 };
      if (aim&&($(aim,h)>16||$(e.home,h)>13**2)||t === "farm" && Dg(e, h, n) || $(e.home, h) > 18 ** 2 || $(e.home, h) < (n * 0.5 + 4) ** 2 || i.placeIssue(e, t, h.x, h.z, c, true)) continue;
      let p = { x: h.x, z: h.z + s * (n * 0.5 + 0.51) }, A = { x: e.home.x, z: e.home.z + 3.55 * s };
      if (!i.nav.pass(p.x, p.z, e.id) || !i.nav.pass(A.x, A.z, e.id)) continue;
      if(district&&Math.max(Math.abs(h.x-e.home.x),Math.abs(h.z-e.home.z))<8)continue;
      let m = i.nav, x = m.region(A, e.id), b = i.folk[e.id].filter((T) => !T.post && m.region(T, e.id) === x && (Math.abs(T.x - h.x) >= n / 2 || Math.abs(T.z - h.z) >= n / 2)), w = { ...h, kind: t, size: n, team: e.id };
      m.mark(w);
      let y = m.region(A, e.id), g = y && y === m.region(p, e.id) && b.every((T) => m.region(T, e.id) === y);
      if (m.mark(w, true), !!g && (!town || stCitySafe(i,e,[h],t,town))) return h;
    }
    return null;
  }
  function ld(i, e, t, n = 0.28, planned=null) {
    if (i.time < e.sleep[t] || i.time < e.canBuildAt || e.age < Me[t].age || !il(e, lcCosts(i,e,t).each, n) || !i.workers[e.id].some((r) => !r.manual && r.order !== "build" && r.order !== "repair")) return false;
    let s=planned||(t==="house"?stHouseSpot(i,e):null)||py(i,e,t);
    if(!s&&e.id&&e.lc&&t==="keep"&&e.age===3){const q=lcFindSpace(i,e,t);if(q&&(e.id||stCitySafe(i,e,[q],t)))s=q;}
    if(s&&stWorkBuildRisk(i,e,t,{...s,size:Me[t].size})){
      i.stTrace?.("work-risk",t,s.x,s.z);return false;
    }
    return !s || i.build(e, t, [s], [], true) ? (e.sleep[t] = i.time + 25, false) : (e.canBuildAt = i.time + 8, e.id || i.log("Steward commissioned a " + Me[t].name + ".", "Hammer", s.x, s.z), true);
  }
  function my(i, e) {
    if(!e.id&&e.policy.army==="fortify")return stWallTown(i,e);
    if (e.age < 2 || e.sleep.fortify > i.time) return;
    if (Bu(e)) return Fg(i, e);
    if (i.time < e.canBuildAt || !(e.policy.army === "fortify") && (!e.id || e.age < 3 || !i.has(e, "workshop") || e.res.stone < 420)) return;
    let n = e.home.sign, s = { x: e.home.x, z: e.home.z + 3.55 * n }, r = [["gate", [0.5]], ["wall", [-0.5, -1.5, -2.5, -3.5, -4.5]], ["wall", [1.5, 2.5, 3.5, 4.5, 5.5]]];
    if (e.rampart == null) {
      for (let a of [-11.5, -12.5, -10.5, -13.5, -14.5]) if (r.every(([c, d]) => d.every((u) => !i.placeIssue(e, c, e.home.x + u * n, e.home.z + a * n, 0, true)))) {
        e.rampart = a;
        break;
      }
      if (e.rampart == null) {
        e.sleep.fortify = i.time + 45;
        return;
      }
    }
    let o = e.home.z + e.rampart * n;
    for (let [a, f] of r) {
      let c = f.map((u) => ({ x: e.home.x + u * n, z: o, rot: n < 0 ? 2 : 0 })).filter((u) => !i.placeIssue(e, a, u.x, o, 0, true));
      if (!c.length) continue;
      let d = Me[a];
      if (!il(e, lcCosts(i,e,a,c.length).total, 1)) return;
      if (a === "wall") {
        let u = i.nav, l = u.region(s, e.id), h = i.units.filter((x) => !x.post && i.friendly(x.team, e.id) && u.region(x, e.id) === l && !c.some((b) => Le(x.x, x.z) === Le(b.x, b.z))), p = c.map((x) => ({ ...x, team: e.id, kind: a, size: 1 }));
        for (let x of p) u.mark(x);
        let A = u.region(s, e.id), m = A && h.every((x) => u.region(x, e.id) === A);
        for (let x of p) u.mark(x, true);
        if (!m) continue;
      }
      if (!i.build(e, a, c, [], true)) {
        e.canBuildAt = i.time + 10, e.id || i.log(a === "gate" ? "Steward commissioned a gate." : "Steward extended the stone wall.", "Shield", c[0].x, o);
        return;
      }
    }
    e.sleep.fortify = i.time + 65;
  }
// Cycle 04 A: do not dispatch a new automatic economy job directly into
// confirmed fire. Do not displace an existing task or hide future openings.
const stWorkRiskCache=new WeakMap(),stWorkBuilds=new Set(["farm","mill","camp","mine","market","smith"]);
function stWorkRisk(g,t,p){
 if(t.id||!t.orders.economy||!p)return false;
 let cache=stWorkRiskCache.get(g);
 if(!cache||cache.tick!==g.ticks){cache={tick:g.ticks,values:new Map()};stWorkRiskCache.set(g,cache);}
 const key=p.x+":"+p.z+":"+(p.size??0);
 if(cache.values.has(key))return cache.values.get(key);
 let danger=false;
 g.nearby(p,16,a=>{
  if(danger||a.hp<=0||!g.hostile(t.id,a.team)||a.kind==="villager"||!g.seen(a)||
     a.type!=="unit"&&(a.type!=="building"||!a.done))return;
  const st=g.stats(a);if(!(st.damage>0))return;
  const reach=Math.max(3.2,st.range+1.05)+(p.size??0)*.32;
  if($(a,p)>reach*reach)return;
  if(st.range<2&&a.type==="unit"&&!g.nav.accessible(p,t.id,g.nav.region(a,t.id))&&!g.nav.clear(a,p,t.id))return;
  danger=true;
 },true);
 cache.values.set(key,danger);
 return danger;
}
function stWorkBuildRisk(g,t,kind,p){return stWorkBuilds.has(kind)&&stWorkRisk(g,t,p);}
const stNeedsTime=new WeakMap();
function stFeudalNeed(g,t,workers,distribution,ration){
 if(t.id||t.age!==2||!t.orders.economy||t.policy.economy!=="balanced"||t.danger>=4||workers<9||
    t.res.gold<Math.max(380,(t.bank.gold||0)+170)||(stNeedsTime.get(t)??0)>g.time)return null;
 const targets=[["food",Math.max(255,ration*1.35,Math.min(450,t.bank.food||0)),0,Math.ceil(workers*.53)],
                ["wood",Math.max(165,Math.min(245,t.bank.wood||0)),1,Math.ceil(workers*.46)]];
 return targets.filter(([k,floor,j,limit])=>t.res[k]<floor*.78&&distribution[j]<limit)
   .sort((a,b)=>t.res[a[0]]/a[1]-t.res[b[0]]/b[1])[0]??null;
}
function stFeudalShift(g,t,u,choice){
 if(!choice||u.manual||u.post||u.climb||u.rd||u.load||u.returning||u.work>0||u.safeUntil>g.time||
    !(u.order==="idle"||u.order==="gather"&&["gold","stone"].includes(u.resource)))return false;
 const x=g.resource(t,choice[0],u);
 if(!x||stWorkRisk(g,t,x)||!g.command(u,"gather",x,false))return false;
 stNeedsTime.set(t,g.time+8);
 g.stTrace?.("feudal-shift",u.id,choice[0],x.id,{...t.res},{...t.bank});
 return true;
}
  function Ay(i, e) {
    let t = i.towns[e.id], n = i.workers[e.id];
    if(i.options.worldSize&&!i.trial)satStep(i,e)
    const satellite=i.options.worldSize&&satHall(i,e)
    if (e.orders.research && e.age >= 2 && e.age < 4 && e.policy.economy === "balanced" && e.bank.gold && (i.ticks + e.id * 3) % 80 === 0 && i.has(e, "market")) {
      let l = (A) => e.res[A] - e.bank[A], h = ai.reduce((A, m) => l(A) >= l(m) ? A : m), p = ai.reduce((A, m) => l(A) <= l(m) ? A : m);
      l(h) >= 330 && l(p) < -30 && i.trade(e, h, p, true);
    }
    if (e.age >= 2 && e.orders.economy && e.policy.economy === "balanced" && (i.ticks + e.id * 3) % 120 === 0 && i.has(e, "market")) {
      let l = ai.reduce((h7, p) => e.res[h7] >= e.res[p] ? h7 : p), h = ai.filter((p) => p !== "stone").reduce((A, m) => e.res[A] <= e.res[m] ? A : m);
      e.res[l] >= (l === "stone" ? 900 : 1100) && e.res[h] < 160 && i.trade(e, l, h, true);
    }
    if (e.age === 4 && e.orders.army && e.policy.army === "campaign" && e.policy.economy === "balanced" && (e.res.gold < 250 || e.res.wood < 175) && (i.ticks + e.id * 3) % 100 === 0 && i.has(e, "market")) {
      let l = ai.reduce((h, p) => e.res[h] >= e.res[p] ? h : p);
      e.res[l] >= 1500 && i.trade(e, l, e.res.gold < 250 ? "gold" : "wood", true);
    }
    if (e.danger > 0) for (let l of n) {
      if (l.manual || !["gather", "idle"].includes(l.order) || l.safeUntil > i.time) continue;
      let h = false;
      if (i.nearby(l, 5, (x) => {
        i.hostile(x.team, e.id) && x.kind !== "villager" && (e.id || i.seen(x)) && (h = true);
      }), !h) continue;
      let p = l.x - e.home.x, A = l.z - e.home.z, m = Math.max(1, Math.hypot(p, A));
      i.command(l, "move", { x: e.home.x - p / m * 5.5, z: e.home.z - A / m * 5.5 }, false) && (l.safeUntil = i.time + 12);
    }
    let s = t.find((l) => l.hp > 0 && (!satellite||$(satellite,l)>225) && (!l.forward || e.fob && e.orders.army && e.policy.army !== "muster" && !e.danger && i.seen(l) && $(l, e.fob) <= 100) && (!l.done || l.hp < 0.75 * l.max && !i.missingMaterial(l)) && !n.some((h) => h.target === l.id && (h.order === "repair" || h.order === "build") || h.list.includes(l.id))&&
      (stWorkBuildRisk(i,e,l.kind,l)?(i.stTrace?.("work-risk",l.kind,l.x,l.z),false):true));
    if (s && Ps(n, (l) => (l.order === "build" || l.order === "repair") && !Me[i.get(l.target)?.kind]?.wk ? 1 : 0) < 2) {
      let l = rn(n, s, (h) => (e.farmTarget == null || !Mo(i, h)) && !h.manual && ["idle", "gather"].includes(h.order));
      l && i.command(l, s.done ? "repair" : "build", s, false);
    }
    let r = i.get(e.hall), o = rvWorkers(i, e);if(i.options.road)o=roadWorkers(i,e,o);
    if (r && !r.queue.length && !(r.wait > i.time) && n.length < Math.max(o, e.minVillagers || 0) && (stOpeningWorker(i,e,r,n) || stWorkerRecovery(i,e) || (e.minVillagers > n.length ? !ku(i, e) : il(e, te.villager.cost, n.length < 10 ? 0 : 0.42))) && i.train(r, "villager", true), e.cap < e.limit && e.cap - e.pop - e.reserved <= rvRoom(i, e) && !t.some((l) => l.kind === "house" && !l.done)) ld(i, e, "house", 0);
    else if (i.time > 35) {
      const farmGoal=e.farmTarget ?? Math.ceil(n.length / (i.options.road&&e.age>=3?5:9));
      const districtBuilt=!e.id&&stFarmExpand(i,e,farmGoal);
      let l = districtBuilt?[]:[...(e.id?[["mill", 1],["farm",farmGoal]]:[]), ["camp", 1], ["mine", 1], ["market", e.age >= 2 ? 1 : 0]];
      if(l.length&&e.age>=2&&i.camps?.some(s=>rdKind(s)===2&&s.owner===e.id&&!s.contested&&rdPermissions(i,e,s.k).econ)&&!Vu(i,e,'market'))l.unshift(l.pop())
      for (let [h, p] of l) {
        if (Vu(i, e, h) >= p) continue;
        let A = h === "farm" && e.farmTarget != null;
        if (!(A && Ru(i, e)) && ld(i, e, h, A ? 1 : 0.65)) {
          A && (e.nextFarm = i.time + 30);
          break;
        }
      }
    }
    let a = [0.39, 0.31, 0.18, 0.12];
    e.age >= 3 && (a[0] = 0.35, a[1] = 0.28, a[2] = 0.28, a[3] = 0.09), e.age === 4 && e.res.gold < 300 && (a[2] = 0.43, a[3] = 0.06), e.age >= 3 && e.policy.economy === "balanced" && e.orders.army && (e.res.stone > 600 && (a[3] *= 0.33), e.res.food > 1200 && (a[0] *= 0.7), e.res.wood < 210 && e.res.food > 550 && (a[1] *= 1.65), e.res.gold < 210 && e.res.stone > 650 && (a[2] *= 1.33));
    if(!e.id&&e.orders.army&&e.policy.army==="fortify"&&n.length>=10&&e.res.wood<(e.bank.wood||0)+190&&e.res.gold>(e.bank.gold||0)+180){
      a[1]*=1.7;a[2]*=.68;
    }
    let f = Os(e, n.length);if(i.options.road&&e.age>=3&&e.policy.economy==="balanced"&&e.income.food<f+120)a[0]*=1.45;
    e.policy.economy === "balanced" && e.res.food < f && e.income.food < f && (a[0] *= 1.5);
    let c = ai.map((l, h) => a[h] * (e.policy.economy === l ? 2.7 : 1) * (e.bank[l] > e.res[l] ? 1.8 : 1) * (l === "wood" && e.cap - e.pop - e.reserved < 6 && e.res.wood < 125 ? 2.1 : 1) * (e.res[l] < 65 && l !== "stone" ? 1.32 : 1) * (e.res[l] > 2e3 ? 0.65 : 1) * (e.policy.economy === "balanced" ? Ie(Math.max([0, 260, 340, 460, 560][e.age] * (l === "stone" ? 0.6 : 1), (e.bank[l] || 0) * 1.1, l === "food" ? f * 2 : 0) / (e.res[l] + [0, 260, 340, 460, 560][e.age] * 0.35), 0.15, 2.2) : 1)), d = ai.map((l) => Ps(n, (h) => h.order === "gather" && h.resource === l ? 1 : 0)), u = false;
    let need=stFeudalNeed(i,e,n.length,d,f);
    for (let l of n) {
      if (l.manual || satellite&&$(satellite,l)<225&&l.order==="gather" || !["idle", "gather"].includes(l.order) || e.farmTarget != null && Mo(i, l)) continue;
      const prev=l.order==="gather"?ai.indexOf(l.resource):-1;
      if(need&&stFeudalShift(i,e,l,need)){if(prev>=0)d[prev]--;d[need[2]]++;need=null;u=true;continue;}
      e.farmTarget != null && l.order === "gather" && l.resource === "food" && !l.returning && !uc(i, e, i.get(l.target) || {}, l) && (i.idle(l), d[0]--);
      let h = ai.indexOf(l.resource), p = l.order === "gather";
      if (p && (l.load || l.returning || u || l.work > 0 || (i.ticks + e.id * 3) % 30)) continue;
      let A = ai.map((m, x) => ({ key: m, i: x, ratio: (d[x] + 0.48) / c[x] })).sort((m, x) => m.ratio - x.ratio);
      if (!(p && (d[h] - 1) / c[h] <= A[0].ratio)) for (let m of A) {
        let x = i.resource(e, m.key, l);
        if (x) {
          p && (d[h]--, u = true), i.command(l, "gather", x, false), d[m.i]++;
          break;
        }
      }
    }
    e.report.economy = d.reduce((l, h) => l + h, 0) + " of " + n.length + " gathering" + (e.danger > 0 ? " \xB7 Seeking cover" : "");
  }
  function vAp(i, e) {
    let n = e.age;
    rvOwnKeep(i, e);
    if (n === 3 && !i.towns[e.id].some((b) => b.kind === "keep" && b.done && b.hp > 0)) return e.orders.economy && !i.towns[e.id].some((b) => b.kind === "keep") && ld(i, e, "keep", 0), false;
    return !e.id || rvAdvance(i, e);
  }
  // Cycle 10 A: one native small castle top-up, only inside the age decision.
  const stCastleBought=new WeakSet();
  function stCastleTopUp(g,t,key,def){
    if(t.id||t.age!==2||key!=="3"||def?.advance!==3||!t.orders.economy||!t.orders.research||
       t.policy.economy!=="balanced"||t.danger>2||t.study||t.lc?.wait||g.lcPrompt||
       stCastleBought.has(t)||t.report.research!=="Saving for Castle Age"||!g.has(t,"market"))return false;
    const hall=g.get(t.hall);
    if(!hall?.done||hall.hp<hall.max*.32||g.time-(hall.hit??-100)<14)return false;
    const costs=def.cost,which=ai.filter(k=>t.res[k]<(costs[k]||0));
    if(which.length!==1||!["wood","food"].includes(which[0]))return false;
    const resource=which[0],gap=costs[resource]-t.res[resource],gain=lcTrade(t);
    if(gap<=0||gap>gain||t.res.gold-100<(costs.gold||0)+100)return false;
    if(!g.workers[t.id].some(u=>u.hp>0&&!u.manual&&!u.post&&!u.rd&&["idle","gather"].includes(u.order)&&!Mo(g,u)))return false;
    const exact=g.shortfall(t,costs);
    if(g.studyIssue(t,key)!==exact)return false;
    let contact=false;
    g.nearby(hall,13,a=>{if(a.type==="unit"&&a.hp>0&&g.hostile(t.id,a.team)&&g.seen(a)&&g.stats(a).damage>0&&$(a,hall)<=13**2)contact=true;},true);
    if(contact)return false;
    const error=g.trade(t,"gold",resource,true);
    if(error)return false;
    stCastleBought.add(t);g.stTrace?.("castle-top-up",resource,Math.ceil(gap),gain,Math.round(t.res.gold));
    return true;
  }
  function gy(i, e) {
    if (e.lc&&e.age<4&&lcSite(i,e,e.age+1)){e.bank=Se();e.report.research="Building "+Me[lcSite(i,e,e.age+1).kind].name;return} if (e.bank = Se(), e.study) {
      e.report.research = i.studyDef(e, e.study.key).name;
      return;
    }
    if (rvKeepFirst(i, e)) return;
    let t = e.policy.research === "arms", n = e.age, s = Object.values(Pi).filter((c) => c.age <= n && es(e.faction, c.key) && !e.tech.includes(c.key) && !e.avoid.includes(c.key)), r = s.sort((c, d) => c.age + (c.group === (t ? "arms" : "growth") ? -1.5 : 0) - (d.age + (d.group === (t ? "arms" : "growth") ? -1.5 : 0)));
    if (t || e.policy.research === "ages") {
      let c = e.danger > 5 ? ["leather", "masonry", "murderholes", "mail"] : e.style === "archers" ? ["fletch", "ballistics", "bodkin", "murderholes"] : e.style === "cavalry" ? ["barding", "mail", "steel"] : e.style === "siege" ? ["ballistics", "siegecraft", "guilds"] : ["steel", "mail", "drill"];
      e.faction === "spain" && c.unshift("ballistics", "siegecraft"), e.faction === "rome" && c.unshift("masonry", "murderholes", "siegecraft"), r.sort((d, u) => (c.includes(u.key) ? 1 : 0) - (c.includes(d.key) ? 1 : 0));
    }
    n >= 3 && e.policy.research !== "ages" && !e.tech.includes("ballistics") && e.orders.army && (e.totals.shots >= 35 || i.armies[e.id].filter((c) => zs(c.kind)).length >= 6) && r.sort((c, d) => (d.key === "ballistics") - (c.key === "ballistics"));
    let o = n < 4 && !e.lc?.wait && !e.avoid.includes(String(n + 1)) && vAp(i, e) ? String(n + 1) : null, a = e.policy.research === "ages" ? 0 : [0, 1, 4, 8, 99][n], f = o && (e.tech.length >= a || !r.length) ? o : null;
    if (f || (r[0]?.site === "smith" && !Vu(i, e, "smith") && e.orders.economy && ld(i, e, "smith", 0), f = r.find((d) => i.has(e, d.site) && (!d.requires || e.tech.includes(d.requires)))?.key || o), f) {
      let c = i.studyDef(e, f);
      e.bank = c.cost;
      const topped=stCastleTopUp(i,e,f,c);
      let d = i.study(e, f, true);
      if(topped)i.stTrace?.("castle-native-study",d||"started",i.lcPrompt||null);
      if(e.lc&&c.advance&&d==="Choose a landmark"&&!rvHoldPrice(i,e))e.bank=Se();e.report.research = d==="Choose a landmark"?d:(d ? "Saving for " : "") + c.name;
    } else e.report.research = s.length ? "Needs a Blacksmith" : "Research complete";
  }
  var xy = [[], ["spearman", "archer", "militia", "pathfinder", "slinger", "axeman", "archer"], ["pikeman", "archer", "outrider", "manatarms", "scorpion", "scout", "crossbow", "lancer", "raider", "skirmisher", "javelineer", "swordsman", "falconer", "rider"], ["longbow", "knight", "billman", "ram", "guard", "ballista", "monk", "halberdier", "elephant", "mangonel", "mauler", "pavise", "horsebow", "herald", "siegeTower", "onager"], ["champion", "arbalest", "trebuchet", "cataphract", "handgunner", "vanguard", "bombard", "abbot", "dragoon", "legionary", "towerElephant", "zweihander", "organCart", "paladin", "hussar", "marshal"]], Hg = { archers: ["archer", "crossbow", "yumi", "longbow", "repeater", "arbalest", "conquistador", "handgunner"], cavalry: ["spearman", "outrider", "rider", "horsebow", "sergeant", "camel", "knight", "windbow", "elephant", "gendarme", "cataphract", "paladin", "dragoon"], siege: ["slinger", "skirmisher", "scorpion", "pavise", "onager", "siegeTower", "organCart"], shock: ["axeman", "javelineer", "raider", "mauler", "vanguard", "zweihander", "berserker", "samurai"], adaptive: ["spearman", "skirmisher", "pavise", "legionary", "arbalest"] }, Gu = { Cavalry: ["billman", "halberdier", "camel", "pikeman", "spearman"], Infantry: ["handgunner", "conquistador", "zweihander", "legionary", "gendarme", "knight", "archer", "axeman"], Ranged: ["paladin", "sunlance", "sergeant", "guard", "skirmisher", "scout", "slinger"], Shock: ["cataphract", "javelineer", "champion", "horsebow", "archer"], Siege: ["hussar", "lancer", "knight", "outrider", "scout"] };
  function by(i, e) {
    let t = i.sidePlans[e.alliance], n = t.contacts ??= {}, s = t.forts ??= {}, r = /* @__PURE__ */ new Map(), o = (b) => {
      if (!i.hostile(e.id, b.team) || b.kind === "villager" || !gwSees(i, e.alliance, b)) return false;
      if (b.type === "building") return (b.kind === "tower" || b.kind === "keep") && (s[b.id] = { x: b.x, z: b.z, radius: b.kind === "keep" ? 15 : 12, at: i.time, team: b.team }), false;
      let w = te[b.kind];
      return n[b.id] = { role: w.mounted ? "Cavalry" : w.role, armored: w.armor >= 3 && w.role !== "Siege", at: i.time, team: b.team }, true;
    }, a = (b) => {
      o(b) && $(e.home, b) < 32 ** 2 && r.set(b.id, b);
    };
    i.nearby(e.home, 19, a);
    for (let b of i.towns[e.id]) b.done && (b.forward && e.fob && $(b, e.home) > 20 ** 2 || (b.done && (b.kind === "tower" || b.kind === "keep" || b.kind === "lookout") ? i.nearby(b,b.kind==="lookout"?lcWatch(e):Me[b.kind].vision||13,a) : $(b, e.home) > 12 ** 2 && (Me[b.kind].store || i.time - b.hit < 6) && i.nearby(b, 8, a)));
    for (let b of i.folk[e.id]) b.post || $(b, e.home) > 31 ** 2 || (i.time - b.hit < 3 && b.kind === "villager" ? i.nearby(b, 7.8, a) : b.squad && /^(survey|recon|patrol)/.test(b.squad) && i.nearby(b, (te[b.kind].vision||7.8)+lcSight(e,b), a));
    let f = [...r.values()], c = (b) => $(b, e.home) - (te[b.kind].role === "Siege" ? 105 : 0) - (b.action === "attack" ? 65 : 0), d = rn(f, e.home, null, (b, w) => c(w)), u = d && rn(f, e.home, (b) => $(b, d) > 10 ** 2, (b, w) => c(w)), l = f.filter((b) => te[b.kind].role === "Siege").sort((b, w) => $(e.home, b) - $(e.home, w)), h = l[0];
    if (e.guns = l.map((b) => b.id), l.length >= 2 && (e.siegeAlarm = i.time + 90), e.danger = f.length, e.threat = d?.id || 0, e.flank = u?.id || 0, e.siegeThreat = h?.id || 0, d && (e.alarmAt = i.time), (i.ticks + e.id * 3) % 40 !== 0 && i.time > 1) return;
    for (let b of i.armies[e.id]) $(b, e.home) < 196 || i.nearby(b, Math.max(te[b.kind].vision||8,i.stats(b).range+1)+lcSight(e,b), o, true);
    for (let b in s) (s[b].at < i.time - 350 || i.teams[s[b].team].out) && delete s[b];
    let p = {}, A = 0, m = "", x = 2;
    for (let b in n) {
      let w = n[b];
      if (w.at < i.time - 55 || i.teams[w.team].out) {
        delete n[b];
        continue;
      }
      Gu[w.role] && (w.armored && A++, p[w.role] = (p[w.role] || 0) + 1, p[w.role] > x && (m = w.role, x = p[w.role]));
    }
    p.Siege >= 3 && (e.siegeAlarm = Math.max(e.siegeAlarm || 0, i.time + 45)), e.armored = A >= 3 && A * 2 >= x, e.intel = p, e.counter = m;
  }
  function yy(i, e, t) {
    let n = i.towns[e.id], s = i.armies[e.id], r = e.age, o = e.policy.army === "campaign", a = e.policy.army === "fortify", f = o && r === 4 && e.waves >= 4, c = t.items.filter((U) => U.jobs.length), d = c.reduce((U, H) => U + H.jobs.length, 0), u = r >= 3 && d >= 6 && e.res.wood > 320, l = ["barracks", "range", ...e.style === "cavalry" ? ["stable", "smith"] : ["smith", "stable"], "workshop", "abbey", "tower", ...r >= 3 && (e.siegeAlarm > i.time || a) ? ["lookout"] : [], "keep"];
    if (i.time > 10) for (let U of l) {
      let q = u && (U === "barracks" || U === te[Ht[e.faction].unique[1]].site || e.faction === "spain" && U === "range" || e.faction === "rome" && U === "workshop") || U === "workshop" && f || U === "tower" && r >= 3 && (a || ["vale", "rome"].includes(e.faction) && e.res.stone > 380) ? 2 : 1;
      q=rvSites(i,e,U,rdProduction(i,e,U,q,d),d);if (Me[U].age <= r && Vu(i, e, U) < q && ld(i, e, U, 0.55)) break;
    }
    if (e.id && r >= 2 && (i.ticks + e.id * 3) % 100 === 0) for (let U of n) {
      if (!U.done || U.install || U.upgrade || U.kind !== "keep" && U.kind !== "tower") continue;
      let H = U.kind === "tower" ? r >= 3 && (e.faction === "jade" || e.faction === "spain" || e.counter === "Siege") ? "bombard" : "arrows" : e.counter === "Infantry" || e.faction === "fjord" ? "catapult" : "ballista";
      if (il(e, hn[H].cost, 1) && !i.install(U, H)) break;
    }
    if (!d || e.cap <= e.pop + e.reserved) return;
    let h = /* @__PURE__ */ new Map();
    for (let U of n) U.done && !U.queue.length && !(U.wait > i.time) && U.hp > 0 && ["range", "barracks", "stable", "workshop", "abbey"].includes(U.kind) && (h.has(U.kind) || h.set(U.kind, []), h.get(U.kind).push(U));
    if (!h.size) return;
    let p = e.policy.army === "muster", A = Ht[e.faction].unique, m = Hg[e.style] || Hg.adaptive, x = xy[r], b = rvPressed(i, e), w = b ? ["relief", "watch", "patrol", "field", "siege", "survey", "recon"] : ["survey", "watch", "patrol", "relief", "siege", "recon", "field"];
    p || c.sort((U, H) => w.indexOf(U.role) - w.indexOf(H.role));
    let y = true, g = /* @__PURE__ */ new Set();
    for (let U of c) for (let H of U.jobs) g.add(H);
    let T = /* @__PURE__ */ new Map(), v = (U, H) => {
      let q = te[U];
      if (!q || lcRequired(e,q)>r || !lcAllows(e,q)) return false;
      let Y = h.get(q.site);
      if (!Y || !il(e, i.unitCost(e, U), b ? 0.18 : r >= 2 ? 1 : 0.6)) return false;
      let X = Y[0];
      return i.train(X, U, true) ? false : (H && (X.queue[0].squad = H.id), Y.shift(), Y.length || h.delete(q.site), e.planIndex++, y && (e.recruit = U), y = false, true);
    };
    function S() {
      let U = e.planIndex;
      if (T.has(U)) return T.get(U);
      let H = [];
      if(e.id)return T.set(U,H=rvOrder(i,e,U,b)),H;
      if(!b&&!e.counter&&U%2===0)H.push(...lcPrefer(e));e.armored && U % 3 === 2 && H.push("handgunner", "conquistador", "arbalest", "mauler", "ironmonk", "crossbow"), e.counter && (U % 3 === 0 || b && U % 2 === 0) && H.push(...Gu[e.counter]), r >= 2 && U % 4 === 1 && H.push(A[r >= 3 ? 1 : 0], A[0]), r >= 3 && U % 4 === 3 && (e.faction === "france" && H.push("gendarme", "sergeant", "knight"), e.faction === "japan" && H.push("samurai", "yumi"), e.faction === "spain" && H.push("handgunner", "conquistador"), e.faction === "rome" && H.push("legionary", "cataphract")), e.style !== "adaptive" && U % 4 !== 3 && H.push(...m.slice().reverse()), r >= 3 && s.length >= 12 && U % 6 === 0 && (s.some((q) => te[q.kind].heal) || H.push("abbot", "monk"), s.some((q) => te[q.kind].aura) || H.push("marshal", "herald"));
      for (let q = 0; q < x.length; q++) H.push(x[(U + q) % x.length]);
      return H.push("billman", "hussar", "crossbow", "pikeman", "skirmisher", "spearman", "archer", "militia"), T.set(U, H), H;
    }
    if (p) {
      let U = c.flatMap((H) => H.jobs.map((q) => ({ job: q, s: H })));
      for (; h.size && U.length && S().concat("pathfinder", "scout", "rider", "ram").some((Y) => {
        let X = U.findIndex((se) => wo(se.job, Y));
        return X < 0 || !v(Y, U[X].s) ? false : (U.splice(X, 1), true);
      }); ) ;
      return;
    }
    let I = s.filter((U) => wo("engine", U.kind)).length, P = (r === 3 ? ["ram", "onager", "mangonel"] : ["trebuchet", "bombard", "trebuchet", "onager", "mangonel"]).filter((U) => lcAllows(e,te[U])), L = a && r >= 3 && n.some((U) => U.kind === "keep" && dr(i, U, "ballista")) ? r === 4 && lcAllows(e,te.bombard) ? "bombard" : "mangonel" : f ? "trebuchet" : P[I % P.length], F = o && r >= 3 && !b && s.length >= 15 && g.has("engine") && h.has("workshop") && !il(e, i.unitCost(e, L), 1), D = { eyes: r === 1 ? ["pathfinder"] : ["scout", "outrider", "falconer", "pathfinder"], horse: ["hussar", A[1], A[0], "knight", "lancer", "rider", "scout"], engine: f ? ["trebuchet"] : [L, ...P, "ram", "ballista"], bow: [...e.faction === "spain" ? ["handgunner"] : [], A[1], A[0], "arbalest", "longbow", "crossbow", "archer", "slinger"], line: e.counter === "Cavalry" ? Gu.Cavalry : [A[0], A[1], "halberdier", "pikeman", "spearman", "militia"] };
    if (e.style !== "adaptive") {
      let R = m.slice().reverse();
      for (let H of ["bow", "horse"]) D[H] = [...R.filter((Y) => wo(H, Y)), ...D[H]];
      e.counter !== "Cavalry" && (D.line = [...A.filter((Y) => wo("line", Y)), ...R.filter((Y) => wo("line", Y)), ...D.line]);
    }
    e.id?rvRoles(i,e,D):lcRoles(e,D,b,f,s,I);for (let U of c) for (let H of U.jobs) {
      if (!h.size || e.pop + e.reserved >= e.cap) return;
      if (F && H !== "engine") continue;
      if (H === "army") {
        S().some((Y) => !wo("engine", Y) && (!f || te[Y].role !== "Siege") && v(Y, U));
        continue;
      }
      D[H].some((Y) => wo(H, Y) && v(Y, U)) || H !== "engine" && S().some((Y) => wo(H, Y) && v(Y, U));
    }
  }
  function vy(i, e, t) {
    let n = e.home.sign, s = i.nav, r = t.filter((f) => f.order === "guard" && f.homeGuard && f.guard && s.pass(f.guard.x, f.guard.z, e.id) && s.watchSpace(f.guard, e.id));
    if (r.length === t.length) return;
    let o = r.map((f) => f.guard), a = [];
    for (let f = 0; f < 19; f++) for (let c = 0; c < 17; c++) {
      let d = 16.45 - f * 0.93, u = -10 + c * 0.93, l = { x: e.home.x + d * n, z: e.home.z + u * n };
      !s.pass(l.x, l.z, e.id) || !s.watchSpace(l, e.id) || i.grid[Le(l.x, l.z)] === 2 || s.occ[Le(l.x + 0.32, l.z)] || s.occ[Le(l.x - 0.32, l.z)] || s.occ[Le(l.x, l.z + 0.32)] || s.occ[Le(l.x, l.z - 0.32)] || o.every((h) => $(h, l) > 0.58) && a.push({ ...l, xOffset: d, zOffset: u });
    }
    for (let f of t) {
      if (r.includes(f)) continue;
      let c = te[f.kind], d = c.range > 2, u = c.role === "Siege", l = s.region(f, e.id), h = -1, p = 1 / 0;
      for (let A = 0; A < a.length; A++) {
        let m = a[A], x = (m.xOffset - (u ? 2 : d ? 7 : 11)) ** 2 * 1.53 + (m.zOffset + 6.5) ** 2;
        x < p && s.region(m, e.id) === l && (h = A, p = x);
      }
      h !== -1 && (i.command(f, "guard", a.splice(h, 1)[0], false), f.facing = Math.atan2(n, -0.55 * n), f.homeGuard = true);
    }
  }
  function My(i, e, t) {
    let n = i.partners(e);
    if (!n.length) return false;
    let s = n.find((f) => f.id === e.rallyFor && e.rallyUntil > i.time), r = s || rn(n, e.home, (f) => f.danger >= 5 && f.danger * 1.4 > i.armies[f.id].filter((c) => $(c, f.home) < 15 ** 2).length, (f, c) => $(f, c.home) / c.danger);
    if (!r || t.length < (s ? 4 : 9) || e.reliefUntil > i.time) return false;
    let o = t.filter((f) => te[f.kind].role !== "Siege").sort((f, c) => te[c.kind].speed - te[f.kind].speed).slice(0, Math.min(s ? 12 : 8, Math.ceil(t.length * 0.48)));
    if (!o.length) return false;
    let a = i.get(r.threat) || { x: r.home.x + 7 * r.home.sign, z: r.home.z - 6 * r.home.sign };
    i.formation(o, a, "guard", false);
    for (let f of o) f.aidUntil = i.time + 78;
    return e.reliefUntil = i.time + 67, e.rallyUntil = 0, e.sentRelief = (e.sentRelief || 0) + 1, r.id === 0 && i.log($t(e) + " is sending " + o.length + " troops to help.", "Shield", a.x, a.z), true;
  }
  function wy(i, e, t) {
    let n = Object.values(i.sidePlans[e.alliance].forts || {}), s = Math.atan2(e.home.z - t.home.z, e.home.x - t.home.x), r = e.age === 4 && e.waves >= 5 && e.waves % 3 !== 2, o = e.waves % 3 === 0 ? 1 : -1, a = null, f = 1 / 0;
    for (let c = 0; c < 14; c++) {
      let d = (c % 2 === 0 ? 1 : -1) * ((e.waves + e.id) % 2 === 0 ? 1 : -1), u = Math.floor((c + 1) / 2) * Math.PI / 8, l = s + d * u, h = Math.cos(l), p = Math.sin(l), A = i.nav.open({ x: t.home.x + h * 23, z: t.home.z + p * 23 }, e.id, 4);
      if (!A || $(A, t.home) < 19 ** 2) continue;
      let m = r ? Math.abs(d * u - o * 1.83) * 21 : Math.abs(u - 0.65) * 7, x = Math.sqrt($(e.home, A)) * (r ? 0.19 : 0.45) + m;
      for (let b of n) {
        let w = b.radius + 1.5;
        $(b, A) < w * w && (x += 48);
        let y = Math.max(0, Math.min(23, (b.x - t.home.x) * h + (b.z - t.home.z) * p)), g = { x: t.home.x + h * y, z: t.home.z + p * y };
        x += Math.max(0, w - Math.sqrt($(g, b))) * 4;
      }
      x < f && (a = A, f = x);
    }
    return a;
  }
  // Cycle 05 A: no disposable blind march to the enemy's nominal town center.
  function stBlindCohort(g,t,roster){
    const regions=new Map();
    for(const u of roster){
      const k=te[u.kind];
      if(u.hp<u.max*.62||u.manual||u.post||u.climb||!k?.damage||k.role==="Siege"||k.role==="Support")continue;
      const region=g.nav.region(u,t.id);if(!region)continue;
      if(!regions.has(region))regions.set(region,[]);
      regions.get(region).push(u);
    }
    for(const [region,people] of [...regions].sort((a,b)=>b[1].length-a[1].length)){
      if(people.length<11)continue;
      const front=people.filter(u=>te[u.kind].range<=2),range=people.filter(u=>te[u.kind].range>2);
      if(front.length<3||range.length<2)continue;
      front.sort((a,b)=>b.hp-a.hp||a.id-b.id);range.sort((a,b)=>b.hp-a.hp||a.id-b.id);
      const committed=[...front.slice(0,3),...range.slice(0,2)];
      for(const u of [...people].sort((a,b)=>b.hp/b.max-a.hp/a.max||a.id-b.id))
        if(!committed.includes(u)&&committed.length<Math.min(14,people.length-2))committed.push(u);
      return {region,committed};
    }
    return null;
  }
  // Cycle 10 B: remember a failed real blind approach just long enough
  // to prevent sending another column down the same lethal route.
  const stBlindLoss=new WeakMap();
  function stWatchBlind(g,t,rival,aim,accepted){
    const troops=accepted.filter(u=>svMarch(u)&&u.team===t.id&&!u.manual&&te[u.kind].role!=="Siege");
    if(t.id||troops.length<9)return;
    const old=stBlindLoss.get(t)||[];
    const live=old.filter(l=>l.until>g.time||g.time-l.at<=45);
    live.push({rival,at:g.time,origin:Mi(troops),point:{x:aim.x,z:aim.z},ids:new Set(troops.map(u=>u.id)),died:new Set(),until:0});
    stBlindLoss.set(t,live.slice(-8));
  }
  function stBlindFatal(g,u,from){
    if(u.team!==0||u.type!=="unit"||u.manual||u.hp>0||!g.hostile(0,from))return;
    const t=g.teams[0],rows=stBlindLoss.get(t)||[];
    for(const l of rows){
      if(l.until||g.time-l.at>45||!l.ids.has(u.id)||l.died.has(u.id))continue;
      const dx=l.point.x-l.origin.x,dz=l.point.z-l.origin.z,den=dx*dx+dz*dz;
      const q=den?Math.max(0,Math.min(1,((u.x-l.origin.x)*dx+(u.z-l.origin.z)*dz)/den)):0;
      const corridor={x:l.origin.x+dx*q,z:l.origin.z+dz*q};
      // Recalled guards lost at the Hall are not a failed offensive lane.
      if($(u,corridor)>11**2||$(u,t.home)<11**2||$(u,l.origin)<3**2)continue;
      l.died.add(u.id);
      if(l.died.size>=Math.max(4,Math.ceil(l.ids.size*.65))){
        l.until=g.time+55;
        g.stTrace?.("blind-lane-loss",l.rival,[l.point.x,l.point.z],l.died.size,l.ids.size,l.until);
      }
    }
  }
  function stBlindLaneCooling(g,t,rival,p){
    return (stBlindLoss.get(t)||[]).some(l=>l.rival===rival&&l.until>g.time&&$(l.point,p)<=15**2);
  }
  function stBlindPlan(g,t,rival,roster){
    const hall=g.get(rival.hall);
    if(t.id||rival.wkNow||hall?.hp>0&&g.seen(hall))return {kind:"native"};
    const origin=Mi(roster);
    const known=(g.towns[rival.id]||[]).filter(b=>b.done&&b.hp>0&&svTrains(b.kind)&&g.seen(b)&&
      roster.some(u=>{const region=g.nav.region(u,t.id);return region&&g.nav.accessible(b,t.id,region);}))
      .sort((a,b)=>$(a,origin)-$(b,origin)||a.id-b.id)[0];
    if(known)return {kind:"known",target:{...rival,hall:known.id,home:{...rival.home,x:known.x,z:known.z}}};
    const group=stBlindCohort(g,t,roster);
    if(!group)return {kind:"hold",why:"mixed-ready-column"};
    const center=Mi(group.committed),angle=Math.atan2(rival.home.z-center.z,rival.home.x-center.x);
    let best=null,bestD=Infinity,cooled=0;
    for(const distance of [8,12,16,20])for(const turn of [0,-.38,.38,-.76,.76]){
      const degrees=angle+turn;
      const p=g.nav.open({x:center.x+Math.cos(degrees)*distance,z:center.z+Math.sin(degrees)*distance},t.id,2);
      if(!p||!g.explored[Le(p.x,p.z)]||$(p,center)<6**2||$(p,rival.home)>$(center,rival.home)-36||
        $(p,rival.home)<18**2||g.nav.region(p,t.id)!==group.region||stWorkRisk(g,t,{...p,size:2}))continue;
      let dangerous=false;
      g.nearby(p,9,a=>{if(a.hp>0&&g.hostile(t.id,a.team)&&g.seen(a)&&a.kind!=="villager"&&g.stats(a).damage>0&&$(a,p)<=9**2)dangerous=true;},true);
      if(dangerous)continue;
      if(stBlindLaneCooling(g,t,rival.id,p)){cooled++;continue;}
      const d=$(p,rival.home);if(d<bestD){bestD=d;best=p;}
    }
    if(cooled)g.stTrace?.("blind-lane-avoided",rival.id,cooled,best?[best.x,best.z]:null);
    return best?{kind:"stage",target:{...rival,home:{...rival.home,...best},stBlindStage:true},committed:group.committed}:
      {kind:"hold",why:cooled?"failed-lane-cooling":"no-safe-scouted-approach"};
  }
  const cvWaveRetry=new WeakMap();
  function Sy(i, e, t, n) {
    if(!e.id&&cvWaveRetry.get(e)>i.time)return "Holding · Checking approach";
    let s = i.sidePlans[e.alliance], r = el(e, i.options.mode), o = r === "hard", a = r === "easy";
    if (e.expedition) return "Regrouping near " + $t(i.teams[e.expedition.target]);
    let f = e.age === 4 && e.waves >= 4, c = Math.max(5, Math.floor(Math.min(7 + e.waves * 4, [0, 7, 13, 22, f ? 34 : 28][e.age]) * Wg(i, e))), d = s.launch > 0 && s.launch <= i.time + 8 && s.expires > i.time && s.target === n.id, u = i.armies[e.id].filter((h) => h.mission === n.hall && !h.raidUntil).length;
    let rw2 = i.time - (e.lastWave ?? -1e9), over = e.age >= 2 && (rw2 >= 55 && t.length >= c || rw2 >= 35 && (t.length >= Math.ceil(c * 1.25) || e.pop + e.reserved >= e.cap - 2 && t.length >= c));
    if ((e.nextWave <= i.time || over || d && e.lastWave < s.launch - 8 && e.nextWave <= i.time + 32) && e.age >= 2 && (t.length >= c || (i.time > e.nextWave + 50 || d) && t.length >= 4)) {
      let h = Math.min(Math.max(5, t.length - (f ? 0 : 2)), Math.max(c, Math.ceil(t.length * (e.age === 4 ? 0.89 : 0.72)))), p = t.slice().sort((x, b) => (te[b.kind].role === "Siege") - (te[x.kind].role === "Siege") || b.hp / b.max - x.hp / x.max).slice(0, h), m = (e.id||!e.fob) && !(e.age === 4 && e.waves >= 4 && e.waves % 2 === 0) && e.age >= 3 && e.waves >= 2 && p.length >= 10 ? wy(i, e, n) : null;
      wrDetach(i,e,p,n);let sent;
      const plan=e.id?{kind:"native"}:stBlindPlan(i,e,n,t);
      if(plan.kind==="hold"){
        cvWaveRetry.set(e,i.time+10);
        i.stTrace?.("blind-hold",n.id,plan.why,t.length);
        return "Holding · Scouting a safe approach";
      }
      if(!e.id&&e.fob&&plan.kind==="stage"&&stBlindLoss.get(e)?.some(l=>
         l.rival===n.id&&i.time-l.at<100&&$(l.point,plan.target.home)<6**2)){
        cvWaveRetry.set(e,i.time+9);
        return "FOB · Scout farther along the approach";
      }
      if(plan.kind==="stage"||plan.kind==="known"){
        n=plan.target;if(plan.committed)p=plan.committed;
        sent=i.assault(e,p,false,n);
        if(plan.kind==="stage"&&sent){
          const accepted=p.filter(svMarch);
          stWatchBlind(i,e,n.id,n.home,accepted);
          i.stTrace?.("blind-stage",n.id,accepted.map(u=>u.id),[n.home.x,n.home.z]);
        }
      }else if(m){
        i.gatherForce(e,p,n,m);
        sent=!!e.expedition&&(!!e.id||p.some(u=>u.order==='march'&&u.regroup&&u.mission===n.hall));
        if(!e.id&&!sent){e.expedition=null;sent=i.assault(e,p,false,n);}
      }else sent=i.assault(e,p,false,n);
      if(!e.id&&!sent&&!(e.focusUntil>i.time&&e.target===n.id)){
        // In a free-for-all, a disconnected nearest rival must not consume the
        // entire campaign. A player's marked enemy is never overridden.
        const origin=Mi(p), others=i.opponents(e).filter(r=>{
          const hall=i.get(r.hall);
          return r!==n&&r.id!==n.id&&hall?.hp>0&&i.seen(hall);
        }).sort((a,b)=>$(a.home,origin)-$(b.home,origin)||a.id-b.id);
        for(const rival of others)if(i.assault(e,p,false,rival)){n=rival;sent=true;break;}
      }
      if(!e.id&&!sent){
        cvWaveRetry.set(e,i.time+12);
        return "Holding · No reachable assault formation";
      }
      if (!d || s.target !== n.id) {
        let x = i.time + 2;
        Object.assign(s, { target: n.id, expires: i.time + 70, launch: x });
        for (let b of i.partners(e)) b.id !== 0 && b.nextWave <= i.time + 32 && (b.nextWave = x);
      }
      return e.waves++, e.lastWave = i.time, e.nextWave = i.time + (o ? 88 : a ? 170 : 116) + e.id % 3 * 3 + (f ? (e.waves * 17 + e.id * 9) % 34 : 0), e.id || i.log("Steward sent " + p.length + " troops to " + $t(n) + ".", "Swords", n.home.x, n.home.z), "Advancing on " + $t(n);
    }
    if ((e.id||!e.fob) && i.time >= e.nextRaid && t.length > 6 && e.nextWave > i.time + 23 && e.age >= 2) {
      let h = t.filter((p) => te[p.kind].speed > 2.2 && te[p.kind].role !== "Support" && p.hp / p.max > 0.53).sort((p, A) => te[A.kind].speed - te[p.kind].speed).slice(0, a ? 3 : o ? 6 : 4);
      if (h.length >= 2) {
        let p = { x: n.home.x - n.home.sign * 8, z: n.home.z + n.home.sign * (e.raids % 2 ? 5 : -4) };
        i.formation(h, p, "march", false);
        for (let A of h) A.raidUntil = i.time + Math.sqrt($(e.home, n.home)) / 2 + 30, A.mission = n.hall;
        return e.raids++, e.nextRaid = i.time + (o ? 82 : a ? 169 : 125), e.id === 0 && i.log("Steward sent " + h.length + " raiders towards " + $t(n) + ".", "Flag", p.x, p.z), "Raiding " + $t(n);
      }
    }
    return u ? u + " marching on " + $t(n) : t.length + " / " + c + " ready \xB7 " + $t(n) + (t.length >= c && e.nextWave > i.time ? " \xB7 marching in " + Math.ceil(Math.min(e.nextWave - i.time, Math.max(0, 55 - rw2))) + "s" : "");
  }
  function Ty(i, e, t, n, s) {
    if (!t.counts.watch) return;
    let r = n.filter((d) => !d.star && !d.mission && !d.focus && !te[d.kind].vision && (d.order === "guard" || d.order === "idle"));
    if (!r.length) return;
    let o = r.filter((d) => $(d, e.home) < 325), a = (d) => Va(e, d) === "one";
    if (!o.length && !i.towns[e.id].some(a)) return;
    let f = i.towns[e.id].filter((d) => d.done && d.hp > 0 && Me[d.kind].seats && (!d.site || a(d) || e.age >= 2 && !e.danger && i.postCount(d) < (d.kind === "keep" ? 2 : 1) && (e.age >= 3 || n.length >= 16) && $(d, e.home) < 68 ** 2) && !(d.blockPost > i.time) && (!s || d.size > 1) && i.postCount(d) < Dr(e, d)).sort((d, u) => Number(a(u)) - Number(a(d)) || Me[u.kind].extra - Me[d.kind].extra), c = e.policy.army === "fortify";
    for (let d of f) {
      if (a(d)) {
        let h = rn(r, d, (p) => $(p, d) < 100 && Gs(p.kind, d));
        if (h && i.command(h, "post", d, false)) return;
      }
      let u = dr(i, d, "archer"), l = null;
      if (d.kind === "keep" && c && dr(i, d, "ballista") && (l = rn(o, d, (h) => Mn(h.kind))), !l && (d.site || c && (d.kind === "keep" || d.kind === "tower" && !u)) && dr(i, d, "militia") && (l = rn(o, d, (h) => Jt(h.kind))), u && !l && (d.kind === "tower" && c && u === 1 && dr(i, d, "militia") && (l = rn(o, d, (h) => Jt(h.kind))), l ??= rn(o, d, (h) => zs(h.kind)), !l && d.kind === "tower" && (a(d) || c || e.danger > 0) && dr(i, d, "militia") && (l = rn(o, d, (h) => Jt(h.kind)))), l && (!Me[d.kind].line || Yn(i, d)) && i.command(l, "post", d, false)) return;
    }
  }
  // A blocked tile can still be covered by missile fire. Select the near side
// of the firing circle, not a formation slot beyond the obstruction.
function sallyPost(g,u,b){
 const reach=g.stats(u).range-.35,region=g.nav.region(u,0)
 if(!region||reach<2||!te[u.kind].damage||te[u.kind].role==='Siege')return
 if(u.order==='guard'&&u.guard&&$(u.guard,b)<=reach**2&&g.nav.region(u.guard,0)===region)return u.guard
 let best,cost=Infinity
 for(let x=Math.floor(b.x-reach);x<=b.x+reach;x++)for(let z=Math.floor(b.z-reach);z<=b.z+reach;z++){
  const p={x:x+.5,z:z+.5}
  if($(p,b)>reach**2||$(p,u)>=cost||g.nav.region(p,0)!==region||!g.nav.fits(p.x,p.z,0,Nt(u.kind)))continue
  best=p;cost=$(p,u)
 }
 return best
}
function sallyVolley(g,t,s,free,b){
 let sent=false
 for(const u of free){
  const post=sallyPost(g,u,b)
  if(!post)continue
  if(post!==u.guard&&!g.command(u,'guard',post,false))continue
  sent=true
 }
 if(sent)Object.assign(s.state,{point:{x:b.x,z:b.z},task:'intercept',issued:g.time,until:0})
 return sent
}

// A free spear can turn to brace. Commit only to a finish or a side/rear
// approach while it is actively fighting somebody else.
function sallyOpening(g,u,a,stage=false){
 if(!escortPike(g,a)||$(u,a)>(stage?15:12)**2||u.hp<u.max*.3||g.nav.region(u,0)!==g.nav.region(a,0)||
    ($(a,g.me.home)>24**2&&!g.sites.some(s=>s.owner===0&&$(s,g.me.home)<=36**2&&$(s,a)<15**2)))return false
 const facing=YA(a,u,a.steady?a.front:a.angle)
 if(ps(a,g)&&facing>=.42)return false
 const ally=g.get(a.focus||a.target)
 const busy=ally?.type==='unit'&&ally!==u&&ally.hp>0&&g.friendly(0,ally.team)&&
  $(a,ally)<=9&&(a.action==='attack'||g.time-a.lastSwing<1.8)
 const finish=a.hp<=Math.max(1,g.stats(u).damage-g.stats(a).armor)&&u.cd<.5
 return busy&&(stage||facing<.42)||finish&&(busy||$(u,a)<25)
}
// Approach on the nearer perpendicular, offset toward the rear.
function sallyFlank(g,u,a){
 const angle=a.steady?a.front:a.angle
 const side=Math.cos(angle)*(u.x-a.x)-Math.sin(angle)*(u.z-a.z)>0?1:-1
 for(const turn of [side,-side]){
  const point=ta(g,a,angle,-1.5,turn*4)
  const slot=mc(g,g.me,point,u)
  if(slot&&$(slot,point)<=4&&YA(a,slot,angle)<.35&&escortGap(u,slot,a)>2.5)return slot
 }
}

// Estimate fighting power from surviving health and sustained damage.
// Discount exposed cavalry when the enemy line has anti-mounted troops.
function sallyPower(g,u,counters){
 const stats=g.stats(u)
 const power=Math.sqrt(u.hp*(stats.damage||0)/Math.max(.25,stats.interval||1))
 return power*(counters&&te[u.kind].mounted ? .55 : 1)
}
function sallyNeed(g,foes,committed,options){
 const hostilePikes=foes.some(a=>te[a.kind].counter==='Cavalry')
 const friendlyPikes=committed.some(u=>te[u.kind].counter==='Cavalry')
 const count=Math.max(foes.length+1,Math.floor(1.2*foes.length))
 let deficit=foes.reduce((n,a)=>n+sallyPower(g,a,friendlyPikes),0)*1.2
 for(const u of committed)deficit-=sallyPower(g,u,hostilePikes)
 let extra=0
 for(const u of options){
  if(committed.length+extra>=count&&deficit<=0)break
  deficit-=sallyPower(g,u,hostilePikes);extra++
 }
 return extra
}
function sallyMass(g,point,orders,p){
 const foes=[]
 g.nearby(point,10,a=>{
  if(ms(a)&&g.hostile(0,a.team)&&g.seen(a)&&te[a.kind].damage)foes.push(a)
 })
 if(!foes.length)return 0
 const ready=p.filter(u=>ms(u)&&te[u.kind].damage&&!u.mission&&!u.rd&&!u.raidUntil&&!u.breakthrough)
 const assigned=ready.filter(u=>orders.get(u.squad)===point&&g.nav.region(u,0)===g.nav.region(point,0))
 const spare=ready.filter(u=>!orders.has(u.squad)&&(!u.squad||u.squad.startsWith('field')))
 return sallyNeed(g,foes,assigned,spare)
}

// Only a witnessed shot or a visible wind-up identifies the endangered fort.
const huntShots=new WeakMap(), huntOrders=new WeakMap()
function huntVisible(g,a){
 return a?.kind==='trebuchet'&&a.hp>0&&!a.post&&!a.climb&&g.hostile(0,a.team)&&g.seen(a)
}
function huntFort(g,a){
 const shot=huntShots.get(a),swing=a.swing
 // A Hall march can fire at a different building. Trust the witnessed release.
 const recent=shot?.until>g.time&&a.setup===1
 const id=swing&&!swing.spent?swing.to:recent?shot.to:0
 const b=g.get(id)
 return b?.hp>0&&(b.kind==='tower'||b.kind==='keep')&&g.friendly(0,b.team)?b:null
}
function huntFree(u){
 if(cgPosts.has(u))return false;
 return !u.team&&!u.manual&&!u.post&&!u.climb&&!u.gallery&&!u.regroup&&!u.onWatch&&
  u.hp>0&&u.order!=='post'&&!u.homeGuard&&
  !u.mission&&!u.forward&&!u.rd&&!u.raidUntil&&!u.aidUntil&&!u.breakthrough&&!u.escort&&
  !u.tactic&&u.sentry==null&&u.squad?.startsWith('relief')&&wo('horse',u.kind)
}
// Both the normal army pass and the extra sight check respect beacon recovery.
function beaconRecovering(g,t,u){
 return u.beaconRest>g.time-21&&t.danger<4&&
  (u.beaconRest>g.time&&u.order==='move'||u.order==='idle'&&u.hp<u.max*.5&&t.beacons?.length)
}
// Native route() can end on the target tile or a tile center in reach.
// If all of those are forbidden, searching the entire region cannot help.
function huntOpening(g,a,reach,avoid){
 if(!avoid.has(Le(a.x,a.z))&&g.nav.pass(a.x,a.z,0))return true
 for(let x=Math.floor(a.x-reach);x<=a.x+reach;x++)
  for(let z=Math.floor(a.z-reach);z<=a.z+reach;z++)
   if(yn(x+.5-a.x,z+.5-a.z)<=reach*reach&&g.nav.pass(x,z,0)&&!avoid.has(Le(x,z)))return true
 return false
}
// Give native A* forbidden tiles, then keep its first safe bend. Normal
// movement to the final target would smooth the route back through the screen.
function huntBend(g,u,a,screen,lane){
 const reach=Dn(u,a,g.stats(u).range)
 if(Vt(u,a)<=reach)return a
 const width=Nt(u.kind)
 const safe=p=>screen.every(({foe,r})=>
  escortGap(u,p,foe)>=Math.min(r,Math.sqrt($(u,foe))-.02))
 const clear=p=>g.nav.wide(u,p,0,width)&&safe(p)
 if(clear(a)&&(!lane||screen.every(({foe,r})=>escortGap(u,a,foe)>=Math.min(r+2,Math.sqrt($(a,foe))-.05))))return a
 if(g.nav.region(u,0)!==g.nav.region(a,0))return
 // Follow the same side of a screen, but only as far as this horse can
 // safely travel. A distant reinforcement still needs its own approach.
 const bend=path=>{
  for(let i=Math.min(path.length-1,14);i>=0;i--)if(clear(path[i]))return path[i]
 }
 if(lane?.path&&$(u,lane.leader)<8**2){
  const p=bend(lane.path)
  if(p&&$(u,p)>1&&$(p,a)<$(u,a)+16)return {...p,lead:lane.leader.id}
 }
 const avoid=new Set()
 for(const {foe,r} of screen){
  const radius=Math.min(r+.35,Math.sqrt($(foe,u))-.1)
  if(radius<=0)continue
  for(let x=Math.floor(foe.x-radius);x<=foe.x+radius;x++)
   for(let z=Math.floor(foe.z-radius);z<=foe.z+radius;z++)
    if(gi(x,z,g.height)&&yn(x+.5-foe.x,z+.5-foe.z)<radius*radius)avoid.add(Le(x,z))
 }
 if(!huntOpening(g,a,reach,avoid))return
 // Leave room for the rest of the squad around groups of moving enemies.
 // Native exposure costs prefer open edges without closing a narrow pass.
 if(lane&&!lane.risk)lane.risk=screen.map(({foe,r})=>({x:foe.x,z:foe.z,radius:r+2}))
 const path=g.nav.route(u,a,reach,0,false,lane?.risk,width,true,avoid)
 if(!path?.length||path.length>Math.sqrt($(u,a))*2+16)return
 const p=bend(path)
 if(p){
  if(lane&&!lane.path){
   lane.path=path;lane.leader=u
   return {...p,lead:u.id}
  }
  return p
 }
 // At a tight corner a horse may need to finish centering in its tile.
 if(safe(path[0]))return path[0]
}
const huntPairs=new WeakMap(),huntRest=new WeakMap(),huntRetry=new WeakMap()
// Pair two relief squads on one screened battery. Keep the axis fixed
// while they turn the corners, even if the front rider changes.
function huntPair(g,groups,guns,threats){
 const hot=guns.filter(b=>b.fort)
 let plan=huntPairs.get(g)
 const wings=plan?.ids.map(id=>groups.find(b=>b.q.id===id))
 if(plan){
  const gun=guns.find(b=>b.a.id===plan.id)
  if(!gun||hot.some(b=>b!==gun)||wings.some(b=>!b||b.riders.length<2)||$(gun.a,plan.origin)>36){
   huntPairs.delete(g)
   return
  }
  if(g.time>=plan.until){huntPairs.delete(g);return}
  // Match the second rider in each wing. The longer approach closes first.
  const second=(b,p)=>b.riders.map(u=>Math.sqrt($(u,p))).sort((a,b)=>a-b)[1]
  const near=wings.map((b,i)=>second(b,plan.points[i]))
  const left=wings.map((b,i)=>plan.close[i]?second(b,gun.a):near[i]+Math.sqrt($(plan.points[i],gun.a)))
  if(Math.min(...near)<3)plan.wait??=g.time
  for(let i=0;i<2;i++){
   const exposed=wings[i].riders.some(u=>threats.some(({foe})=>foe.kind!=='trebuchet'&&
    $(foe,u)<(te[foe.kind].range+.5)**2))
   const timeout=plan.wait!=null&&g.time>=plan.wait+(gun.fort?2:4.5)
   if(near[i]<3&&left[i]+1>=left[1-i]||exposed||timeout||
      g.time>=plan.start+12||wings[i].riders.some(u=>$(u,gun.a)<16))plan.close[i]=true
  }
  return plan
 }
 if(hot.length>1)return
 // A pair of scattered reinforcements cannot hold a flank.
 const teams=groups.filter(b=>b.riders.some(u=>b.riders.some(v=>v!==u&&$(u,v)<8**2)))
 if(teams.length<2)return
 const center=Mi(teams.flatMap(b=>b.riders))
 const {a}=hot[0]||guns.slice().sort((b,c)=>$(b.a,center)-$(c.a,center))[0]
 const pair=teams.sort((b,c)=>$(b.center,a)-$(c.center,a)).slice(0,2)
 const start=Mi(pair.map(b=>b.center)),d=Math.sqrt($(start,a))
 // A distant second squad cannot reach its flank during the rendezvous.
 if(huntRetry.get(a)>g.time||d<8||$(pair[0].center,pair[1].center)>14**2||
    pair.some(b=>b.riders.some(u=>$(u,a)<5**2)||$(b.center,a)>32**2))return
 const screen=threats.filter(({foe})=>foe.kind!=='trebuchet'&&$(foe,a)<15**2&&escortGap(start,a,foe)<7)
 if(screen.length<8)return
 huntRetry.set(a,g.time+1.5)
 const mid=Mi(screen.map(t=>t.foe)),dx=(a.x-start.x)/d,dz=(a.z-start.z)/d
 const side=u=>(u.z-mid.z)*dx-(u.x-mid.x)*dz
 pair.sort((b,c)=>side(b.center)-side(c.center))
 const points=[]
 for(const sign of [-1,1]){
  const edge=Math.max(...screen.map(({foe,r})=>sign*side(foe)+r))
  const riders=pair[points.length].riders
  let best,cost=Infinity
  for(const w of [Math.max(6,edge+1),Math.max(8,edge+3),edge+5,6])for(const depth of [3,5,0,-3]){
   const p={x:mid.x+dx*depth-sign*dz*w,z:mid.z+dz*depth+sign*dx*w}
   if(!g.nav.fits(p.x,p.z,0,Nt(riders[0].kind))||g.nav.region(p,0)!==g.nav.region(a,0))continue
   const danger=threats.filter(({foe,r})=>$(foe,p)<Math.max(r+.6,te[foe.kind].range+1)**2).length
   const score=danger*10+Math.sqrt($(p,a))+Math.sqrt($(p,pair[points.length].center))+Math.abs(depth-3)*1.5
   if(score<cost&&danger<3){best=p;cost=score}
  }
  if(!best||riders.filter(u=>huntBend(g,u,best,threats)).length<2)return
  points.push(best)
 }
 plan={id:a.id,origin:{x:a.x,z:a.z},points,ids:pair.map(b=>b.q.id),start:g.time,until:g.time+21,close:[false,false]}
 huntRetry.set(a,plan.until+5)
 huntPairs.set(g,plan)
 return plan
}
// Leave an exposed hold or a losing approach by a clear native lane.
function huntPeel(g,u,threats,blocked){
 const local=threats.filter(({foe})=>foe.kind!=='trebuchet'&&$(foe,u)<11**2)
 if(local.length<12)return false
 const exposed=local.filter(({foe,r})=>$(foe,u)<Math.max(r+.5,te[foe.kind].range+1)**2)
 if(exposed.length<2||!blocked&&u.hp>u.max*.55)return false
 const pressure=Mi(local.map(t=>t.foe)),angle=Math.atan2(u.z-pressure.z,u.x-pressure.x)
 const risk=p=>threats.reduce((s,{foe,r})=>s+Math.max(0,Math.max(r+2,te[foe.kind].range+2)-Math.sqrt($(p,foe))),0)
 let best,cost=risk(u)
 for(const d of [7,4])for(const turn of [0,.65,-.65,1.3,-1.3]){
  const p={x:u.x+d*Math.cos(angle+turn),z:u.z+d*Math.sin(angle+turn)}
  if(!g.nav.wide(u,p,0,Nt(u.kind)))continue
  const score=risk(p)+Math.max(0,Math.sqrt($(p,g.me.home))-Math.sqrt($(u,g.me.home)))*.2
  if(score<cost){best=p;cost=score}
 }
 if(!best||!g.command(u,'move',best,false))return false
 huntRest.set(u,g.time+2.5)
 return true
}
function huntStage(g,roster,p){
 const ready=new Set(p.filter(u=>huntFree(u)&&!beaconRecovering(g,g.me,u)))
 if(!ready.size)return p
 const guns=[],used=new Set(),claimed=new Set()
 for(const a of g.units)if(a.kind==='trebuchet'){
  if(huntVisible(g,a))guns.push({a,fort:huntFort(g,a)})
  else huntShots.delete(a)
 }
 if(!guns.length){huntPairs.delete(g);return p}
 roster??=tl(g,g.me)
 const threats=[]
 for(const a of g.units)if(a.hp>0&&!a.post&&!a.climb&&g.hostile(0,a.team)&&g.seen(a)&&te[a.kind].damage)
  threats.push({foe:a,r:a.kind==='trebuchet'?.7:te[a.kind].counter==='Cavalry'?3:te[a.kind].range>2?1.8:2.3})
 const groups=[]
 for(const q of roster.items){
  if(q.role!=='relief')continue
  const riders=q.members.filter(u=>{
   if(!ready.has(u))return false
   if(huntRest.get(u)>g.time||(huntOrders.get(u)?.wing&&!guns.some(({a})=>$(u,a)<2.5**2)&&huntPeel(g,u,threats,false))){
    used.add(u);return false
   }
   return true
  })
  if(riders.length)groups.push({q,riders,center:Mi(riders)})
 }
 const plan=huntPair(g,groups,guns,threats)
 for(const {q,riders,center} of groups){
  const wing=plan?.ids.indexOf(q.id)??-1
  const score=({a,fort})=>{
   if(wing>=0&&a.id===plan.id)return plan.close[wing]&&!fort&&claimed.has(a)?0:-2
   if(wing>=0&&plan.close[wing]&&$(a,plan.origin)<8**2&&!claimed.has(a))return -1
   return (claimed.has(a)?2:0)+(fort?0:1)
  }
  const cost=({a})=>Math.sqrt($(a,center))-(riders.some(u=>u.target===a.id)?6:0)
  guns.sort((l,r)=>score(l)-score(r)||cost(l)-cost(r)||l.a.id-r.a.id)
  let sent=false
  for(const {a,fort} of guns.slice(0,4)){
   const paired=wing>=0&&a.id===plan.id
   const aim=paired&&!plan.close[wing]?plan.points[wing]:a
   const screen=threats.filter(({foe})=>foe!==a&&riders.some(u=>escortGap(u,aim,foe)<18))
   const dense=paired||riders.length>1&&screen.filter(({foe})=>escortGap(center,a,foe)<6).length>=3
   const lane=dense?{}:null
   if(dense){
    const rank=u=>Math.sqrt($(u,a))-(huntOrders.get(u)?.id===a.id&&huntOrders.get(u).lead===u.id?4:0)
    riders.sort((u,v)=>rank(u)-rank(v)||u.id-v.id)
   }
   for(const u of riders){
    const point=huntBend(g,u,aim,screen,lane)
    if(!point)continue
    if((u.order!=='attack'||u.target!==a.id)&&!g.command(u,'attack',a,false))continue
    const order={id:a.id,x:point.x,z:point.z,lead:point.lead}
    if(paired){order.wing=wing?1:-1;order.phase=aim===a?'close':'flank'}
    huntOrders.set(u,order)
    u.focus=a.id
    used.add(u);sent=true
   }
   if(sent){
    claimed.add(a)
    const task=fort?.kind==='tower'?'saveTower':fort?'saveKeep':'huntTreb'
    Object.assign(q.state,{task,issued:g.time,point:{x:a.x,z:a.z},until:0})
    break
   }
  }
  // Don't let a generic siege or cover order undo a blocked approach.
  for(const u of riders)if(!used.has(u)){
   if(!(wing>=0&&huntPeel(g,u,threats,true))&&u.order!=='hold')g.command(u,'hold',null,false)
   used.add(u)
  }
  if(!sent)Object.assign(q.state,{task:'huntBlocked',issued:g.time,point:center,until:0})
 }
 return p.filter(u=>!used.has(u))
}
function huntOrder(g,u){
 const point=huntOrders.get(u),a=g.get(u.target)
 // A native aid or guard order can also target a trebuchet. Only recover
 // our own persisted attack while waiting for the first post-load scan.
 if(!point&&(a?.kind!=='trebuchet'||!huntFree(u)||
    !['huntTreb','saveTower','saveKeep'].includes(g.me.squads?.[u.squad]?.task)))return false
 if(!huntFree(u)||!g.me.orders.army||g.me.policy.army==='muster'||!huntVisible(g,a)){
  g.idle(u)
  return true
 }
 if(!point||point.id!==a.id)return true
 if(u.swing&&g.resolveSwing(u))return true
 if(Vt(u,a)<=Dn(u,a,g.stats(u).range)+.001){
  u.angle=Math.atan2(a.x-u.x,a.z-u.z)
  u.action='attack'
  if(u.cd<1e-4)g.beginStrike(u,a)
 }else if($(u,point)>.0025&&g.nav.pass(point.x,point.z,0)){
  u.route=u.detour=null
  g.move(u,point,.04)
 }
 return true
}

// Only the player's Steward. Reserve nearby owned towns before scout screens
// or ordinary formation refreshes can take their defenders away.
function havenStage(g,t,roster,p){
 if(t.id||!t.orders.army)return p
 const used=new Set(),free=u=>!used.has(u)&&!u.rd&&!u.mission&&!u.raidUntil&&!u.breakthrough&&ms(u)&&
  (!u.tactic||u.tactic==='patrol')&&/^(field|watch|patrol|relief)/.test(u.squad)
 const units=p.filter(free),hall=g.get(t.hall)
 const threat=g.get(t.threat),urgent=g.time-hall?.hit<5||threat&&g.seen(threat)&&$(t.home,threat)<10**2
 const mounted=units.some(u=>u.squad.startsWith('relief'))
 const towns=g.sites.filter(s=>s.owner===0&&g.get(s.fort)?.hp>0&&$(s,t.home)<=36**2)
 const alarms=[]
 for(const s of towns){
  const fort=g.get(s.fort),foes=[]
  g.nearby(s,Ur+4,a=>{if(a.type==='unit'&&a.hp>0&&!a.post&&a.kind!=='villager'&&g.hostile(0,a.team)&&g.seen(a))foes.push(a)})
  const hot=s.contested||g.time-fort.hit<5||foes.some(a=>$(a,s)<(Ur+2)**2)
  // Keep covering visible resistance just outside the capture circle.
  const closing=foes.length&&units.some(u=>u.squad.startsWith('relief')&&$(u,s)<14**2&&
    t.squads[u.squad]?.task==='cover'&&g.time-t.squads[u.squad].issued<=1.5)
  if(hot||closing)alarms.push({s,foes})
 }
 alarms.sort((a,b)=>b.s.progress-a.s.progress||+b.s.contested-+a.s.contested||b.foes.length-a.foes.length)
 let budget=Math.max(0,units.length-(urgent?5:3))
 for(const s of [...alarms.map(a=>a.s),...towns.filter(s=>!alarms.some(a=>a.s===s))]){
  const hot=alarms.some(a=>a.s===s)
  const fort=g.get(s.fort)
  // A nearby patrol can take the empty fort before contact. Count troops
  // en route too, and leave a mobile reserve for the Hall.
  const slots=Math.min(Dr(t,fort),mounted?1:3)
  const filled=g.postCount(fort)
  if((filled>=Math.max(1,slots)&&(!hot||mounted))||!budget||!hot&&(urgent||t.rallyUntil>g.time||t.policy.army==='campaign'))continue
  const score=u=>(filled&&!zs(u.kind)?500:0)+$(u,s)+(u.squad.startsWith('watch')?500:0)-(u.destination&&$(u.destination,s)<Ur**2?1800:0)
  const foot=units.filter(u=>free(u)&&(hot||!filled||(Jt(u.kind)||zs(u.kind))&&slots>filled)&&!te[u.kind].mounted&&(!u.squad.startsWith('watch')||hot)&&$(u,s)<38**2)
  const pressure=alarms.find(a=>a.s===s)
  const sorted=foot.sort((a,b)=>score(a)-score(b))
  // Count soldiers already inside. Keep the last Watch together when
  // a patrol is available rather than peeling off a lone reinforcement.
  const inside=fort.seats.map(id=>g.get(id)).filter(u=>u?.hp>0&&te[u.kind]?.damage)
  const reserve=sorted.filter(u=>!u.squad.startsWith('watch'))
  const detail=hot&&!mounted?Math.max(3,sallyNeed(g,pressure.foes,inside,reserve)):hot?3:2
  for(const u of (detail>3?reserve:sorted).slice(0,Math.min(budget,detail))){
   const d=Math.sqrt($(u,s)),point=mc(g,t,{x:s.x+5*(u.x-s.x)/(d||1),z:s.z+5*(u.z-s.z)/(d||1)},u)
   if(!point||$(s,point)>6**2)continue
   if(!u.squad.startsWith('watch')&&(d<=Ur||u.squad.startsWith('patrol'))&&(Jt(u.kind)||zs(u.kind)&&slots>1)&&!(fort.blockPost>g.time)&&Dr(t,fort)&&g.postCount(fort)<slots&&g.command(u,'post',fort,false)){
    used.add(u);budget--;if(g.postCount(fort)>=slots)break;continue
   }
   if(d<=6.4){if(u.order!=='hold')g.command(u,'hold',null,false)}
   else if(u.order!=='move'||!u.destination||$(u.destination,s)>6**2)g.command(u,'move',point,false)
   used.add(u);budget--
  }
 }
 for(const q of roster.items){
  if(q.role!=='relief')continue
  const riders=q.members.filter(u=>units.includes(u)&&free(u))
  if(!riders.length)continue
  const region=g.nav.region(riders[0],0)
  if(!region||riders.some(u=>g.nav.region(u,0)!==region))continue
  const alarm=urgent?undefined:alarms.find(a=>g.nav.region(Hs(a.s),0)===region&&riders.some(u=>$(u,a.s)<=42**2))
  const targets=[]
  for(const u of riders)g.nearby(u,10,a=>{
   if(havenShooter(g,u,a)&&!targets.includes(a))targets.push(a)
  })
  const mark=rn(targets,riders[0],null,(u,a)=>$(u,a)-(riders.some(v=>v.focus===a.id)?40:0)-(te[a.kind].range>=5.5?55:0))
  const openings=[]
  if(!mark&&q.state.task==='cover'&&g.time-q.state.issued<=1.5)
   for(const u of riders)g.nearby(u,15,a=>{if(sallyOpening(g,u,a,true))openings.push(a)})
  const opening=rn(openings,riders[0])
  const spear=opening||rn([threat,g.get(t.flank)],riders[0],a=>escortPike(g,a)&&
   $(a,t.home)<22**2&&$(a,riders[0])<=12**2&&g.nav.region(a,0)===region)
  if(!mark&&!alarm&&!spear||!mark&&riders.length>budget)continue
  // A lone rider can fight back locally, but a scout report alone is no charge order.
  if(riders.length===1&&(!mark||$(mark,riders[0])>6**2)&&!alarm?.s.contested)continue
  if(urgent&&(!mark||$(mark,t.home)>16**2))continue
  const center=alarm?.s||mark||spear,near=[]
  g.nearby(center,14,a=>{if(a.type==='unit'&&a.hp>0&&!a.post&&a.kind!=='villager'&&g.hostile(0,a.team)&&g.seen(a))near.push(a)})
  const pike=rn(near,t.home,a=>escortPike(g,a))
  const shot=rn(near,riders[0],a=>te[a.kind].role==='Ranged'&&$(a,riders[0])<=30**2&&$(a,t.home)<=36**2)
  const flank=opening&&(sallyFlank(g,riders[0],opening)||opening)
  const aim=mark||shot||flank||(alarm?rn(alarm.foes,alarm.s,a=>!escortPike(g,a))||Hs(alarm.s):
   ta(g,t.home,Math.atan2(spear.x-t.home.x,spear.z-t.home.z),Math.max(3,Math.sqrt($(spear,t.home))-5),4))
  const point=mc(g,t,aim,riders[0])
  if(!point||$(point,aim)>25)continue
  if(!urgent&&(pike||near.length>=2||alarm?.s.contested)&&budget>riders.length){
   // Keep a fourth defender in reserve when expanding beyond the initial detail.
   const spare=budget-riders.length
   budget-=escortFoot(g,t,units,used,free,pike||aim,spare>4?spare-1:spare,riders,near)
  }
  for(const u of riders){
   if(!u.guard||u.order!=='guard'||$(u.guard,point)>16)g.command(u,'guard',point,false)
   used.add(u);budget--
  }
  Object.assign(q.state,{task:'cover',issued:g.time,point,until:0})
 }
 return p.filter(u=>!used.has(u))
}
function havenShooter(g,u,a){
 return a?.type==='unit'&&a.hp>0&&!a.post&&!a.climb&&te[a.kind].role==='Ranged'&&g.hostile(0,a.team)&&
  g.seen(a)&&$(u,a)<=100&&($(a,g.me.home)<=28**2||g.sites.some(s=>s.owner===0&&$(s,g.me.home)<=36**2&&$(a,s)<=14**2))&&
  g.nav.region(a,0)===g.nav.region(u,0)
}
function havenFocus(g,u){
 if(u.team||u.manual||u.post||u.order!=='guard'||!u.guard||!u.squad?.startsWith('relief')||
    u.forward||u.rd||u.mission||u.aidUntil||u.raidUntil||!te[u.kind].mounted||te[u.kind].range>=2||
    !g.me.orders.army||g.me.policy.army==='muster')return
 const q=g.me.squads[u.squad]
 if(q?.task!=='cover'||g.time-q.issued>1.5)return
 const ok=a=>havenShooter(g,u,a)&&$(u.guard,a)<=64
 const prev=g.get(u.focus)
 if(ok(prev)&&($(u,prev)<4||te[prev.kind].range>=5.5))return prev
 const candidates=[]
 g.nearby(u,10,a=>{if(ok(a))candidates.push(a)})
 if(!candidates.length){
  const openings=[]
  g.nearby(u,12,a=>{if($(u.guard,a)<10**2&&sallyOpening(g,u,a))openings.push(a)})
  return rn(openings,u)
 }
 return rn(candidates,u,null,(v,a)=>$(v,a)-(a===prev?16:0)-(te[a.kind].range>=5.5?45:0))
}

// Send a small mixed foot detail to the same fight. Keep the remaining army
// available for independent alarms and never move posted or assigned troops.
function escortFoot(g,t,units,used,free,aim,limit,riders,foes){
 const ready=units.filter(u=>free(u)&&!te[u.kind].mounted&&te[u.kind].damage&&
  /^(watch|field)/.test(u.squad)&&$(u,aim)<40**2&&
  (!u.focus||!g.get(u.focus)||$(g.get(u.focus),aim)<12**2))
 const rank=u=>$(u,aim)-(u.guard&&$(u.guard,aim)<64?800:0)
 ready.sort((a,b)=>rank(a)-rank(b))
 const count=Math.min(limit,Math.max(4,sallyNeed(g,foes,riders,ready)))
 const selected=[]
 for(const u of ready){
  if(selected.length>=count)break
  const point=mc(g,t,aim,u)
  if(!point||$(point,aim)>16)continue
  if(u.order!=='guard'||!u.guard||$(u.guard,point)>9){
   if(!g.command(u,'guard',point,false))continue
  }
  used.add(u);selected.push(u)
 }
 return selected.length
}
function escortPike(g,a){
 return a?.type==='unit'&&a.hp>0&&!a.post&&!a.climb&&te[a.kind].counter==='Cavalry'&&g.hostile(0,a.team)&&g.seen(a)
}
// Distance from a visible spear to the rider's proposed approach.
function escortGap(u,b,a){
 const dx=b.x-u.x,dz=b.z-u.z
 const k=Math.min(1,Math.max(0,((a.x-u.x)*dx+(a.z-u.z)*dz)/(dx*dx+dz*dz||1)))
 return Math.hypot(a.x-u.x-k*dx,a.z-u.z-k*dz)
}
function escortBypass(g,u,l){
 if(u.team||u.manual||u.post||!u.guard||u.order!=='guard'||!u.squad?.startsWith('relief')||
    !ou(u.kind)||u.rd||u.forward||u.mission||u.aidUntil||u.raidUntil||!g.me.orders.army||g.me.policy.army==='muster')return false
 const state=g.me.squads[u.squad]
 if(state?.task!=='cover'||g.time-state.issued>1.5)return false
 const b=l&&g.seen(l)?l:u.guard
 const wall=[]
 g.nearby(u,8,a=>{if(escortPike(g,a)&&!(l===a&&sallyOpening(g,u,a)))wall.push(a)})
 if(!wall.some(a=>escortGap(u,b,a)<3))return false
 if(escortPike(g,l)&&$(u,l)>16&&escortGap(u,u.guard,l)>3){
  u.focus=0;u.detour=u.route=null
  if($(u,u.guard)>1)g.move(u,u.guard,.4,true)
  return true
 }
 if(l&&havenShooter(g,u,l)&&Vt(u,l)<=Dn(u,l,g.stats(u).range))return false
 // Sidestep toward the clearer edge. If both edges are blocked, stay
 // behind the infantry instead of advancing into the spear line.
 const angle=Math.atan2(b.x-u.x,b.z-u.z)
 let best,score=-Infinity
 for(const turn of [.85,-.85,1.4,-1.4,2,-2,Math.PI]){
  const p={x:u.x+4*Math.sin(angle+turn),z:u.z+4*Math.cos(angle+turn)}
  if($(p,u.guard)>13**2||!g.nav.wide(u,p,0,Nt(u.kind)))continue
  const safety=Math.min(5,...wall.map(a=>Math.sqrt($(p,a))))
  if(wall.some(a=>escortGap(u,p,a)<Math.min(2.8,Math.sqrt($(u,a))-.05)))continue
  const value=safety*2-Math.sqrt($(p,b))-.25*Math.sqrt($(p,g.me.home))
  if(value>score){best=p;score=value}
 }
 if(!best)return escortPike(g,l)&&Vt(u,l)>Dn(u,l,g.stats(u).range)
 u.focus=0;u.detour=u.route=null
 g.move(u,best,.3,true)
 return true
}

// Scouts sample visible positions once per Steward decision. Never consult a hidden route.
function scoutScreen(g,t){
 if(t.id)return
 if(!t.orders.army||t.policy.army==='muster'){delete t.scoutScreen;return}
 const last=t.scoutScreen
 const previous=new Map(last&&g.time-last.at<=2?last.samples.map(p=>[p.id,p]):[])
 const seen=new Map(), incoming=[]
 for(const scout of g.armies[0]){
  if(scout.hp<=0||scout.post||!wo('eyes',scout.kind))continue
  const radius=te[scout.kind].vision+lcSight(t,scout)
  g.nearby(scout,radius,a=>{
   if(a.type!=='unit'||a.hp<=0||a.post||!g.hostile(0,a.team)||a.kind==='villager'||seen.has(a.id)||
      $(a,scout)>radius**2||!g.seen(a))return
   const d=Math.sqrt($(a,t.home))
   if(d>60||d<15||seen.size>=64)return
   const before=previous.get(a.id)
   seen.set(a.id,{id:a.id,x:a.x,z:a.z})
   if(before&&Math.sqrt($(before,t.home))-d>=.5)incoming.push(a)
  },true)
 }
 // A single ordinary contact cannot pull the line. Require a local group or approaching siege.
 const lead=rn(incoming,t.home,a=>te[a.kind].role==='Siege'||incoming.some(b=>a!==b&&$(a,b)<100))
 let warning=last?.warning
 if(warning&&g.time-warning.at>=9)warning=undefined
 if(lead){
  const count=incoming.filter(a=>$(a,lead)<100).length
  warning={x:lead.x,z:lead.z,at:g.time,count}
 }
 if(seen.size||warning)t.scoutScreen={at:g.time,samples:[...seen.values()],warning}
 else delete t.scoutScreen
 return warning
}
// Buy one extra home tower only for a fresh, substantial approach on an uncovered side.
function scoutTower(g,t,w,angle){
 if(!t.orders.economy||g.lcPrompt||t.age<2||w.count<3||w.at!==g.time||$(w,t.home)<24**2||
    g.time<t.canBuildAt||g.time<t.sleep.tower||g.time<t.sleep.scoutTower||t.lc?.wait||
    t.cap-t.pop-t.reserved<4)return
 const forts=g.towns[0].filter(b=>b.hp>0&&['tower','keep'].includes(b.kind)&&$(b,t.home)<19**2)
 const aim=ta(g,t.home,angle,10,0)
 if(forts.length>=3||forts.some(b=>!b.done||$(b,aim)<9**2))return
 const cost=lcCosts(g,t,'tower').each
 if(!il(t,{...cost,wood:cost.wood+250,stone:cost.stone+150},1))return
 // Avoid competing with production or leading a worker into an active raid.
 const worker=rn(g.workers[0],aim,u=>u.hp>0&&!u.manual&&!u.rd&&!u.post&&!u.load&&!Mo(g,u)&&
  ['idle','gather'].includes(u.order)&&!(u.safeUntil>g.time)&&$(u,t.home)<16**2)
 if(!worker)return
 t.sleep.scoutTower=g.time+12
 const site=py(g,t,'tower',aim)
 if(!site||forts.some(b=>$(b,site)<7**2))return
 let unsafe=false
 g.nearby(site,12,a=>{if(g.hostile(0,a.team)&&g.seen(a))unsafe=true})
 if(unsafe||g.build(t,'tower',[site],[worker],true))return
 t.canBuildAt=g.time+8
 t.sleep.scoutTower=g.time+180
 g.log('Scout report · Building a Guard Tower on the threatened approach.','Hammer',site.x,site.z)
}
function scoutStage(g,t,roster,p,warning,urgent){
 const staged=new Set()
 if(t.id||t.beacons||t.rallyUntil>g.time)return staged
 const threat=g.get(t.threat)
 // An actual raid takes precedence. Do not let the ordinary sighting order send
 // riders straight into distant contacts when the scout report lapses.
 if(urgent&&(!threat||$(threat,t.home)<16**2||g.time-g.get(t.hall)?.hit<5))return staged
 if(!warning&&(!threat||$(threat,t.home)<17**2||!g.seen(threat)))return staged
 if(threat&&warning&&(warning.x-t.home.x)*(threat.x-t.home.x)+(warning.z-t.home.z)*(threat.z-t.home.z)<=0)warning=null
 const contact=warning||threat
 const angle=Math.atan2(contact.x-t.home.x,contact.z-t.home.z)
 const available=new Set(p.filter(u=>!u.focus&&!u.mission&&!u.rd&&!u.raidUntil&&!u.breakthrough&&
  !u.tactic&&['guard','idle'].includes(u.order)&&$(u,t.home)<25**2))
 let line=0,companies=0
 if(warning){
  scoutTower(g,t,warning,angle)
  // Form inside the perimeter. Use an existing tower or keep when one covers this direction.
  const front=ta(g,t.home,angle,10,0)
  const fort=rn(g.towns[0],front,b=>b.done&&b.hp>0&&['tower','keep'].includes(b.kind)&&$(b,front)<6**2)
  for(const role of ['field','watch'])for(const s of roster.items){
   if(companies>=(warning.count>=6?2:1)||s.role!==role||s.state.site||
     !['field','watch','screen',undefined].includes(s.state.task))continue
   const team=s.members.filter(u=>available.has(u))
   if(!team.length||team.length!==s.members.length)continue
   const aim=fort?ta(g,fort,angle,1.5,companies?-3:3):ta(g,t.home,angle,10,companies?4:0)
   const point=mc(g,t,aim,team[0])
   if(!point||$(point,t.home)>15**2||$(point,warning)>$(t.home,warning))continue
   pc(g,t,s,team,point,'screen',angle,'line','guard',3)
   if(s.state.task==='screen'){staged.add(s.id);line+=team.length;companies++}
  }
 }
 let sent=false
 for(const s of roster.items){
  if(s.role!=='relief')continue
  const team=s.members.filter(u=>available.has(u))
  if(!team.length||team.length!==s.members.length)continue
  const center=Mi(team),region=g.nav.region(team[0],0)
  // A single flank group, with at least as many defenders left on the line.
  if(!sent&&warning&&line>=Math.max(3,team.length)&&team.length>=2&&
     team.every(u=>wo('horse',u.kind)&&u.hp>=u.max*.6&&region&&g.nav.region(u,0)===region)&&
     g.nav.region(warning,0)===region&&!t.flank){
   const prior=s.state.task==='wing'&&s.state.point?s.state.point:center
   const side=(prior.x-t.home.x)*Math.cos(angle)-(prior.z-t.home.z)*Math.sin(angle)>=0?1:-1
   for(const sign of [side,-side]){
    const aim=ta(g,t.home,angle,11,sign*8),point=mc(g,t,aim,team[0])
    if(!point||$(aim,point)>9||$(point,t.home)>16**2||$(point,warning)<7**2)continue
    pc(g,t,s,team,point,'wing',angle,'wedge','guard',3)
    if(s.state.task==='wing'){sent=true;staged.add(s.id);break}
   }
  }
  if(!staged.has(s.id)&&threat){
   zu(g,t,s,team,g.targetFor(t))
   staged.add(s.id)
  }
 }
 return staged
}

// A mounted guard can acquire a target while still travelling to its post.
// Keep a distant chase from overriding the formation destination indefinitely.
function scoutOverreach(g,u,foe){
 if(!foe||u.team||!u.guard||u.manual||u.order!=='guard'||!u.squad||
    u.mission||u.post||u.forward||u.rd||u.aidUntil||u.raidUntil)return false
 const task=g.me.squads?.[u.squad]?.task
 if(!u.squad.startsWith('relief')&&(!/^(watch|field)/.test(u.squad)||!['screen','intercept','flank'].includes(task)))return false
 const home=g.me.home
 return $(foe,home)>17**2&&$(foe,u.guard)>8**2&&$(foe,home)>$(u,home)&&Vt(u,foe)>Dn(u,foe,g.stats(u).range)
}

// Acute automatic-work rescue. No global scan or resource/research override.
const stBuilderCalls=new WeakMap(),stBuilderRecover=new WeakMap();
function stBuilderEscape(g,t,u,a){
 if(t.id||!t.orders.economy||u.kind!=="villager"||u.hp<=0||u.manual||u.post||u.rd||u.climb||
    !["build","repair"].includes(u.order)||!g.seen(a)||(stBuilderRecover.get(u)??0)>g.time)return false;
 const site=g.get(u.target);
 if(!site||site.team!==0||site.kind==="hall"||site.id===t.hall)return false;
 let incidents=stBuilderCalls.get(g);
 if(!incidents){incidents=new Map();stBuilderCalls.set(g,incidents);}
 incidents.set(site.id,g.time+14);
 if(incidents.size>96)incidents.delete(incidents.keys().next().value);
 const radius=Nt(u.kind),region=g.nav.region(u,0),away=Math.atan2(u.z-a.z,u.x-a.x);
 if(!region)return false;
 let chosen=null,best=Infinity;
 for(const len of [4.5,6.5,8.5])for(const turn of [0,-.65,.65,-1.22,1.22]){
   const p={x:u.x+Math.cos(away+turn)*len,z:u.z+Math.sin(away+turn)*len};
   if($(p,a)<$(u,a)+16||stWorkRisk(g,t,p)||!g.nav.fits(p.x,p.z,0,radius)||g.nav.region(p,0)!==region||!g.nav.wide(u,p,0,radius))continue;
   if([.33,.66].some(f=>$(a,{x:u.x+(p.x-u.x)*f,z:u.z+(p.z-u.z)*f})<$(a,u)))continue;
   const score=len+Math.sqrt($(p,t.home))*.12;
   if(score<best){best=score;chosen=p;}
 }
 if(!chosen||!g.command(u,"move",chosen,false))return false;
 stBuilderRecover.set(u,g.time+14);u.safeUntil=Math.max(u.safeUntil??0,g.time+8);
 g.stTrace?.("builder-escape",u.id,site.id,site.kind,a.id,[chosen.x,chosen.z]);
 return true;
}
function stBuilderReassignBlocked(g,u,verb,site,manual){
 if(manual||u?.team!==0||u.kind!=="villager"||u.manual||u.rd||u.post||!["build","repair"].includes(verb)||!site)return false;
 const t=g.teams[0];
 if(!t.orders.economy||site.kind==="hall"||site.id===t.hall)return false;
 return (stBuilderCalls.get(g)?.get(site.id)??0)>g.time&&stWorkRisk(g,t,site);
}
// Human Steward only. Remember the last visible position, never follow a hidden unit.
function beaconHit(g,u,shot){
 const t=g.me, a=g.get(shot?.from)
 if(!a||a.type!=='unit'||a.post||!g.hostile(0,a.team))return
 const visible=g.seen(a)
 if(visible&&u.kind==="villager")stBuilderEscape(g,t,u,a)
 if(visible&&u.type==="unit")beaconBreak(g,u,a)
 if(t.orders.army&&t.policy.army!=="muster"&&visible&&u.hp>0&&u.guard&&!u.manual&&u.order==='guard'&&!u.tactic&&!u.forward&&!u.mission&&!u.post&&
    !u.rd&&!u.aidUntil&&!u.raidUntil&&te[u.kind]?.damage&&te[u.kind].range<2&&$(u.guard,a)<=36&&$(u,a)<=36)u.beaconFoe=a.id
 // Use the existing Steward retreat for workers under fire, including shots beyond its five-tile search.
 if(u.kind==='villager'&&t.orders.army&&t.policy.army!=='muster'&&t.orders.economy&&u.hp>0&&
    !u.manual&&!u.post&&!u.rd&&['idle','gather'].includes(u.order)&&!(u.safeUntil>g.time)&&
    visible&&$(u,a)>25&&$(u,t.home)<=26**2&&$(a,t.home)>$(u,t.home)){
  const dx=u.x-t.home.x,dz=u.z-t.home.z,len=Math.max(1,Math.hypot(dx,dz))
  if(g.command(u,'move',{x:t.home.x-5.5*dx/len,z:t.home.z-5.5*dz/len},false))u.safeUntil=g.time+12
 }
 const civilian=u.type==='building'||u.kind==='villager'
 if(!t.orders.army||t.policy.army==='muster'||u.forward||u.mission||u.rd||u.site||u.outpost!=null||
    $(u,t.home)>(civilian?26:16)**2)return
 const point=visible&&$(a,t.home)<=30**2?a:u
 const calls=t.beacons??=[]
 let slot=calls.findIndex(b=>b.id===a.id)
 if(slot<0)slot=calls.findIndex(b=>$(b,point)<100)
 if(slot<0&&calls.length===2){
   slot=calls[0].at<=calls[1].at?0:1
   if(g.time-calls[slot].at<4)return
 }
 calls[slot<0?calls.length:slot]={id:a.id,x:point.x,z:point.z,at:g.time}
}
function beaconCounter(g,u){
 const a=g.get(u.beaconFoe)
 if(g.me.orders.army&&g.me.policy.army!=='muster'&&u.guard&&!u.manual&&!u.post&&!u.forward&&!u.mission&&!u.tactic&&u.order==='guard'&&
    g.time-u.hit<3&&a?.type==='unit'&&a.hp>0&&!a.post&&g.hostile(0,a.team)&&g.seen(a)&&$(a,u.guard)<=36&&$(u,u.guard)<=36)return a
 void(u.beaconFoe=undefined)
}
function beaconMarch(t,u,b){
 const state=t.squads?.[u.squad]
 return u.squad?.startsWith('watch')&&state?.task==='intercept'&&state.point&&$(state.point,b)<=25&&
  u.hp>0&&!u.post&&!u.manual&&!u.mission&&!u.forward&&!u.rd&&!u.raidUntil&&!u.aidUntil&&(u.order==='march'||u.order==='guard'&&te[u.kind].range>2&&u.guard&&$(u.guard,b)<=te[u.kind].range**2)
}
function beaconCalls(g,t){
 if(t.id||!t.beacons)return []
 if(!t.orders.army||t.policy.army==='muster'){delete t.beacons;return []}
 // Only an existing Watch march can outlive the 21 second dispatch window.
 // Its fixed destination and hard deadline cannot be refreshed by sightings.
 const live=t.beacons.filter(b=>g.get(b.id)?.hp>0&&g.hostile(0,g.get(b.id).team))
 t.beacons=live.filter(b=>g.time-b.at<21)
 if(!t.beacons.length&&!t.siegeThreat&&t.danger<4){
  t.beacons=live.filter(b=>g.time-b.at<33&&(!t.threat||t.threat===b.id)&&
   g.armies[0].some(u=>beaconMarch(t,u,b)))
 }
 if(!t.beacons.length){delete t.beacons;return []}
 return t.beacons
}
function beaconAssign(g,t,roster,p,calls,main,siege,urgent){
 const orders=new Map()
 if(t.id||(!calls.length&&!urgent))return orders
 const available=new Set(p.filter(u=>!u.mission&&!u.rd&&!u.raidUntil))
 const groups=roster.items.filter(s=>['watch','relief'].includes(s.role)&&s.members.some(u=>available.has(u)))
 if(calls.length&&g.time-calls[0].at>=21&&!urgent){
  for(const s of groups){
   const b=calls.find(b=>s.members.some(u=>available.has(u)&&beaconMarch(t,u,b)))
   if(b)orders.set(s.id,b)
  }
  return orders
 }
 // Preserve normal siege hunting and mass defence. Reserve these groups from posting.
 const heavy=siege||urgent&&(t.danger>=4||main&&$(main,t.home)<81||g.time-(g.get(t.hall)?.hit??-100)<5)
 if(heavy||!calls.length){
   for(const s of groups)orders.set(s.id,null)
   return orders
 }
 // Preserve the existing rider approach while it has a single reliable contact.
 if(calls.length===1&&main?.id===calls[0].id&&!urgent&&!t.flank&&
    groups.some(s=>s.role==='relief'&&s.members.filter(u=>available.has(u)&&g.nav.region(u,0)&&g.nav.region(u,0)===g.nav.region(main,0)).length>=2)&&
    !g.towns[0].some(b=>g.time-b.hit<5)){
   for(const s of groups)if(s.role==='relief')orders.set(s.id,null)
   return orders
 }
 // Choose the nearest reachable incident for the first squad, then cover the other.
 // Keep units with their current assignment to avoid swapping flanks mid-approach.
 const ranked=['relief','watch'].flatMap(role=>groups.filter(s=>s.role===role).slice(0,calls.length))
 const primary=ranked[0]
 if(calls.length===2&&ranked.length===1&&Math.abs(calls[0].at-calls[1].at)>4){
  calls=[calls[0].at>calls[1].at?calls[0]:calls[1]]
 }
 if(calls.length===2&&primary){
  const members=primary.members.filter(u=>available.has(u))
  const cost=b=>{
   const connected=members.some(u=>g.nav.region(u,0)===g.nav.region(b,0))
   const assigned=primary.state.task==='intercept'&&primary.state.point&&$(primary.state.point,b)<25
   return (connected?0:100)+(assigned?-10:0)+Math.sqrt($(Mi(members),b))
  }
  if(cost(calls[1])<cost(calls[0]))calls=[calls[1],calls[0]]
 }
 ranked.forEach((s,j)=>orders.set(s.id,calls[j%calls.length]))
 return orders
}
function beaconSend(g,t,s,units,b){
 if(!b)return false
 // In the grace period leave the original marching formation alone. Never send new troops.
 if(g.time-b.at>=21)return s.role==='watch'&&units.some(u=>beaconMarch(t,u,b))
 const free=units.filter(u=>!u.mission&&!u.rd&&!u.raidUntil)
 if(!free.length)return false
 if(g.nav.region(b,0)!==g.nav.region(free[0],0)&&g.nav.region(b,0)){
  if(sallyVolley(g,t,s,free,b))return true
  zu(g,t,s,free,g.targetFor(t))
  return true
 }
 if(s.role==='relief'&&!t.flank){
  const main=g.get(t.threat)
  if(main&&(main.id===b.id||$(main,b)<100))return false
  // Retain a valid intercept instead of re-forming in mid-stride on a lost sighting.
  if(!t.threat&&s.state.task==='intercept'&&s.state.point&&$(s.state.point,b)<9&&free.every(u=>u.order==='guard'&&u.guard&&$(u.guard,b)<25))return true
 }
 const point=mc(g,t,b,free[0])
 if(!point||$(point,b)>25)return false
 const angle=Math.atan2(b.x-t.home.x,b.z-t.home.z)
 pc(g,t,s,free,point,'intercept',angle,s.role==='watch'?'line':'wedge','march',3)
 return true
}
function beaconCheck(state,objects){
 const invalid=()=>{throw Error('Invalid town response')}
 const id=n=>{
  if(!Number.isSafeInteger(n)||n<=0||n>=state.id)return false
  const a=objects.get(n)
  return !a||a.type==='unit'&&state.teams[a.team]?.alliance!==state.teams[0].alliance
 }
 for(const t of state.teams)if(t.scoutScreen!==undefined){
  const screen=t.scoutScreen,now=state.ticks*Wt
  const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&gi(p.x,p.z,state.options.height??128)&&$(p,t.home)<=3601
  if(t.id||!screen||!Number.isFinite(screen.at)||screen.at<0||screen.at>now||
   !Array.isArray(screen.samples)||screen.samples.length>64||screen.samples.some(p=>!valid(p)||!id(p.id)))invalid()
  const w=screen.warning
  if(w!==undefined&&(!valid(w)||!Number.isFinite(w.at)||w.at<0||w.at>screen.at||!Number.isInteger(w.count)||w.count<1||w.count>64))invalid()
 }
 for(const t of state.teams)if(t.beacons!==undefined){
  if(t.id||!Array.isArray(t.beacons)||t.beacons.length>2||t.beacons.length===2&&t.beacons[0]?.id===t.beacons[1]?.id)invalid()
  for(const b of t.beacons)if(!id(b?.id)||!Number.isFinite(b.at)||b.at<0||b.at>state.ticks*Wt||
     !Number.isFinite(b.x)||!Number.isFinite(b.z)||!gi(b.x,b.z,state.options.height??128)||$(b,t.home)>901)invalid()
 }
 for(const u of state.entities)if(u.beaconRest!==undefined&&(!Number.isFinite(u.beaconRest)||u.beaconRest<0||u.beaconRest>state.ticks*Wt+21||u.team!==0||u.type!=='unit'))invalid()
 for(const u of state.entities)if(u.beaconFoe!==undefined&&(!id(u.beaconFoe)||u.team!==0||u.type!=='unit'))invalid()
}
function beaconWithdraw(g,t){
 // Finish withdrawing instead of idling just inside the attacker's reach.
 if(!t.id&&t.orders.army&&t.beacons&&t.danger<4&&t.policy.army!=='muster'){
  for(const u of g.armies[0])if(u.beaconRest>g.time&&u.order==='idle'&&u.hp<u.max*.5&&
    !u.manual&&!u.post&&!u.mission&&!u.forward&&!u.rd&&!u.aidUntil&&!u.raidUntil&&$(u,t.home)>64){
   const threat=t.beacons.map(b=>g.get(b.id)).find(a=>a?.type==='unit'&&g.hostile(0,a.team)&&g.seen(a)&&$(a,u)<(g.stats(a).range+3)**2)
   if(threat)beaconEscape(g,u,threat)
   else {
    const home=mc(g,t,t.home,u)
    if(home)g.command(u,'move',home,false)
   }
  }
 }
}
function beaconBreak(g,u,a){
 // A foot guard under sustained ranged fire must not walk alone into a losing duel.
 if(!u.squad?.startsWith('watch')||u.manual||u.post||u.mission||u.forward||u.rd||u.aidUntil||u.raidUntil||u.climb||u.rxUntil>g.time||
   !['march','guard'].includes(u.order)&&!(u.order==='idle'&&u.beaconRest>g.time)||u.hp<=0||u.hp>u.max*.8||$(u,g.me.home)<36||
   g.me.squads?.[u.squad]?.task!=='intercept'||!g.me.beacons?.length||g.me.danger>=4||
   te[a.kind].range<3||g.me.policy.army==='muster'||!g.me.orders.army)return
 beaconEscape(g,u,a)
}
function beaconEscape(g,u,a){
 // First clear the attacker's range. Turning directly toward the Hall can cross the attacker's path.
 const delta=Math.atan2(u.x-a.x,u.z-a.z)
 let dest,best=-Infinity
 const home=g.me.home, clear=g.stats(a).range+2
 for(const turn of [0,.55,-.55,1.1,-1.1,1.5,-1.5]){
  const p=g.nav.open({x:u.x+Math.sin(delta+turn)*clear,z:u.z+Math.cos(delta+turn)*clear},0,2)
  if(!p||$(a,p)<clear**2)continue
  if($(p,g.me.home)>Math.max(10**2,$(u,home))||!g.nav.wide(u,p,0,Nt(u.kind)))continue
  const score=Math.sqrt($(p,a))-1.2*Math.sqrt($(p,g.me.home))
  if(score>best){best=score;dest=p}
 }
 dest??=mc(g,g.me,g.me.home,u)
 if(dest&&g.command(u,'move',dest,false)&&!(u.beaconRest>g.time))u.beaconRest=g.time+21
}

// Defend an outer settlement without recalling a campaign, the FOB or a frontier posting.
// Use formed home companies first. Unassigned troops fill a shortfall.
function beaconReinforce(g,t,roster,p,calls,orders,urgent,siege){
 if(!calls.length||urgent||siege||g.time-calls[0].at>=21)return p
 const covered=new Set([...orders.values()].filter(Boolean))
 const missing=calls.find(b=>!covered.has(b))
 const mass=t.danger>=4
 const point=missing||calls[0]
 const extra=calls.length===1&&covered.has(point)?sallyMass(g,point,orders,p):0
 if(!mass&&!extra&&(!missing||orders.size&&covered.size===0))return p
 const ready=new Set(p.filter(u=>!u.rd&&!u.mission&&!u.raidUntil&&!u.breakthrough&&
   !te[u.kind].heal&&te[u.kind].role!=='Siege'&&$(u,t.home)<32**2&&
   ['guard','idle','march'].includes(u.order)&&(!u.focus||$(u,point)<100)))
 const chosen=new Set()
 let need=Math.max(extra,mass?Math.min(24,Math.ceil(t.danger/4)*6):missing?6:0)
 for(const s of roster.items){
  if(s.role!=='field'||s.state.site||s.state.task==='forward'||s.state.task==='relieve')continue
  const team=s.members.filter(u=>ready.has(u))
  if(!team.length)continue
  if(beaconSend(g,t,s,team,point)){
   for(const u of team)chosen.add(u)
   if((need-=team.length)<=0)break
  }
 }
 if(need>0){
  const loose=p.filter(u=>!u.squad&&ready.has(u)).slice(0,need)
  if(loose.length&&beaconSend(g,t,{state:t.reservePost??={},role:'field',n:1},loose,point))
   for(const u of loose)chosen.add(u)
 }
 return chosen.size?p.filter(u=>!chosen.has(u)):p
}

// Player Steward only. A muster is derived from current town geometry and army status;
// no save fields, no manual FOB edits, no movement changes to a launched mission.
const stMusterStates=new WeakMap();
function stMusterRole(u){return !u.squad||/^(field|siege)[1-9][0-9]*$/.test(u.squad);}
function stMusterFree(g,t,u){
 const q=t.squads?.[u.squad];
 return u.hp>0&&u.team===t.id&&stMusterRole(u)&&!u.manual&&!u.post&&!u.climb&&!u.gallery&&
  !u.forward&&!u.mission&&!svMarch(u)&&!u.rd&&!u.breakthrough&&!(u.aidUntil>g.time)&&
  !(u.raidUntil>g.time)&&u.order!=='post'&&!u.focus&&!u.swing&&u.action!=='attack'&&
  !(q?.site&&q.deadline>=g.time)&&!(u.beaconRest>g.time);
}
function stMusterCovers(g,p){
 return g.towns[0].some(b=>b.hp>0&&b.done&&['tower','keep'].includes(b.kind)&&b.hp>=(b.max||b.hp)*.55&&$(b,p)<14**2);
}
function stMusterInvalidate(g,t,s){
 // Release only inbound guard orders that this live muster actually wrote and
 // that still point to the assigned slot. A manual order, a mission or a unit
 // that is already on site stays under the native controls.
 for(const [id,aim] of s.inbound??[]){
  const u=g.get(id);
  if(u&&stMusterFree(g,t,u)&&u.order==='guard'&&u.guard&&u.guard.x===aim.x&&u.guard.z===aim.z&&$(u,s.point)>10**2)g.idle(u);
 }
 s.inbound?.clear();
 s.point=null;s.phase=0;s.pause=g.time+15;s.check=0;
}
function stMusterFacing(p,q){
 const x=q.x-p.x,z=q.z-p.z,d=Math.hypot(x,z)||1;
 return {x:x/d,z:z/d,d,a:Math.atan2(x,z)};
}
function stMusterSite(g,t,home,target,phase,before=null,tight=false){
 const toward=stMusterFacing(home,target),M=stTownBase(g,t);
 if(!M.main||toward.d<26)return null;
 const bands=[tight?[15,17,19,21]:[16,19,22,24],[24,27,30],[31,33,35]];
 const closeEnough=p=>g.nav.pass(p.x,p.z,0)&&g.nav.watchSpace(p,0)&&g.seen(p)&&
   M.at(Math.round(p.x),Math.round(p.z))===M.main;
 const forts=g.towns[0].filter(o=>o.hp>0&&o.done&&['tower','keep'].includes(o.kind)&&o.hp>=(o.max||o.hp)*.55);
 const candidates=[];
 for(const d of bands[phase])for(const shift of [0,-4,4,-8,8,-12,12,-16,16]){
  const p={x:Math.round(home.x+toward.x*d+toward.z*shift),z:Math.round(home.z+toward.z*d-toward.x*shift)};
  const to=stMusterFacing(p,target);
  if(d>toward.d-12||!gi(p.x,p.z,g.height)||!closeEnough(p))continue;
  if(before&&($(p,before)<7**2||$(p,target)>$(before,target)-16))continue;
  const open=[[-2,0],[2,0],[0,-2],[0,2],[-2,-2],[-2,2],[2,-2],[2,2]].filter(([x,z])=>g.nav.fits(p.x+x,p.z+z,0,.76)).length;
  if(open<6)continue;
  if(Ng(g,t,p,12))continue;
  if(phase&&!g.armies[0].some(u=>u.hp>0&&(u.mission||svMarch(u))&&$(u,p)<15**2)&&
   !g.sites.some(s=>s.owner>=0&&g.friendly(0,s.owner)&&!s.contested&&$(s,p)<12**2))continue;
  let fort=0;for(const o of forts)if($(p,o)<14**2)fort=Math.max(fort,o.site!=null?1.6:.8);
  if(!fort)continue; // Defensive fallback rather than a free-standing camp in open farmland.
  candidates.push({p,score:open*2+fort-Math.abs(shift)*.18-Math.abs(d-bands[phase][1])*.47,a:to.a});
 }
 return candidates.sort((x,y)=>y.score-x.score||x.p.x-y.p.x||x.p.z-y.p.z)[0]?.p??null;
}
function stMusterShelter(g,t,s,home,target,bodies){
 if(g.time<s.wallAt||g.time<t.canBuildAt||t.age<2||t.danger>1||!t.orders.economy||
  bodies.length<4||Ng(g,t,s.point,13)||!g.seen(s.point))return 0;
 const p=s.point,builders=g.workers[0].filter(u=>u.hp>0&&!u.manual&&!u.post&&!u.climb);
 if(builders.length<12||builders.filter(u=>['repair','build'].includes(u.order)).length>=2)return 0;
 const path=g.nav.region(p,0),w=builders.filter(u=>!u.load&&!u.returning&&!Mo(g,u)&&['idle','gather'].includes(u.order)&&$(u,p)<=34**2&&
  g.nav.region(u,0)===path).sort((a,b)=>$(a,p)-$(b,p)||a.id-b.id)[0];
 if(!w)return 0;
 const H=stMusterFacing(p,target),axis=Math.abs(H.x)>Math.abs(H.z),sign=Math.sign(axis?H.x:H.z)||1;
 // One short shoulder. No gate, no enclosure, and an open 5-tile centre in
 // the line of march. Reused nearby walls count as the stage's shelter on load.
 const present=g.towns[0].filter(b=>b.hp>0&&['palisade','wall'].includes(b.kind)&&$(b,p)<=11**2&&
  (b.x-p.x)*H.x+(b.z-p.z)*H.z>=2.5);
 if(present.length>=3){s.wallAt=g.time+35;return 0;}
 const cap=Math.min(4,4-present.length),layers=[];
 for(const side of [-1,1])for(const lead of [5,6]){
  const points=[];
  for(let off=3.5;off<3.5+cap;off++){
   const x=axis?p.x+sign*lead:p.x+side*off,z=axis?p.z+side*off:p.z+sign*lead;
   const q={x:tn(x,1),z:tn(z,1),rot:axis?1:0};
   if(!gi(q.x,q.z,g.height)||!g.seen(q)||g.placeIssue(t,'palisade',q.x,q.z,0,true)||
    g.units.some(u=>u.hp>0&&!u.post&&!u.climb&&$(u,q)<1.3))break;
   points.push(q);
  }
  if(points.length<2)continue;
  const anchor=points.some(q=>g.towns[0].some(b=>b.hp>0&&['palisade','wall','tower','keep','house'].includes(b.kind)&&
      Math.max(Math.abs(q.x-b.x),Math.abs(q.z-b.z))<=b.size/2+1));
  layers.push({points,rank:points.length+Number(anchor)*1.1-lead*.1});
 }
 const base=stTownBase(g,t);
 const can=(blocks)=>{
  if(!stCitySafe(g,t,blocks,'palisade',base))return false;
  const next=stTownLayout(g,t,blocks.map(q=>({...q,size:1,kind:'palisade'})));
  if(!next.main||next.at(p.x,p.z)!==next.main)return false;
  // Preserve the wide deploy and east/west (or north/south) shoulders already usable.
  return [{x:p.x+Math.round(H.x*7),z:p.z+Math.round(H.z*7)},{x:p.x-Math.round(H.x*6),z:p.z-Math.round(H.z*6)},
    {x:p.x+Math.round(H.z*5),z:p.z-Math.round(H.x*5)},{x:p.x-Math.round(H.z*5),z:p.z+Math.round(H.x*5)}]
   .every(q=>base.at(q.x,q.z)!==base.main||next.at(q.x,q.z)===next.main);
 };
 for(const {points} of layers.sort((a,b)=>b.rank-a.rank))for(const n of [points.length,2]){
  const q=points.slice(0,n);
  for(const kind of ['palisade','wall']){
   if(kind==='wall'&&t.age<2||!stFortCanSpend(g,t,kind,n)||!can(q))continue;
   // Home Fortify research/stone reserves remain hard floors. Reserve at least
   // one cottage in addition for a campaign that still needs recruits.
   if(kind==='palisade'&&t.res.wood-(t.bank.wood||0)<120+Me.house.cost.wood+lcCosts(g,t,kind,n).total.wood)continue;
   if(g.build(t,kind,q,[w],true))continue;
   t.canBuildAt=g.time+8;s.wallAt=g.time+35;
   g.log('Steward built a short screen for the field army.','Shield',q[0].x,q[0].z);
   return n;
  }
 }
 s.wallAt=g.time+14;return 0;
}
function stMusterTick(g,t,enemy,free,emergency,reserved=new Set()){
 if(t.id||g.trial||!t.orders.army||t.policy.army!=='campaign'||t.fob||!enemy||enemy.out){
  stMusterStates.delete(t);return null;
 }
 const home=g.get(t.hall)||t.home,target=enemy.home;
 const eligible=free.filter(u=>stMusterFree(g,t,u)&&!reserved.has(u.squad));
 let state=stMusterStates.get(t);
 if(!state||state.g!==g||state.enemy!==enemy.id||$(state.home,home)>2||state.at>g.time){
  state={g,home:{x:home.x,z:home.z},enemy:enemy.id,phase:0,point:null,at:g.time,wave:t.waves||0,seek:0,wallAt:0,nextOrders:0,pause:0,check:0,layoutVer:-1,inbound:new Map()};
  stMusterStates.set(t,state);
 }
 if(emergency||t.danger>=4||t.rallyUntil>g.time){state.pause=g.time+20;return null;}
 if(t.age<3||t.pop<36||g.time<state.pause)return null;
 const caution=!!(t.danger||Ng(g,t,home,23)),watch=g.armies[0].filter(u=>u.hp>0&&!u.mission&&!u.manual&&
   /^(watch|patrol|relief)/.test(u.squad??'')&&$(u,home)<=16**2).length;
 if(watch<3){state.pause=g.time+10;return null;}
 if(!state.point&&eligible.length>=7&&!caution&&g.time>=state.seek){
  // Weight the military ward's actual blocked footprint; a quiet opening
  // with an empty market square does not need a parallel army control system.
  const built=g.towns[0].reduce((a,b)=>a+(b.done&&b.hp>0&&!b.site&&
   !['hall','farm','gate','wall','palisade'].includes(b.kind)&&$(b,home)<=20**2?b.size*b.size:0),0);
  if(built>=180){state.point=stMusterSite(g,t,home,target,0);state.at=g.time;}
  state.seek=g.time+9;
 }
 if(!state.point)return null; // No usable wide ground: don't strand what already moves.
 // The local clearing may still be fine while the road collapses to a one-tile
 // pinch. The initial placement's two-wide and friendly-cover rules still
 // apply after construction, damage or any changes to the wall network.
 if(state.layoutVer!==g.version||g.time>=state.check){
  const M=stTownBase(g,t),p=state.point;
  if(!M.main||M.at(p.x,p.z)!==M.main||!stMusterCovers(g,p)||!g.nav.watchSpace(p,0)){
   stMusterInvalidate(g,t,state);return null;
  }
  state.layoutVer=g.version;state.check=g.time+2;
 }
 const sector=g.nav.region(state.point,0);
 if(!sector){stMusterInvalidate(g,t,state);return null;}
 if(caution||watch<4){
  // Leave a small ready force under the native town-defense logic, preferentially
  // near the Hall and without drawing siege or already-staged units back through alleys.
  const reserve=caution?Math.min(4,Math.ceil(eligible.length*.23)):Math.min(2,Math.max(0,4-watch));
  const keep=new Set(eligible.filter(u=>!mxSiege(u)).sort((a,b)=>$(a,home)-$(b,home)||a.id-b.id).slice(0,reserve));
  for(let k=eligible.length-1;k>=0;k--)if(keep.has(eligible[k]))eligible.splice(k,1);
 }
 const active=eligible.filter(u=>g.nav.region(u,0)===sector);
 if(!active.length)return null;
 const ready=u=>u.order==='guard'&&u.guard&&$(u.guard,state.point)<=8**2&&$(u,state.point)<=10**2;
 const nearby=active.filter(ready);
 if(g.time>=state.seek){
  state.seek=g.time+8;
  if(!g.nav.watchSpace(state.point,0)||Ng(g,t,state.point,10)){
   // An unsafe camp must not gate wave launch or draw more troops into contact.
   stMusterInvalidate(g,t,state);return null;
  }
  if(!caution&&state.phase<2&&(t.waves||0)>state.wave&&g.time>=state.at+25&&nearby.length>=4){
   const next=stMusterSite(g,t,home,target,state.phase+1,state.point);
   if(next){state.phase++;state.point=next;state.at=g.time;state.wave=t.waves||0;state.wallAt=0;state.nextOrders=0;state.inbound.clear();state.check=0;}
  }
 }
 const P=state.point,going=u=>u.order==='guard'&&u.guard&&$(u.guard,P)<=8**2;
 const assigned=new Set(active.filter(going));
 if(g.time>=state.nextOrders){
  state.nextOrders=g.time+4;
  const moving=active.filter(u=>!going(u));
  const load=Math.ceil(moving.length/12),yaw=stMusterFacing(P,target).a;
  for(let b=0;b<load;b++){
   const batch=moving.slice(b*12,(b+1)*12);if(!batch.length)continue;
   let center=P;
   const side=(b%2?1:-1)*Math.min(5,Math.ceil(b/2)*2.4);
   if(side){const q={x:P.x+Math.cos(yaw)*side,z:P.z-Math.sin(yaw)*side};
    if(g.nav.fits(q.x,q.z,0,.8)&&g.nav.region(q,0)===sector)center=q;}
   const formed=g.formation(batch,center,'guard',false,{shape:'block',angle:yaw});
   for(const slot of formed?.slots||[]){
    const u=g.get(slot.id);
    if(!u||u.manual)continue;
    assigned.add(u);
    if(u.guard)state.inbound.set(u.id,{x:u.guard.x,z:u.guard.z});
   }
  }
 }
 const here=active.filter(ready);stMusterShelter(g,t,state,home,target,here);
 // Army staging and shelter never delay native wave timing; soldiers already in a
 // reachable muster are merely available to the original launch machinery.
 const waiting=false;
 return {point:P,assigned,waiting,here:here.length,status:'Field muster '+(state.phase+1)+' · '+here.length+'/'+active.length+' outside town'};
}

function stAfterLaunch(t,u,urgent){
 return !!t.id||!!urgent||!svMarch(u);
}
// A single campaign body over explored ground. No fake target/FOB/mission,
// and no change to opponent or manual orders. All provenance is transient.
const stKnownState=new WeakMap();
function stKnownUnit(u){
 if(cgPosts.has(u))return false;
 return u?.team===0&&u.hp>0&&!u.manual&&!u.post&&!u.climb&&!u.gallery&&!u.regroup&&!u.homeGuard&&
  !u.forward&&!u.rd&&!u.raidUntil&&!u.aidUntil&&!u.onWatch&&
  !/^(watch|patrol|recon|survey|relief)/.test(u.squad||"")&&te[u.kind]?.damage>0&&!te[u.kind].cover;
}
function stKnownMember(g,u){
 if(!u||!stKnownUnit(u))return false;
 const x=stKnownState.get(g.me);
 return !!(x?.body?.members.has(u.id)&&
   (u.order==="march"&&u.tactic==="field-expedition"||
    u.order==="attack"&&u.tactic==="field-expedition-siege"));
}
// Native arrival calls idle (which erases tactic). Hold only an exact,
// positively observed native march arrival to its own accepted slot, not
// every idle soldier near a rally. No persistent squad/order field needed.
function stKnownMarkArrival(g,u){
 if(!stKnownMember(g,u)||u.order!=="march")return;
 const b=stKnownState.get(g.me)?.body,slot=b?.members.get(u.id);
 if(!slot||$(u,slot)>1.45**2)return;
 slot.arrivedAt=g.time;
 g.stTrace?.("expedition-arrival",u.id,slot.x,slot.z,b.legs);
}
function stKnownArrived(g,u){
 if(!stKnownUnit(u)||u.order!=="idle"||u.mission||u.destination||u.guard)return false;
 const b=stKnownState.get(g.me)?.body,slot=b?.members.get(u.id);
 return !!(slot&&Number.isFinite(slot.arrivedAt)&&g.time>=slot.arrivedAt&&
   slot.arrivedAt>=b.issued&&g.time-slot.arrivedAt<=11&&u.freeSince===slot.arrivedAt&&$(u,slot)<=1.55**2);
}
function stKnownOwned(g,u){return stKnownMember(g,u)||stKnownArrived(g,u);}
function stKnownSuspend(g,t,reason="owner-or-town-priority",detail=null){
 const x=stKnownState.get(t);
 const b=x?.body;
 if(!b)return;
 for(const id of b.members.keys()){
   const u=g.get(id);if(stKnownMember(g,u))g.idle(u);
 }
 x.last.push({x:b.point.x,z:b.point.z,until:g.time+65});
 x.last=x.last.slice(-8);x.body=null;x.next=g.time+30;
 g.stTrace?.("expedition-stop",reason,b.legs,b.members.size,b.credited,b.damage);
 if(detail)g.stTrace?.("expedition-stop-detail",reason,detail);
}
// B07: the broad native danger counter is still a strict launch veto.
// Only an already accepted operation may pass a separate, visible home-safety check.
const stKnownCivilianPressure=new WeakMap();
function stKnownCivilianHit(g,u,from){
 if(u.team!==0||u.kind!=="villager"||!g.hostile(0,from)||$(u,g.me.home)>30**2)return;
 const p=stKnownCivilianPressure.get(g.me)||{hit:-Infinity,lost:-Infinity};
 p.hit=g.time;
 if(u.hp<=0)p.lost=g.time;
 stKnownCivilianPressure.set(g.me,p);
}
function stKnownCovered(g,t,hall,reserve,close,foes){
 const p=g.nav.open({x:hall.x,z:hall.z+t.home.sign*3.55},0,4);
 const region=p&&g.nav.region(p,0);
 const ready=region?reserve.filter(u=>!u.manual&&u.order==="guard"&&u.guard&&
   (u.homeGuard||/^(watch|patrol|relief)/.test(u.squad||""))&&
   $(u.guard,hall)<=22**2&&g.nav.region(u,0)===region):[];
 const melee=ready.filter(u=>g.stats(u).range<=2).length;
 const ranged=ready.length-melee;
 const need=Math.max(9,close*2+4,foes.length+3);
 const result={ready:ready.length,melee,ranged,need,close,visible:foes.length,native:t.danger,covered:0};
 if(ready.length<need||melee<2||ranged<2)return result;
 // Treat every visible troop as potentially approaching: no favorable
 // classification of stationary or newly observed threats. Match distinct
 // actual assigned guards to their reachable local intercept directions.
 const options=foes.map(u=>{
   const dx=u.x-hall.x,dz=u.z-hall.z,d=Math.hypot(dx,dz);
   const r=Math.min(12,d);
   const p=g.nav.open({x:hall.x+r*dx/d,z:hall.z+r*dz/d},0,2);
   if(!p||!g.explored[Le(p.x,p.z)]||g.nav.region(p,0)!==region)return [];
   return ready.map((v,i)=>({v,i,d:$(v,p)})).filter(o=>o.d<=12**2&&
     // A direct native-width path is positive evidence; an inaccessible
     // or one-tile projection does not silently lend a covering guard.
     g.nav.wide(o.v,p,0,Nt(o.v.kind))).sort((a,b)=>a.d-b.d).map(o=>o.i);
 }).sort((a,b)=>a.length-b.length);
 const matched=new Map();
 function cover(k,seen){
   for(const i of options[k]){
     if(seen.has(i))continue;
     seen.add(i);
     if(!matched.has(i)||cover(matched.get(i),seen)){matched.set(i,k);return true;}
   }
   return false;
 }
 for(let k=0;k<options.length;k++)if(cover(k,new Set()))result.covered++;
 return result;
}
function stKnownGate(g,t,detail=null,active=false){
 const no=(reason,data=null)=>{if(detail){detail.reason=reason;if(data)detail.data=data;}return null;};
 if(t.id||t.out||g.trial||g.winner!==null||t.age<3||!t.orders.army||t.policy.army!=="campaign")
   return no("owner-or-match-state");
 if(t.fob||t.expedition||g.partners(t).length)return no("fob-expedition-or-allied");
 const foes=g.opponents(t);
 if(foes.length!==1||t.focusUntil>g.time&&t.target!==foes[0].id)return no("rival-or-pin");
 const hall=g.get(t.hall);
 if(!hall?.done||hall.hp<hall.max*.47)return no("hall-unavailable-or-low");
 if(g.time-(hall.hit??-100)<9)return no("actual-hall-hit",[Math.round(hall.hp),g.time-hall.hit]);
 const elevated=t.danger>=7;
 if(elevated&&!active)return no("native-danger",t.danger);
 if(active){
   const p=stKnownCivilianPressure.get(t);
   if(p&&(g.time-p.hit<8||g.time-p.lost<14))return no("actual-civilian-danger",
      g.time-p.lost<14?["fatal",g.time-p.lost]:["wounded",g.time-p.hit]);
 }
 let close=0,urgent=false,inner=0,siege=0;const visible=[];
 g.nearby(hall,elevated?32:25,u=>{
   if(u.type!=="unit"||u.hp<=0||!g.hostile(0,u.team)||!g.seen(u)||u.post||u.kind==="villager"||!te[u.kind]?.damage)return;
   const d=$(u,hall);
   if(d<=17**2)close++;
   if(elevated&&d<=32**2)visible.push(u);
   if(d<=9**2){urgent=true;inner++;}
   if(te[u.kind].role==="Siege"&&d<Math.min(25,g.stats(u).range+6)**2){urgent=true;siege++;}
 },true);
 const reserve=g.armies[0].filter(u=>u.hp>=u.max*.55&&!u.mission&&!u.forward&&!u.post&&!u.climb&&
    !u.raidUntil&&!u.aidUntil&&!u.rd&&te[u.kind]?.damage>0&&te[u.kind].role!=="Siege"&&
    $(u,hall)<=18**2&&!stKnownOwned(g,u));
 const need=Math.max(9,close*2+4);
 if(urgent)return no("actual-visible-inner-or-siege",[inner,siege,close,reserve.length,need]);
 if(reserve.length<need)return no("home-reserve",[reserve.length,need,close]);
 const cover=elevated?stKnownCovered(g,t,hall,reserve,close,visible):null;
 if(cover&&(cover.ready<cover.need||cover.melee<2||cover.ranged<2||cover.covered!==cover.visible))return no("outer-pressure-uncovered",cover);
 return {rival:foes[0].id,hall,reserve,need,cover};
}
function stKnownPath(g,u,point,reach=.55,wide=true){
 if(!g.explored[Le(u.x,u.z)]||!g.explored[Le(point.x,point.z)])return null;
 const p=g.nav.route(u,point,reach,0,!!point.size,null,Nt(u.kind),wide);
 if(!p)return null;
 if(!p.length)return Vt(u,point)<=reach+.3?0:null;
 let last=u,d=0;
 for(const v of p){
   const len=Math.sqrt($(last,v)),checks=Math.max(1,Math.ceil(len/2.25));
   for(let j=1;j<=checks;j++)if(!g.explored[Le(last.x+(v.x-last.x)*j/checks,last.z+(v.z-last.z)*j/checks)])return null;
   d+=len;last=v;
 }
 return d;
}
function stKnownSight(g,x,anchor){
 // Only live visible contacts are sampled; remember coordinates, never a
 // reference whose hidden position/health would keep updating.
 const here=g.towns[x.rival].filter(b=>g.seen(b)&&b.hp>0&&b.type==="building"&&
   (b.kind==="hall"||svTrains(b.kind)||b.kind==="tower"||b.kind==="keep"))
   .sort((a,b)=>(b.kind==="hall")-(a.kind==="hall")||$(a,anchor)-$(b,anchor)||a.id-b.id)[0];
 if(here){
   x.observed={x:here.x,z:here.z,at:g.time};
   // A transient geographic breadcrumb, not a reference to an unseen entity.
   x.objectiveSeen={x:here.x,z:here.z,at:g.time};
   return;
 }
 let contact=null;
 for(const a of g.armies[x.rival])if(g.seen(a)&&a.hp>0&&(!contact||$(a,anchor)<$(contact,anchor)))contact=a;
 if(contact&&(!x.observed||g.time-x.observed.at>15))x.observed={x:contact.x,z:contact.z,at:g.time};
}
// B09: progress toward a genuinely reachable firing approach before an
// exploration bonus drags the already-accepted heavy body to a different lane.
const stObjectiveWaypoints=new WeakMap();
function stObjectiveRoute(g,u,p,reach,width){
 if(!g.explored[Le(u.x,u.z)]||!g.explored[Le(p.x,p.z)])return null;
 // No break-through flag: cannot path through a potentially hidden building
 // or inspect its health as a traversal cost.
 const path=g.nav.route(u,p,reach,0,false,null,width,true);
 if(!path)return null;
 let a=u,length=0;
 for(const b of path){
   const d=Math.sqrt($(a,b)),n=Math.max(1,Math.ceil(d/1.5));
   if(!g.nav.wide(a,b,0,width))return null;
   for(let j=1;j<=n;j++)
     if(!g.explored[Le(a.x+(b.x-a.x)*j/n,a.z+(b.z-a.z)*j/n)])return null;
   a=b;length+=d;
 }
 return {path,length};
}
function stObjectiveApproach(g,x,gate,people,prior,anchor,near,region){
 const engines=people.filter(u=>mxSiege(u)&&u.hp>=u.max*.52)
   .sort((a,b)=>$(a,anchor)-$(b,anchor)||a.id-b.id).slice(0,2);
 if(!engines.length)return null;
 const visible=(g.towns[x.rival]||[]).filter(o=>g.seen(o)&&o.hp>0&&
   (o.kind==="hall"||svTrains(o.kind)||o.done&&["tower","keep"].includes(o.kind)))
   .sort((a,b)=>$(a,anchor)-$(b,anchor)||a.id-b.id).slice(0,3);
 const memory=x.objectiveSeen;
 // A short fog blink permits only a rally toward a last explored coordinate:
 // no id, no current target HP/type/size, no siege range or attack order.
 const remembered=!visible.length&&memory&&g.time-memory.at<=18&&
   g.explored[Le(memory.x,memory.z)]?{x:memory.x,z:memory.z}:null;
 const choices=visible.length?visible:remembered?[remembered]:[];
 let best=null;
 for(const goal of choices)for(const engine of engines){
   const width=Nt(engine.kind);
   const reach=remembered?6:Math.max(1.1,Dn(engine,goal,g.stats(engine).range));
   const route=stObjectiveRoute(g,engine,goal,reach,width);
   if(!route?.path.length||route.length<8)continue;
   const cells=[];
   let prev=engine,walked=0;
   for(const p of route.path){
     const d=Math.sqrt($(prev,p)),n=Math.max(1,Math.ceil(d/2.5));
     for(let j=1;j<=n;j++){
       const a={x:prev.x+(p.x-prev.x)*j/n,z:prev.z+(p.z-prev.z)*j/n};
       const dir=Math.sqrt($(a,anchor)),dist=walked+d*j/n;
       if(dir<8||dir>25||dist>37||$(a,prior)<8**2||$(a,gate.hall)<15**2||
          !g.explored[Le(a.x,a.z)]||g.nav.region(a,0)!==region||!g.nav.fits(a.x,a.z,0,.9)||
          x.last.some(q=>q.until>g.time&&$(q,a)<8**2))continue;
       cells.push({a,dist});
     }
     prev=p;walked+=d;if(walked>37)break;
   }
   for(const {a,dist} of cells.reverse().slice(0,3)){
     const forwards=stObjectiveRoute(g,engine,a,.55,width);
     if(!forwards||forwards.length>40||
        !near.filter(u=>te[u.kind].role!=="Siege").slice(0,3).some(u=>{
          const d=stKnownPath(g,u,a);return d!=null&&d<=40;
        }))continue;
     const post=stObjectiveRoute(g,{...engine,x:a.x,z:a.z},goal,reach,width);
     if(!post||route.length-post.length<4)continue;
     const score=post.length+forwards.length*.18;
     if(!best||score<best.score)best={a,score,source:remembered?"recent-coordinate":"live-objective",
       id:remembered?0:goal.id,engine:engine.id,x:goal.x,z:goal.z,
       before:Math.round(route.length*10)/10,after:Math.round(post.length*10)/10};
     break;
   }
 }
 if(!best)return null;
 stObjectiveWaypoints.set(best.a,best);
 return best.a;
}
function stKnownWaypoint(g,x,gate,people,previous=null){
 const anchor=Mi(people),near=[...people].sort((a,b)=>$(a,anchor)-$(b,anchor)||a.id-b.id);
 const region=g.nav.region(near[0],0);
 if(!region)return null;
 if(previous){
   const approach=stObjectiveApproach(g,x,gate,people,previous,anchor,near,region);
   if(approach)return approach;
 }
 const known=x.observed&&g.time-x.observed.at<=85&&$(x.observed,gate.hall)>16**2?x.observed:
   {x:roadW*.5,z:g.height*.5};
 const axis=Math.atan2(known.z-anchor.z,known.x-anchor.x);
 const hasEngine=people.some(mxSiege),list=[];
 for(const distance of [10,15,20,25])for(const turn of [0,-.31,.31,-.63,.63,-1.1,1.1,-1.7,1.7,Math.PI]){
   const a=axis+turn,p={x:anchor.x+Math.cos(a)*distance,z:anchor.z+Math.sin(a)*distance};
   const site=g.nav.open(p,0,2,q=>g.explored[Le(q.x,q.z)]&&g.nav.region(q,0)===region&&g.nav.fits(q.x,q.z,0,.9));
   if(!site||$(site,anchor)<8**2||$(site,gate.hall)<15**2||previous&&$(site,previous)<8**2||
      x.last.some(last=>last.until>g.time&&$(site,last)<8**2))continue;
   // No blind attack. The known destination need not contain an enemy.
   let frontier=0;
   for(let j=0;j<8;j++){
     const x=site.x+Math.cos(j*Math.PI/4)*8,z=site.z+Math.sin(j*Math.PI/4)*8;
     if(gi(x,z,g.height)&&!g.explored[Le(x,z)])frontier++;
   }
   const advance=Math.sqrt($(anchor,known))-Math.sqrt($(site,known));
   if(advance<2&&frontier<3)continue;
   list.push({site,score:advance+frontier*3.2+Math.min(48,Math.sqrt($(site,gate.hall)))*.16-distance*.11});
 }
 for(const {site} of list.sort((a,b)=>b.score-a.score).slice(0,10)){
   if(!near.slice(0,3).some(u=>{const n=stKnownPath(g,u,site);return n!=null&&n<=40;}))continue;
   if(hasEngine&&!people.some(u=>mxSiege(u)&&stKnownPath(g,u,site)!=null))continue;
   return site;
 }
 return null;
}
function stKnownReady(g,t,gate){
 const homeSet=new Set(gate.reserve.map(u=>u.id)),groups=new Map();
 for(const u of g.armies[0]){
   if(!stKnownUnit(u)||u.hp<u.max*.66||u.mission||u.focus||!["idle","guard"].includes(u.order)||te[u.kind].role==="Support")continue;
   const r=g.nav.region(u,0);
   if(!r)continue;
   if(!groups.has(r))groups.set(r,[]);
   groups.get(r).push(u);
 }
 for(const pool of [...groups.values()].sort((a,b)=>b.length-a.length)){
   const line=pool.filter(u=>te[u.kind].role!=="Siege");
   if(line.length<18)continue;
   const center=Mi(line),ready=line.filter(u=>$(u,center)<27**2)
     .sort((a,b)=>b.hp/b.max-a.hp/a.max||$(a,center)-$(b,center)||a.id-b.id);
   const body=[],added=new Set();
   let remain=gate.reserve.length-gate.need;
   const take=u=>{
     if(added.has(u.id)||homeSet.has(u.id)&&remain<=0)return false;
     if(homeSet.has(u.id))remain--;
     body.push(u);added.add(u.id);return true;
   };
   for(const melee of [true,false]){
     let n=0;
     for(const u of ready)if((te[u.kind].range<=2)===melee&&take(u)&&++n>=4)break;
     if(n<4)break;
   }
   if(body.length<8)continue;
   for(const u of ready){
     if(body.length>=Math.min(35,Math.ceil(ready.length*.74)))break;
     take(u);
   }
   if(body.length<17)continue;
   const groupCenter=Mi(body);
   return {body,engines:pool.filter(u=>mxSiege(u)&&$(u,groupCenter)<=21**2)
     .sort((a,b)=>$(a,groupCenter)-$(b,groupCenter)||a.id-b.id).slice(0,4)};
 }
 return null;
}
function stKnownIssue(g,b,people,point,first=false){
 const engine=people.filter(mxSiege).filter(u=>stKnownPath(g,u,point)!=null).slice(0,3);
 const screen=people.filter(u=>te[u.kind].role!=="Siege");
 if(screen.length<(first?17:9))return false;
 const f=g.formation([...screen,...engine],point,"march",false,{shape:"block",tactic:"field-expedition"});
 const accepted=(f?.slots||[]).map(s=>g.get(s.id)).filter(u=>u?.tactic==="field-expedition"&&u.order==="march"&&u.destination);
 const foot=accepted.filter(u=>te[u.kind].role!=="Siege");
 const min=first?15:8;
 if(foot.length<min||foot.filter(u=>te[u.kind].range<=2).length<(first?4:2)||
    foot.filter(u=>te[u.kind].range>2).length<(first?4:2)){
   for(const u of accepted)if(!u.manual)g.idle(u);
   return false;
 }
 b.members=new Map(accepted.map(u=>[u.id,{x:u.destination.x,z:u.destination.z}]));
 b.point=point;b.issued=g.time;b.distance=Math.sqrt($(Mi(accepted),point));
 b.progress=g.time;b.legs++;b.target=0;
 mxEscort(g,accepted,point);
 g.stTrace?.(first?"expedition-launch":"expedition-waypoint",point.x,point.z,foot.map(u=>u.id),accepted.filter(mxSiege).map(u=>u.id));
 return true;
}
function stKnownAttackHidden(g,u){
 if(!stKnownMember(g,u)||u.order!=="attack")return;
 const a=g.get(u.target);
 if(a?.hp>0&&g.seen(a))return;
 const b=stKnownState.get(g.me).body,slot=b.members.get(u.id);
 if(slot&&g.command(u,"march",slot,false)){
   u.tactic="field-expedition";
   if(u.destination)b.members.set(u.id,{x:u.destination.x,z:u.destination.z});
 }
}
function stKnownFire(g,t,x,b,people){
 const engines=people.filter(u=>mxSiege(u)&&u.hp>=u.max*.52);
 if(!engines.length)return;
 // Read candidate values only after checking current visibility.
 const seen=(g.towns[x.rival]||[]).filter(o=>g.seen(o)&&o.hp>0&&
   (o.kind==="hall"||svTrains(o.kind)||o.done&&["tower","keep"].includes(o.kind)));
 const choices=seen.filter(o=>engines.some(u=>Vt(u,o)<=g.stats(u).range+4)&&
   people.filter(u=>!mxSiege(u)&&$(u,o)<23**2).length>=7);
 const goal=choices.sort((a,c)=>(c.kind==="hall")-(a.kind==="hall")||$(a,b.point)-$(c,b.point)||a.id-c.id)[0];
 if(!goal){b.target=0;return;}
 const prior=b.target===goal.id;
 if(!prior){b.target=goal.id;b.hp=goal.hp;}
 if(goal.hp<b.hp-15){
   b.damage+=b.hp-goal.hp;b.hp=goal.hp;b.progress=g.time;
   g.stTrace?.("expedition-damage",goal.id,Math.round(goal.hp),Math.round(b.damage));
 }
 let sent=0;
 for(const u of engines){
   if(!g.seen(goal))break;
   if(u.order==="attack"&&u.target===goal.id){sent++;continue;}
   const r=Math.max(1.1,Dn(u,goal,g.stats(u).range));
   const d=stKnownPath(g,u,goal,r);
   if(d==null||d>7||people.filter(w=>!mxSiege(w)&&$(w,u)<=13**2).length<4)continue;
   if(g.command(u,"attack",goal,false)){u.tactic="field-expedition-siege";sent++;}
 }
 if(sent&&!b.credited){
   b.credited=true;t.waves++;t.lastWave=g.time;t.nextWave=Math.max(t.nextWave,g.time+70);
   g.stTrace?.("expedition-fire",goal.id,goal.kind,sent);
 }
}
function stKnownPolicy(g,t){
 let x=stKnownState.get(t);const detail=x?.body?{}:null,gate=stKnownGate(g,t,detail,!!x?.body);
 if(!gate){if(x)stKnownSuspend(g,t,"owner-or-town-priority",detail);return null;}
 if(x&&x.rival!==gate.rival){stKnownSuspend(g,t,"rival-change");x=null;}
 if(!x){x={rival:gate.rival,next:0,body:null,last:[]};stKnownState.set(t,x);}
 const b=x.body;
 if(b){
   let people=[];
   let arrived=0;
   for(const id of b.members.keys()){
     const u=g.get(id);
     if(stKnownMember(g,u))people.push(u);
     else if(stKnownArrived(g,u)&&u.hp>=u.max*.43){arrived++;people.push(u);}
   }
   const screen=people.filter(u=>te[u.kind].role!=="Siege"&&u.hp>=u.max*.43);
   if(screen.length<8||b.legs>4||g.time-b.at>125||g.time-b.progress>31){
      const why=screen.length<8?"screen-under-eight":b.legs>4?"leg-limit":g.time-b.at>125?"time-limit":"real-progress-timeout";
      stKnownSuspend(g,t,"spent-or-no-progress",{reason:why,screen:screen.length,arrived,
         elapsed:g.time-b.at,unproductive:g.time-b.progress});
      return null;
   }
   if(gate.cover&&g.time>=(b.reportedCover??0)){
      b.reportedCover=g.time+6;
      g.stTrace?.("expedition-covered-pressure",b.legs,gate.cover);
   }
   const lead=Mi(screen),distance=Math.sqrt($(lead,b.point));
   if(distance<b.distance-2){b.distance=distance;b.progress=g.time;}
   if(g.time>=(b.check??0)){
     b.check=g.time+3;stKnownSight(g,x,lead);stKnownFire(g,t,x,b,people);
     const under=screen.some(u=>u.action==="attack"||g.time-(u.hit??-100)<3);
     if(distance<6&&b.legs<4&&!under&&!people.some(u=>u.order==="attack")){
        const dest=stKnownWaypoint(g,x,gate,people,b.point);
        if(dest&&stKnownIssue(g,b,people,dest)){
           const q=stObjectiveWaypoints.get(dest);
           if(q&&b.members.has(q.engine))g.stTrace?.("expedition-objective-route",
             q.source,q.id,q.engine,q.x,q.z,q.before,q.after,dest.x,dest.z);
           if(arrived)g.stTrace?.("expedition-arrival-continued",b.legs,arrived,dest.x,dest.z);
           return people.length+" troops · Advancing on known ground";
        }
     }
   }
   mxEscort(g,people,b.point);
   return people.length+" troops · Field expedition";
 }
 if(g.time<x.next)return null;
 x.next=g.time+6;
 // No new expedition while this steward or player already has a real assault.
 if(g.armies[0].some(u=>u.mission&&["attack","march"].includes(u.order)&&g.get(u.mission)?.hp>0))return null;
 const selection=stKnownReady(g,t,gate);
 if(!selection)return null;
 const center=Mi(selection.body);stKnownSight(g,x,center);
 const available=[...selection.body,...selection.engines];
 const p=stKnownWaypoint(g,x,gate,available)||stKnownWaypoint(g,x,gate,selection.body);
 if(!p)return null;
 const fresh={at:g.time,progress:g.time,legs:0,members:new Map(),target:0,damage:0,credited:false};
 if(!stKnownIssue(g,fresh,available,p,true))return null;
 x.body=fresh;
 return fresh.members.size+" troops · Advancing on known ground";
}
function Cy(i, e) {
    const warning=scoutScreen(i,e),calls=beaconCalls(i,e);beaconWithdraw(i,e);let t = i.armies[e.id], n = i.targetFor(e), s = tl(i, e, true), r = i.get(e.threat), o = i.get(e.flank), a = i.get(e.siegeThreat), f = r && !cgCovered(i,e,r) && ($(e.home, r) < 14 ** 2 || e.danger >= 4 && $(e.home, r) < 20 ** 2 || a && $(e.home, a) < Math.max(19, i.stats(a).range + 7) ** 2 || i.time - (i.get(e.hall)?.hit??-100) < 5), c = e.age >= 4 && Vs(e), d = f || (c || e.pushHall) && i.time - (i.get(e.hall)?.hit??-100) < 5, lead = rvLeads(i,e), field = lead ? null : stKnownPolicy(i,e), u = field || eg(i, e, d), l = e.fob && Fu(i, e, d);
    if (yy(i, e, s), e.policy.army === "muster") return "Recruiting \xB7 " + t.length + " troops";
    let h = e.policy.army === "campaign";
    my(i, e);
    let p = t.filter((I) => !rvOn(I) && !cgPosts.has(I) && !I.forward && !svMarch(I) && !stKnownOwned(i,I) && !beaconRecovering(i,e,I) && I.hp > 0 && !I.manual && !I.post && !I.climb && I.order !== "post" && !(I.aidUntil > i.time));
    if(!e.id)p=huntStage(i,s,p.filter(u=>!u.squad?.startsWith("relief")||!u.homeGuard&&u.sentry==null))
    p=havenStage(i,e,s,p)
    const response=beaconAssign(i,e,s,p,calls,r,a,f)
    const before=p.length
    p=beaconReinforce(i,e,s,p,calls,response,f,a)
    const reinforced=p.length<before
    const staged=scoutStage(i,e,s,p,warning,f)
    if(staged.size)p=p.filter(u=>!staged.has(u.squad))
    const muster=stMusterTick(i,e,n,p,d||f,response);
    Ty(i,e,s,p.filter(u=>!response.has(u.squad)&&!muster?.assigned.has(u)),h);
    let A = p.filter((I) => I.order !== "post" && (!I.mission || f && e.danger >= 6 && !I.breakthrough && !I.raidUntil && $(I, e.home) < 24 ** 2)), m = new Set(A), x = (I) => !I.squad || I.squad.startsWith("field") || I.squad.startsWith("siege"), b = A.filter(x), w = e.rallyUntil > i.time, y = i.sidePlans[e.alliance], T = y.launch > i.time - 10 && y.launch <= i.time + 8 && y.expires > i.time || h && e.waves >= 5 ? A.filter((I) => x(I) || I.squad?.startsWith("relief") && I.squad !== "relief1" && !(e.siegeAlarm > i.time)) : b, v;
    if (!d) {
      let I = w ? A.filter((P) => !P.squad?.startsWith("recon") && !P.squad?.startsWith("survey")) : b;
      lead ? v = rvReport(i, e) : u ? v = c&&!field ? fu(i, e, l, u) : u : (h || w) && My(i, e, I) ? v = "Sending reinforcements" : c ? v = fu(i, e, l) : h && n && (v = wkGuard(i,e) || (!e.id&&e.fob ? fbWave(i,e,n,l) : muster?.waiting ? muster.status : Sy(i, e, T, n)));
    }
    for (let I of s.items) {
      let P = I.members.filter((k) => m.has(k) && stAfterLaunch(e,k,f) && !(k.aidUntil > i.time) && (!k.mission || f));
      if(P.length&&response.has(I.id)&&beaconSend(i,e,I,P,response.get(I.id)))continue
      if(muster&&P.length)P=P.filter(u=>!muster.assigned.has(u));
      if (P.length) if (I.role === "survey" || I.role === "recon") {
        for (let k of P) i.nearby(k, (te[k.kind].vision||10)+lcSight(e,k), (L) => {
          if (!i.hostile(e.id, L.team) || L.kind === "villager") return;
          let F = L.type === "building", D = F ? i.stats(L).range : Math.max(4, i.stats(L).range);
          if (!D) return;
          let U = $(k, L);
          U < (D + (F ? 3.6 : 2.8)) ** 2 && (I.spotted = true), e.id === 0 && i.time >= (e.noticeAgain || 0) && U > 7 ** 2 && $(L, e.home) > 23 ** 2 && (e.noticeAgain = i.time + 39, i.log("Scouts spotted " + $t(i.teams[L.team]) + " " + (F ? Me[L.kind].name : troopLabel(i.teams[L.team].faction, L.kind)) + ".", "Eye", L.x, L.z));
        }, true);
        zu(i, e, I, P, n);
      } else r && (I.role === "patrol" || I.role === "relief" || f && (I.role !== "field" || I.n <= Math.ceil(e.danger / 5) || $(r, e.home) < 9 ** 2)) ? Ou(i, e, I, P, r, o, a) : zu(i, e, I, P, n);
    }
    let S = A.filter((I) => stAfterLaunch(e,I,f) && !I.squad && !I.mission && !(I.aidUntil > i.time) && !muster?.assigned.has(I));
    if (f && S.length) {
      let I = { state: e.reservePost ??= {}, role: "watch", n: 1 };
      Ou(i, e, I, S, r, o, a);
    } else vy(i, e, S);
    if(field)return field;
    if(staged.size&&warning)return s.items.some(q=>staged.has(q.id)&&q.state.task==="wing")?"Scouts · Holding line and covering flank":"Scouts · Defending the approach";if(calls.length&&(reinforced||response.size)&&!d)return "Responding to town attack";return d && (c || e.pushRest > i.time) ? "Holding \xB7 Defending home" : f ? o ? "Covering two fronts" : a ? "Intercepting siege" : "Defending against " + e.danger : (muster&&(!v||/^\d+ \/ \d+ ready/.test(v))?muster.status:v) || (e.fob && e.forwardStatus ? e.forwardStatus : e.policy.army === "fortify" ? e.age === 1 ? "Fortify in the Feudal Age" : "Holding the walls" : r ? "Responding to scouts" : "Guarding the town");
  }
  function ia(i, e, t = false) {
    if(e.out)return; if(!i.trial)svRecover(i,e);
    let n = e.orders;
    if(!e.id&&!n.army)stKnownSuspend(i,e,"owner-disabled");
    if(!e.id&&(!n.army||e.policy.army==="muster")&&e.beacons)delete e.beacons;if(!e.id&&(!n.army||e.policy.army==="muster"))delete e.scoutScreen;by(i, e), Og(i, e);gwRun("plan",i,e,t);n.research && !t && i.time >= 7 ? gy(i, e) : e.bank = Se(), n.economy && Ay(i, e), !t && !n.army && e.fob && Fu(i, e), n.army && !t && (gwRun("think",i,e),e.report.army = e.plan = Cy(i, e));if(!e.id&&i.lcPrompt&&lcIssue(i,e,i.lcPrompt)){e.report.research="Saving for "+Ti[i.lcPrompt];delete i.lcPrompt}
  }
  function Hu(i, e, t) {
    if (!t || !i.visible[Le(t.x, t.z)]) return e;
    if (t.type === "unit") return e.ty === 0.44 ? { ...e, ty: 0.69 } : e;
    if (t.type !== "building") return e;
    let n = e.x - e.tx, s = e.z - e.tz, r = Math.min(0.82, (t.size * 0.5 + 0.04) / Math.max(0.01, Math.abs(n), Math.abs(s)));
    return { ...e, tx: e.tx + n * r, tz: e.tz + s * r };
  }
  var qg = /* @__PURE__ */ new WeakSet();
  function Zg(i, e, t) {
    (!i.visible || !i.visible[Le(e.x, e.z)] || e.to && !i.visible[Le(t.x, t.z)]) && qg.add(e);
  }
  function Wu(i, e, t, n, s) {
    if (qg.has(e) || !i.visible[Le(e.tx, e.tz)] || !i.visible[Le(e.x, e.z)] || n && !i.visible[Le(t.x, t.z)]) return;
    let r = n ? Hu(i, e, t) : e;
    if (!i.visible[Le(r.tx, r.tz)]) return;
    let o = Math.atan2(r.tx - e.x, r.tz - e.z);
    return { x: r.tx, z: r.tz, y: n ? r.ty : 0.04, angle: o, seed: e.id, style: e.big ? e.volley ? "powder" : e.flight === "bolt" ? "bolt" : "stone" : "light", result: n ? s ? "block" : t.type === "building" ? "structure" : "unit" : "ground", victim: n && t.type === "unit" ? t.id : 0 };
  }
  function Yg(i, e, t) {
    if (!(!i.visible[Le(e.x, e.z)] || !i.visible[Le(t.x, t.z)])) return { x: e.x + (t.x - e.x) * 0.32, z: e.z + (t.z - e.z) * 0.32, y: 0.65, angle: Math.atan2(e.x - t.x, e.z - t.z), seed: t.id, style: "ride", result: "unit", rider: t.id, victim: e.id };
  }
  function qu(i, e) {
    let t = Math.imul(i ^ Math.imul(e, 2654435769), 73244475);
    return t = Math.imul(t ^ t >>> 16, 73244475), ((t ^ t >>> 16) >>> 0) / 4294967296;
  }
  // Tactical movement borrows a few ticks. It never issues a command or
// replaces a destination, formation, patrol, mission or player's focus.
// Try a local handover only on a damaging hit. Never pull guards off a
// post, take a player's selected target away, or dissolve a braced line.
// Lane quality counts the path as well as the landing point. The unit
// still uses normal crowd steering. A friendly body is never phased through.
function soLane(u,p,near,partner){
 const x=p.x-u.x,z=p.z-u.z,len=x*x+z*z
 let cost=0
 for(const c of near){
  if(c===u)continue
  const t=((c.x-u.x)*x+(c.z-u.z)*z)/len
  if(t<=.06||t>1.1)continue
  const dx=c.x-u.x-x*t,dz=c.z-u.z-z*t
  if(dx*dx+dz*dz<(ht[c.kind]+ht[u.kind]+.09)**2)
   cost+=c===partner?1.45:c.team===u.team?.85:2.5
 }
 return cost
}
// After an actual charge, consider a second approach only while being
// challenged. Don't abandon an easy finish or the player's direct order.
function soWheel(g,u,target,stats){
 let turn=u.soTurn
 if(!turn){
  if(!u.recover||g.time<u.recover-1.65||g.time>u.recover+.6||
     u.soNext>g.time||u.cd<.8||u.hp<u.max*.43||g.time-u.hit>2.4||
     !rlEligible(u,g)||u.manual&&u.order!=='march'||target.type!=='unit'||
     (!(target.steady>=8)&&(!target.focus||target.focus===u.id))||
     target.hp<=stats.damage*1.6||ps(target,g)||te[target.kind].mounted||
     Vt(u,target)>stats.range+.65)return false
  u.soNext=g.time+6
  const theta=Math.atan2(u.x-target.x,u.z-target.z)
  const near=[]
  g.nearby(u,5,v=>near.push(v))
  let best=1.25,exit=null
  for(const a of [.56,-.56,0]){
   const p={x:u.x+3.32*Math.sin(theta+a),z:u.z+3.32*Math.cos(theta+a)}
   if(!rxReach(g,u,p))continue
   let score=3+Math.abs(a)-soLane(u,p,near)
   for(const v of near){
    if(v===target||v===u)continue
    const d=$(v,p)
    if(d<1)score-=3
    else if(d<6.25&&g.hostile(u.team,v.team))score-=2
   }
   if(score>best){best=score;exit=p}
  }
  if(!exit)return false
  turn=u.soTurn={...exit,foe:target.id,until:g.time+1.5}
 }
 const d=Math.sqrt($(turn,u))
 if(!rlEligible(u,g)||turn.foe!==target.id||g.time>=turn.until||d<.18||
    ps(target,g)||!rxReach(g,u,turn)||$(target,u)>30){
  void(u.soTurn=undefined)
  return false
 }
 u.route=u.detour=null
 u.action='walk'
 g.crowd.steer(u,(turn.x-u.x)/d,(turn.z-u.z)/d,Math.min(d,Wt*stats.speed),d,turn)
 return true
}
function soValidate(u,state){
 const t=u.soTurn,now=state.ticks*Wt
 if(u.soNext!=null&&(!Number.isFinite(u.soNext)||u.soNext>now+6.1)||
    t!=null&&(!ou(u.kind)||!Number.isSafeInteger(t.foe)||!Number.isFinite(t.until)||
    t.until>now+1.6||!Number.isFinite(t.x+t.z)||!gi(t.x,t.z,state.options.height??128)))
  throw Error('Invalid cavalry turn')
}
// Shared, quantized materials keep the fade local to baked casualties.
// The renderer never changes a living unit's material or the saved roster.
const soShades=[]
function soShade(actor,age){
 const k=Math.min(15,Math.floor(age*16))
 if(!soShades[k]){
  const mat=QT.clone()
  mat.color.multiplyScalar(1-.48*k/15)
  mat.transparent=true
  mat.opacity=1-(k+1)/16
  mat.depthWrite=false
  soShades[k]=mat
 }
 actor.material=soShades[k]
}

function rlEligible(u,g){
 return rxFree(u)&&!u.guard&&!u.escort&&!u.raidUntil&&!u.aidUntil&&!ps(u,g)&&
  !u.onWatch&&u.tactic!=='patrol'&&u.tactic!=='flank'&&!u.rxRelief
}
function rlHit(g,u,shot){
 if(u.type!=='unit'||u.hp<=0||u.hp>u.max*.58||u.rxReady>g.time||!shot?.from)return
 const k=te[u.kind]
 if(!k.damage||k.role==='Worker'||k.role==='Siege'||k.large||!rlEligible(u,g))return
 const foe=g.get(shot.from)
 if(!foe||foe.type!=='unit'||foe.post||foe.climb||foe.hp<=0||$(u,foe)>12.25||
    !g.hostile(u.team,foe.team)||((u.forward||Fr(g,u))&&!g.seen(foe)))return
 if(u.rxUntil>g.time)return
 if(foe.hp<=foe.max*.18&&u.hp>u.max*.26)return
 u.rxReady=g.time+.8
 const gap=Math.sqrt($(u,foe))
 if(gap<.05)return
 const dx=(u.x-foe.x)/gap,dz=(u.z-foe.z)/gap
 let reserve=null,score=-Infinity,medic=null
 const crowd=[]
 g.nearby(u,4.5,v=>{
  crowd.push(v)
  if(v.team!==u.team)return
  const unit=te[v.kind],x=v.x-u.x,z=v.z-u.z,depth=x*dx+z*dz
  if(unit.heal&&depth>0&&!v.post&&rxReach(g,u,v)){medic=v;return}
  if(depth<.1||depth>3.6||v.hp<v.max*.65||unit.range>=2||!unit.damage||
     unit.role==='Worker'||unit.role==='Siege'||unit.large||v.manual||v.swing&&!v.swing.spent||
     v.rxReady>g.time||v.rxUntil>g.time||v.action==='attack'||!rlEligible(v,g))return
  const side=Math.abs(x*dz-z*dx)
  if(side>2.45)return
  const rank=(v.band&&v.band===u.band?1:0)+(au(v.kind)&&ou(foe.kind)?1.5:0)-side-.45*depth
  if(rank>score&&rxReach(g,v,u)){reserve=v;score=rank}
 })
 if(!reserve&&!medic)return
 // Earlier rotation requires a fresh replacement, not just a nearby healer.
 if(u.hp>u.max*.47&&(!reserve||gap>2.6||foe.hp<foe.max*.38))return
 // Leave a lane for the relief unit. Score actual destinations, including
 // nearby threats and healing range, without granting healing or immunity.
 const stride=Math.min(3.4,g.stats(u).speed*1.55)
 let best=0,point=null
 for(const side of [1.12,-1.12,0,1.85,-1.85]){
  const p={x:u.x+dx*stride+dz*side,z:u.z+dz*stride-dx*side}
  if(!rxReach(g,u,p))continue
  let value=3.6-Math.abs(Math.abs(side)-1.12)*.48-soLane(u,p,crowd,reserve)
  if(reserve){
   const lateral=(reserve.x-u.x)*dz-(reserve.z-u.z)*dx
   if(lateral*side<0)value+=.5
  }
  if(medic)value-=.35*Math.sqrt($(medic,p))
  if(reserve)value-=.25*Math.sqrt($(reserve,p))
  for(const v of crowd){
   const d=$(p,v)
   if(d<(ht[u.kind]+ht[v.kind]+.1)**2)value-=5
   else if(d<4&&g.hostile(u.team,v.team))value-=3
  }
  if(value>best){point=p;best=value}
 }
 if(!point)return
 void(u.soTurn=undefined);u.rxReady=g.time+9
 u.rxRelief={...point,enemy:foe.id,partner:reserve?.id||medic.id,phase:'withdraw',until:g.time+1.35,end:g.time+3.2}
 if(reserve){
  void(reserve.soTurn=undefined);reserve.rxReady=g.time+4
  reserve.rxRelief={x:u.x,z:u.z,enemy:foe.id,partner:u.id,phase:'cover',until:g.time+2.1,end:g.time+2.1}
 }
}
function rlClear(g,u){
 const state=u.rxRelief
 if(!state)return
 const peer=g.get(state.partner)
 if(peer?.rxRelief?.partner===u.id)void(peer.rxRelief=undefined)
 void(u.rxRelief=undefined)
}
function rlAct(g,u){
 const r=u.rxRelief
 if(!r)return false
 const foe=g.get(r.enemy),other=g.get(r.partner)
 if(!other||other.hp<=0||other.team!==u.team||other.post||other.climb||g.time>=r.end||
   !rxFree(u)||u.guard||u.regroup||u.escort||u.onWatch||u.rxUntil>g.time){
  void(u.rxRelief=undefined)
  return false
 }
 const danger=foe&&foe.hp>0&&!foe.post&&!foe.climb&&g.hostile(u.team,foe.team)&&
  (!(u.forward||Fr(g,u))||g.seen(foe))
 if(r.phase==='cover'){
  if(!danger||other.rxRelief?.phase!=='withdraw'&&other.rxRelief?.phase!=='rally'||$(r,foe)>25||other.rxRelief?.partner!==u.id){
   void(u.rxRelief=undefined)
   return false
  }
  // Fill the vacated space while reloading. A ready strike always wins.
  const reach=Dn(u,foe,g.stats(u).range)
  if(Vt(u,foe)<=reach&&(u.cd<.15||$(u,r)<.32||$(foe,r)>reach*reach)){
   u.angle=Math.atan2(foe.x-u.x,foe.z-u.z)
   u.action='attack'
   if(u.cd<1e-4)g.beginStrike(u,foe)
   return true
  }
 }
 const d=Math.sqrt($(u,r))
 if(r.phase==='withdraw'&&te[u.kind].range>2&&u.cd<1e-4&&danger&&Vt(u,foe)<g.stats(u).range){
  if(u.hp>u.max*.25||$(u,foe)>4){void(u.rxRelief=undefined);return false}
 }
 if(r.phase==='withdraw'&&(g.time>=r.until||d<.18||!danger||$(r,foe)<=$(u,foe))){
  r.phase='rally'
  r.end=Math.min(r.end,g.time+1.5)
 }
 if(r.phase==='rally'){
  // Ranged survivors may resume shooting as soon as they're ready.
  if(te[u.kind].range>2&&u.cd<1e-4){void(u.rxRelief=undefined);return false}
  // Never wait through a breakthrough. Resume the normal combat loop.
  let pressed=danger&&$(foe,u)<3.24
  if(!pressed&&g.ticks%3===u.id%3)g.nearby(u,1.8,v=>{
   if(g.hostile(u.team,v.team)&&te[v.kind].damage&&te[v.kind].range<2)pressed=true
  })
  if(u.hp>=u.max*.68||g.time-u.hit<.25||pressed){
   void(u.rxRelief=undefined)
   return false
  }
  if(danger)u.angle=Math.atan2(foe.x-u.x,foe.z-u.z)
  return true
 }
 if(r.phase==='cover'&&d<.18){
  u.angle=Math.atan2(foe.x-u.x,foe.z-u.z)
  return true
 }
 if(d<.1||!rxReach(g,u,r)){
  void(u.rxRelief=undefined)
  return false
 }
 u.route=u.detour=null
 u.action='walk'
 const speed=g.stats(u).speed*(r.phase==='withdraw'?1.32:1)
 g.crowd.steer(u,(r.x-u.x)/d,(r.z-u.z)/d,Math.min(d,Wt*speed),d,r)
 return true
}
// All text is authored by situation. Never join a random oath to an unrelated order.
const cvCommon={
 struck:["That one found me!","Mercy, that stung!","Still in one piece!","They've found us!"],
 tend:["Stay with me.","Rest a moment.","Give me thy hand.","Easy, friend."],
 wheel:["Once more, lads!","About, my heart!","Round we go!","Easy, easy now!","Give her rein!","A wider turn!","Ho, lad, about!","Away and round!"],
 kite:["Let the fools chase!","Still they follow!","Come closer, friend!","Mind the distance!","Make 'em run for it!","Back a little yet!","Too near by half!","Long legs, have ye?"],
 withdraw:["I must give way!","Make way, I bleed!","A hand, good folk!","My strength fails!","Mercy, let me pass!","Take my place!","A moment, brother!","My legs give way!","Let me by, I pray!","My heart, be still!"],
 cover:["Behind me, lad!","I've thy place!","Pass, I'll stand!","Lean on me!","Here, by my side!","I'll see thee through!","Away, I have them!","Go, save thy breath!"],
 rally:["To the colours!","There, the banner!","Gather round!","Steady, friends.","Breath comes again.","To me, stragglers!","Find thy fellows!","Still on my feet!"],
 evade:["Have a care!","Down, lads!","Mind thy head!","Fortune spare me!","Ware the sky!","Too close!","Hear that whistle?","By a hair!"],
 shelter:["Shields, I beg you!","See the wounded through!","Keep them from me!","Room for the hurt!","To shelter, quick!","A shield, for pity!"],
 set:["Close your ranks!","Feet firm, lads!","Make a wall!","Here comes the tide!","Stand shoulder close!","Steady, steady…"],
 brace:["Stand your ground!","Hold fast, lads!","Let them come!","Steel yourselves!","No step farther!","Here we stand!","The line must hold!"]
}
// Realm columns follow the reaction keys below. Each pair belongs to one moment.
const cvKeys=['wheel','kite','withdraw','cover','rally','evade','shelter','set','brace','struck','tend']
const cvRealms={
 vale:[
 ["Round for the Vale!","By the Sun, about!"],["Lead them a merry mile!","Run, ye March hares!"],["Vale folk, a hand!","Sun keep me…"],["A Marcher stands!","For Edric, I'll stand!"],["To the golden sun!","Vale folk, to me!"],["Sun blind them!","Down, Marchers!"],["Vale shields, here!","Sun grant me shelter!"],["Ranks of the Vale!","Stand, March folk!"],["For hearth and Vale!","Hold for Edric!"]],
 fjord:[
 ["As the tide turns!","Round, Skeld riders!"],["Chase the north wind!","Run till winter!"],["Kin, let me through!","Skeld, lend a hand!"],["Blood of my blood!","At my back, kinsman!"],["One hearth, one hall!","Skeld, to the runes!"],["Low, sons of Skeld!","Like hail at sea!"],["Kin, shelter me!","Make a roof, Skeld!"],["Shoulder to shoulder!","Like oak on oak!"],["Hard as the fjord!","Stand for Astrid!"]],
 dune:[
 ["Turn with the wind!","Moon riders, round!"],["Chase a mirage!","Let them taste dust!"],["A drop of water…","Moon, see me home!"],["Rest in my shade!","The Court keeps faith!"],["To the silver moon!","Hear the Court's drums!"],["Down, desert kin!","A bitter rain!"],["Shade, for mercy!","Shelter the stricken!"],["Close as palm roots!","Stand for the wells!"],["For the Saffron Court!","Hold for Idris!"]],
 jade:[
 ["Turn at the drum!","Ride the river bend!"],["Lead them upstream!","Yield like the reed!"],["Brothers, I falter!","Home seems far…"],["Pass the line, friend!","My turn at the drum!"],["To the lotus banner!","Heed the muster drum!"],["Hail on the tiles!","Low as river grass!"],["Guard the healers!","Room by the banner!"],["Ranks like roof tiles!","Rooted as the pine!"],["Hold for the throne!","Firm as the peaks!"]],
 japan:[
 ["Turn for the clan!","Round the crest!"],["Let them chase leaves!","Fall like the tide!"],["Clan mates, a hand!","Spirits, guide me…"],["Your place is mine!","The clan guards you!"],["To our lord's crest!","Beneath the maple!"],["Down, like cut reeds!","A storm of iron!"],["Shelter the wounded!","A path for the hurt!"],["Stand as the cedars!","Close round the crest!"],["For the shogun!","Our house stands!"]],
 france:[
 ["Montjoie! About!","Turn for the lilies!"],["Come, earn your spurs!","A fine hunt, eh?"],["Saint Denis, aid me!","France, a hand!"],["Under my colours!","My word upon it!"],["To the lilies!","France, rally here!"],["Saints above!","Ware the hail!"],["For pity, good sirs!","Room for the sick!"],["Lily ranks, close!","For the king, steady!"],["Montjoie! Saint Denis!","Stand for France!"]],
 spain:[
 ["Santiago! About!","Castile, ride round!"],["A long road awaits!","Run for the hills!"],["Mercy, Santiago!","Castile, I bleed!"],["My honour on it!","Here, under my arm!"],["To the castle banner!","Castile, gather!"],["Santiago preserve us!","Low, Castilians!"],["A path, for mercy!","Guard the wounded!"],["Firm as the sierra!","Close for the Crown!"],["For Castile!","Santiago, stand by us!"]],
 rome:[
 ["Wheel for the eagle!","Round for the City!"],["Run to the Bosporus!","Let them wear out!"],["City of gold, help me!","Comrades, I weaken!"],["Rome keeps her own!","Rest behind my rank!"],["To the eagle!","Romans, re-form!"],["Lord, have mercy!","Down, men of Rome!"],["Make way, Romans!","Mercy for the fallen!"],["Close by the eagle!","Stand like the walls!"],["For the Queen of Cities!","Rome stands here!"]]
}
const cvExperience={
 green:{withdraw:["Mother, help me…","I want my hearth!","Don't leave me!"],rally:["I live! I live!","Where's our banner?","Still here, somehow."],evade:["Mercy!","That took my cap!","My heart stopped!"],brace:["Stay by me!","No running now…"]},
 old:{withdraw:["That old wound again…","Spell me a moment.","I know when to yield."],cover:["Go on, young blood.","I've held worse.","My turn, old friend."],rally:["Count heads, lads.","Dress the ranks.","Breathe. Then stand."],evade:["Heard that before.","A finger's breadth.","Still too slow, lad."],set:["Wait for it…","No haste, lads."],brace:["Easy. Let them come.","As at the last ford."]}
}
// Signature cries use concrete details of the speaker's own service.
const cvTrade={
 villager:{struck:["Mind the little ones!","Down in the furrows!"]},
 militia:{cover:["For our homesteads!","I'll stand, neighbour!"],withdraw:["I was a ploughman…","Where's my brother?"]},
 spearman:{set:["Spears together!","Make a hedge!"],brace:["No gaps, spears!","Hold the hedge!"]},
 swordsman:{cover:["My blade for yours!","Behind my sword!"],withdraw:["My sword arm fails!","I can scarce lift it!"]},
 pikeman:{set:["Pikes, close up!","Dress the pike row!"],brace:["A wall of pikes!","No horse through!"],cover:["Behind the pikes!","My reach is yours!"]},
 guard:{cover:["Under my shield!","Here, in my shadow!"],rally:["Shields together!","Close the wall!"]},
 halberdier:{set:["Halberds, stand!","Mind the horsemen!"],brace:["Hold, halberds!","No rider passes!"]},
 champion:{cover:["Let them face me!","My oath binds me!"],rally:["Who stands with me?","Gather at my crest!"]},
 axeman:{cover:["Let my axe speak!","Behind the axemen!"]},
 raider:{withdraw:["Leave the silver!","No spoils for me!"],cover:["We leave no kin!","Go on, you rascal!"]},
 mauler:{cover:["Make room for me!","Now for the hammer!"]},
 vanguard:{cover:["First in, last out!","Our post is here!"]},
 slinger:{kite:["Stones aplenty!","Dance, little hare!","A pebble for thee!"]},
 archer:{kite:["Come closer, fool!","One more shaft!","Plenty left for thee!","A bow's length more!"]},
 crossbow:{kite:["Time to span again!","Give me a moment!","Room for the bow!"]},
 skirmisher:{kite:["Keep them panting!","A merry chase!","Legs, don't fail me!"]},
 longbow:{kite:["Yew and goose feather!","A little farther!","Another clothyard!"]},
 arbalest:{kite:["Time for the windlass!","Mind my span!"]},
 scout:{wheel:["Back by the trail!","Quick, little mare!"]},
 rider:{wheel:["Round, my beauty!","Easy on the turn!","Ho, old friend!"]},
 lancer:{wheel:["Lances, about!","One more course!","Room for a run!"]},
 knight:{wheel:["For crown and kin!","Once more, my steed!","About, good sirs!"]},
 cataphract:{wheel:["Iron ranks, about!","Round, iron riders!"]},
 horsebow:{kite:["Catch my shadow!","A shaft in passing!","Fleet hooves, now!","Run, little mare!"]},
 dragoon:{kite:["Spurs, lads!","Keep the saddle!"]},
 ram:{struck:["Under the roof!","Mind the beam!"]},
 ballista:{struck:["Clear the frame!","Low by the wheels!"]},
 mangonel:{struck:["Down by the ropes!","Ware the stones!"]},
 trebuchet:{struck:["Clear the timber!","Down, carpenters!"]},
 bombard:{struck:["Watch the powder!","Down in the smoke!"]},
 monk:{tend:["Hold still, child.","Let me bind that.","Breathe, dear soul.","A little balm…"],shelter:["I have wounds to bind!","A shield for mercy!","Spare the sick!","A hand for the hurt!"],evade:["Heaven keep us!","Mercy on us all!"]},
 herald:{cover:["Rally to my horn!","Follow my voice!"],withdraw:["The horn falls silent!","Take up my horn!"]},
 yeoman:{kite:["A chase in the Vale!","Sun at my back!"]},
 sunlance:{wheel:["Turn with the sun!","Once more for Edric!"]},
 huscarl:{cover:["The hall stands!","Behind my round shield!"]},
 berserker:{rally:["Still blood in me!","Hear me, winter!"],cover:["Send them to me!","My kin go free!"]},
 camel:{wheel:["Easy, long legs!","Turn for the wells!"]},
 windbow:{kite:["Swifter than sand!","Ride the hot wind!"]},
 ironmonk:{cover:["Peace behind me!","I shall keep watch!"]},
 repeater:{kite:["Still more to come!","Hear the clatter!"]},
 yumi:{kite:["An autumn flight!","A leaf on the wind!"]},
 samurai:{cover:["My lord has my oath!","Pass beneath my crest!"],rally:["To the clan banner!","Our name endures!"]},
 sergeant:{wheel:["Dress on my horse!","Round by files!"]},
 gendarme:{wheel:["For the lilies, ride!","Another tilt, sirs!"]},
 rodelero:{cover:["Behind my buckler!","Under my round shield!"]},
 conquistador:{kite:["Castile, ride on!","Out of the smoke!"]},
 pathfinder:{withdraw:["Back by the old path!","Let me find the trail!"]},
 manatarms:{cover:["My harness will hold!","By my sworn word!"]},
 billman:{set:["Bills, close in!","Mind the chargers!"],brace:["Bills, stand fast!","Hold, billmen!"]},
 legionary:{cover:["Into my rank!","Rome remembers!"]},
 zweihander:{cover:["Give me elbow room!","Behind the greatswords!"]},
 falconer:{kite:["Fly, my pretty!","High as a hawk!"]},
 javelineer:{kite:["A cast and away!","Fleet feet, lads!"]},
 pavise:{kite:["Room for my pavise!","Back with the shields!"]},
 handgunner:{kite:["Leave them the smoke!","Back through the haze!"]},
 outrider:{kite:["Catch my dust!","On, my beauty!"]},
 elephant:{struck:["Softly, great one!","Stay with me, old friend!"],wheel:["Slowly, great one!","About, old mountain!"]},
 towerElephant:{struck:["Steady up there!","Hold the rails!"],kite:["Sway us clear!","On, great heart!"]},
 hussar:{wheel:["Ravens, wheel!","Wings to the wind!"]},
 paladin:{wheel:["Ride for the vow!","Grace guide us round!"]},
 scorpion:{struck:["Low by the frame!","Mind the crew!"]},
 siegeTower:{struck:["Down on the boards!","Guard the bearers!"]},
 onager:{struck:["Ware the falling shot!","Keep low, crew!"]},
 organCart:{struck:["Low by the cart!","Mind the powder!"]},
 abbot:{tend:["Peace, my child.","Thou art in my care.","Hush now, brother.","Not thy hour yet."],shelter:["Shepherd the hurt!","My flock needs me!","Keep the sick safe!","Guard the brethren!"],evade:["Mercy upon this host!","Bow your heads!"]},
 marshal:{cover:["My place is here!","Fall in behind me!"],rally:["Stand by your colours!","Muster on me!"]}
}
const cvPairs=[
 ["I cannot hold!","Then yield me thy place!"],
 ["Who'll stand for me?","I will, brother!"],
 ["A hand, for pity!","Here, take mine!"],
 ["My strength is spent!","Then borrow mine!"],
 ["I bleed, friend!","Go, I'll hold them!"],
 ["Room to pass!","Here, at my shoulder!"],
 ["My knees betray me!","Steady, lean on me!"],
 ["Mind my place!","As if it were my own!"]
]
function cvMix(n){
 n=Math.imul(n^(n>>>16),0x7feb352d)
 n=Math.imul(n^(n>>>15),0x846ca68b)
 return (n^(n>>>16))>>>0
}
function cvReliefMate(g,u){
 const r=u.rxRelief,v=r&&g?.get(r.partner),s=v?.rxRelief
 return u.hp>0&&v?.hp>0&&v.team===u.team&&v!==u&&s?.partner===u.id&&s.enemy===r.enemy&&
  r.end>g.time&&s.end>g.time&&s.phase==='cover'&&['withdraw','rally'].includes(r.phase)?v:null
}
function cvExchange(g,u){
 const v=cvReliefMate(g,u)
 if(!v)return null
 const hash=cvMix(u.id^Math.imul(v.id,31)^Math.round(v.rxRelief.end*10))
 return cvPairs[hash%cvPairs.length]
}
function cvAnswer(g,u){
 const v=cvReliefMate(g,u)
 if(!v||cvReaction(v,g.time,g)!=='cover'||v.post||v.climb||v.evade||v.order==='hold')return null
 // An order alone isn't an answer. Require arrival at the gap or an actual engagement.
 const s=v.rxRelief
 return (v.x-s.x)**2+(v.z-s.z)**2<.81||v.action==='attack'&&v.swing?.to===s.enemy?v:null
}
function cvSpeak(g,u,key,recent=[]){
 const slot=cvKeys.indexOf(key)
 if(slot<0)return ''
 const realm=g?.teams?.[u.team]?.faction
 const end=key==='struck'?u.hit:key==='tend'?u.patient:key==='wheel'?u.soTurn?.until:key==='kite'||key==='shelter'?u.rxStep?.until:key==='evade'?u.evade?.until:key==='set'||key==='brace'?u.rxUntil:u.rxRelief?.end
 const hash=cvMix(Math.imul(u.id,0x9e3779b1)^Math.round((end||0)*10)^Math.imul(slot+1,1777)^(g?.options?.seed||0))
 const trade=cvTrade[u.kind]?.[key],local=cvRealms[realm]?.[slot]
 const experience=u.vrk>0?cvExperience.old[key]:u.kind==='militia'||u.kind==='villager'||u.kind==='spearman'?cvExperience.green[key]:null
 const first=hash%100
 const featured=first<34&&trade?trade:first<61&&local?local:first<79&&experience?experience:cvCommon[key]
 for(const group of [featured,cvCommon[key],local,trade]){
  if(!group)continue
  for(let j=0;j<group.length;j++){
   const line=group[((hash>>>8)+j)%group.length]
   if(!recent.includes(line))return line
  }
 }
 return featured[0]
}
// Keep extended healing and repeated hits from pinning a caption to the unit.
// This cache belongs to the renderer and is never serialized or read by combat.
const cvQuiet=new WeakMap()
function cvBrief(u,key,time){
 if(key!=='tend'&&key!=='struck')return true
 const last=cvQuiet.get(u)
 const event=key==='tend'?u.patient:u.hit
 if(!last||time<last.start||time-last.start>=7){
  cvQuiet.set(u,{start:time,key,event})
  return true
 }
 return last.key===key&&last.event===event&&time-last.start<1.65
}

function cvReaction(u,time,g){
 if(u.hp<=0)return
 if(u.evade?.until>time)return 'evade'
 if(u.soTurn?.until>time&&u.action==='walk')return 'wheel'
 if(u.rxRelief?.end>time)return u.rxRelief.phase
 if(u.rxUntil>time)return ps(u,g)?'brace':'set'
 if(u.rxStep?.until>time&&u.action==='walk')return te[u.kind].heal?'shelter':'kite'
 if(te[u.kind].heal&&u.action==='heal'&&u.patient)return 'tend'
 if((te[u.kind].large||te[u.kind].role==='Siege'||te[u.kind].role==='Worker')&&u.hp<u.max&&u.hit>0&&time>=u.hit&&time-u.hit<1.3)return 'struck'
}
function rlStatus(u,time,g){
 const mo=moStatus(u,time);if(mo)return mo
 if(u.evade?.until>time)return 'Sidestepping';if(u.soTurn?.until>time&&u.action==='walk')return 'Wheeling away'
 if(u.rxRelief?.end>time)return u.rxRelief.phase==='cover'?'Covering an ally':u.rxRelief.phase==='rally'?'Regrouping':'Falling back'
 if(u.rxUntil>time)return ps(u,g)?'Braced':u.kind==='samurai'&&g.teams[u.team].faction==='japan'?'Bracing':'Setting pikes'
 if(u.rxStep?.until>time&&u.action==='walk')return te[u.kind].heal?'Seeking shelter':'Keeping distance'
}
function rlValidate(u,state){
 const r=u.rxRelief
 if(u.rxReady!=null&&(!Number.isFinite(u.rxReady)||u.rxReady>state.ticks*Wt+9.1)||u.rxBurst!=null&&(!Number.isFinite(u.rxBurst)||u.rxBurst>state.ticks*Wt+4.1))throw Error('Invalid reserve cooldown')
 if(r==null)return
 if(!['withdraw','cover','rally'].includes(r.phase)||!Number.isSafeInteger(r.partner)||
  !Number.isSafeInteger(r.enemy)||!Number.isFinite(r.x)||!Number.isFinite(r.z)||
  !Number.isFinite(r.end)||!Number.isFinite(r.until)||r.end>state.ticks*Wt+3.3||
  r.until>r.end+.01&&r.phase!=='rally'||!gi(r.x,r.z,state.options.height??128))throw Error('Invalid relief order')
}

function rxFree(u){
 return !u.post && !u.climb && !u.regroup && !u.forming && !u.atSlot &&
  !u.breach && !u.evade && u.sentry==null && u.tactic!=='breach' &&
  (u.order==='idle'||u.order==='march'||(!u.manual&&
   (u.order==='guard'||(u.order==='attack'&&(u.tactic==='screen'||u.tactic==='assault')))))
}
function rxReach(g,u,p){
 if(u.guard && $(u.guard,p)>4)return false
 return g.nav.wide(u,p,u.team,Nt(u.kind))
}
// A blast threatens neighbours too, including when ground was targeted.
function rxBlast(g,shot,target){
 if(!shot.splash||shot.duration<.4)return
 const impact={x:shot.tx,z:shot.tz}
 g.nearby(impact,shot.splash,u=>{
  if(u!==target&&g.hostile(shot.team,u.team))Ey(g,shot,u)
 })
}
// Prefer nearby attackers threatening the back line. Use the existing
// acquisition pass so the infantry does not run a second crowd search.
function rxPriority(g,u,c,kind){
 if(!kind||kind.range>=2||kind.role==='Siege'||u.manual||u.raidUntil||u.tactic==='flank')return 0
 if(kind.mounted)return ps(c,g)&&YA(c,u,c.front)>.42?14:0
 if(au(u.kind)&&ou(c.kind)&&c.momentum>1)return -10
 const ward=g.get(c.focus||c.target)
 if(!ward||ward.type!=='unit'||ward.team!==u.team||$(ward,c)>16)return 0
 const v=te[ward.kind]
 return v.range>2||v.heal||v.role==='Siege'?-12:0
}
function rxBrace(g,u,c){
 if(!canBrace(u.kind,g.teams[u.team])||!rxFree(u))return false
 if(!c||c.type!=='unit'||!ou(c.kind)||$(u,c)>36){
  if(u.rxUntil>g.time){u.rxUntil=0;u.steady=0}
  return false
 }
 const angle=Math.atan2(c.x-u.x,c.z-u.z)
 if(!(u.rxUntil>g.time&&u.rxRider===c.id)){
  if(!(c.momentum>=.5)||!Number.isFinite(c.runAngle)||YA(c,u,c.runAngle)<.8)return false
  // A set wall keeps its front while the horse comes in anywhere inside it.
  if(u.steady>=8&&Math.cos(u.front-angle)>.5){u.rxUntil=g.time+1.65;u.rxRider=c.id;u.angle=u.front;return true}
  if(u.steady&&Math.cos(u.front-angle)<.8)u.steady=0
  u.rxUntil=g.time+1.65
  u.rxRider=c.id
  u.front=angle
 }
 u.angle=u.front
 return true
}
// Choose a short, open retreat during recovery. Side exits let the unit
// slip behind friendly infantry instead of pushing through their bodies.
function rxStep(g,u,kind,stats){
 if(!(kind.role==='Ranged'||kind.heal||kind.mounted&&kind.range>2)||!rxFree(u))return false
 if(!kind.heal&&u.cd<.12)return false
 const mark=kind.heal?null:g.get(u.focus)
 if(mark&&mark.type==='building')return false
 if(!(u.rxStep?.until>g.time)){
  if(u.rxRest>g.time||g.ticks%3!==u.id%3)return false
  const local=[];let danger=null,dist=Math.min(4,stats.range*.68)**2,screen=null,near=16
  g.nearby(u,4,c=>{
   local.push(c);const v=te[c.kind],d=$(u,c)
   if(v.range>=2||!v.damage||v.role==='Siege'||v.role==='Worker')return
   if(g.hostile(u.team,c.team)){
    if(d<dist&&(!(u.forward||Fr(g,u))||g.seen(c))){danger=c;dist=d}
   }else if(d<near&&c.team===u.team&&!v.mounted){screen=c;near=d}
  })
  if(!danger||dist<.001||!kind.heal&&dist>4&&danger.action!=="walk"&&!danger.focus)return false
  const leash=kind.mounted?8:kind.heal?5:6.5
  const theta=Math.atan2(u.x-danger.x,u.z-danger.z)
  const burst=dist<5.76&&!(u.rxBurst>g.time)&&!u.guard
  const stride=Math.min(kind.mounted?1.65:burst?1.47:1.18,stats.speed*(kind.heal ? .6 : u.cd))
  // Limit repeated retreats to the local sector until contact breaks.
  const anchor=u.rxStep?.until>g.time-4 ? u.rxStep.anchor : {x:u.x,z:u.z}
  let best=0,goal=null
  for(const offset of [0,.86,-.86,1.42,-1.42]){
   const p={x:u.x+stride*Math.sin(theta+offset),z:u.z+stride*Math.cos(theta+offset)}
   if($(anchor,p)>leash*leash||mark&&$(p,mark)>(stats.range+.12)**2||!rxReach(g,u,p))continue
   let score=Math.sqrt($(p,danger))-Math.sqrt(dist)
   if(score<.09)continue
   score-=.5*soLane(u,p,local,screen)
   if(screen)score+=.48*(Math.sqrt($(screen,u))-Math.sqrt($(screen,p)))
   for(const c of local){if($(p,c)>1.5625)continue
    if(c!==u&&$(c,p)<(ht[u.kind]+ht[c.kind]+.12)**2)score-=2
    else if(c!==danger&&g.hostile(u.team,c.team))score-=.8
   }
   if(score>best){best=score;goal=p}
  }
  if(!goal){
   // A blocked escape should not send units into repeated path searches.
   u.rxRest=g.time+.65
   if(u.rxStep && u.rxStep.anchor===anchor)u.rxStep.until=g.time
   return false
  }
  if(burst)u.rxBurst=g.time+4
  u.rxStep={...goal,anchor,until:g.time+.6,threat:danger.id}
  u.rxRest=g.time+(kind.heal?1.9:kind.mounted ? .76 : .93)
 }
 const goal=u.rxStep,c=g.get(goal.threat),d=Math.sqrt($(goal,u))
 if(mark&&$(mark,u)>(stats.range-.12)**2&&$(mark,goal)>$(mark,u))return false
 if(!c||c.hp<=0||d<.04||$(c,u)>20||$(c,goal)<=$(c,u)||!rxReach(g,u,goal))return false
 u.action='walk'
 u.route=u.detour=null
 g.crowd.steer(u,(goal.x-u.x)/d,(goal.z-u.z)/d,Math.min(d,Wt*stats.speed*(u.rxBurst>g.time+3.4?1.24:1)),d,goal)
 return true
}

function rxValidate(state){
 for(const u of state.entities){
  soValidate(u,state);rlValidate(u,state);const p=u.rxStep
  if((p!=null&&(!Number.isFinite(p.x)||!Number.isFinite(p.z)||!Number.isFinite(p.until)||
     !Number.isFinite(p.anchor?.x)||!Number.isFinite(p.anchor?.z)||!Number.isSafeInteger(p.threat)))||
     (u.rxUntil!=null&&!Number.isFinite(u.rxUntil))||(u.rxRest!=null&&!Number.isFinite(u.rxRest)))
   throw Error('Invalid combat reaction')
 }
}

  function Ey(i, e, t) {
    let n = te[t.kind];
    if (t.hp <= 0 || t.post || t.climb || t.evade || t.restStep > i.time || t.order === "hold" || t.order === "post" || t.atSlot && t.deploy || n.role === "Siege" || n.large || n.role === "Worker" || ps(t,i) || t.order === "move" || t.regroup || i.time - t.lastSwing < 0.45 && n.range < 2 || t.manual && t.order !== "idle" && t.order !== "march" || e.duration < 0.3 || t.rxUntil>i.time || t.forming || t.band && !e.splash && n.role!=="Ranged" && !n.mounted) return;
    let s = e.duration * 10, r = ht[t.kind] + e.padding + 0.09;
    if (Math.hypot(t.x + (t.vx || 0) * s - e.tx, t.z + (t.vz || 0) * s - e.tz) > Math.max(r, e.splash * 0.78)) return;
    let a = n.vision || n.mounted || t.kind === "skirmisher";
    if (qu(e.id, t.id + 311) > (e.splash ? 0.9 : a ? 0.67 : 0.29)) return;
    let f = i.stats(t).speed, c = Ie(f * (e.duration - 0.1), 0.27, 1.85);
    if (c < r * 0.81 && !e.splash) return;
    let d = e.splash && $(t,{x:e.tx,z:e.tz})>.04 ? Math.atan2(t.x-e.tx,e.tz-t.z) : Math.atan2(e.tz - e.z, e.tx - e.x), u = (e.id ^ t.id) & 1 ? 1 : -1, l = Nt(t.kind), h = 0, p;
    for(let j=0;j<4;j++){
      if(j===2&&(p||e.splash||e.duration<.4))break
      const A=j%2?-u:u,angle=j<2?d:d+A*.64
      let m={x:t.x+c*A*Math.sin(angle),z:t.z-c*A*Math.cos(angle)};
      if (!i.nav.wide(t, m, t.team, l)) continue;
      let x = Math.hypot(m.x - e.tx, m.z - e.tz);if(t.guard && $(m,t.guard)>4 || x<=Math.hypot(t.x-e.tx,t.z-e.tz))continue;
      x <= h || (i.nearby(m, 1.6, (b) => {
        b !== t && $(b, m) < (ht[b.kind] + ht[t.kind] + 0.08) ** 2 && (x -= 3);
      }), x > h && (h = x, p = m));
    }
    p && (t.evade = { ...p, start: i.time + 0.1, until: i.time + e.duration, shot: e.id }, t.restStep = i.time + (a ? 2.75 : 4.5));
  }
  function Xg(i, e, t) {
    let n = e.evade;
    if (!n || i.time < n.start) return false;
    let s = n.x - e.x, r = n.z - e.z, o = Math.hypot(s, r);
    return n.until < i.time - 1e-3 || o < 0.045 || e.order === "hold" || e.post || ps(e,i) || !i.nav.wide(e, n, e.team, Nt(e.kind)) ? (e.evade = null, false) : (e.route = null, e.detour = null, e.action = "walk", e.evadingShot = n.shot, i.crowd.steer(e, s / o, r / o, Math.min(o, t * i.stats(e).speed), o, n), true);
  }
  function Zu(i, e, t, n) {
    let s = i.get(e.from)?.kind;
    s === "slinger" || s === "falconer" ? e.flight = "sling" : s === "scorpion" || s === "ballista" ? e.flight = "bolt" : (s === "javelineer" || s === "skirmisher") && (e.flight = "dart"), s === "trebuchet" && (e.high = 2.2), te[s]?.mounted && (e.high += te[s].large ? 0.93 : 0.48), te[t.kind]?.mounted && (e.ty = te[t.kind].large ? 1.19 : 0.86), t.climb && (e.ty = dc(mxDeck(i.get(t.climb.fort)), t.climb.rise) + 0.44);
    let r = Math.sqrt($(e, t)), o = Math.max(2, Math.ceil(r / (e.stone ? 8.5 : e.volley ? 31 : e.big ? 9.8 : 15.5) / n));
    if (e.left = e.duration = o * n, e.fixed = true, e.padding = e.big ? 0.16 : 0.125, t.type === "unit") {
      let a = i.teams[e.team], f = a.tech.includes("ballistics"), c = Math.hypot(t.vx || 0, t.vz || 0), d = (f ? 1 : e.big ? 0.06 : 0.22 + 0.24 * Ie((0.29 - c) / 0.1, 0, 1)) * Math.min(1, 0.47 / (c || 1)), u = (f ? 0.053 : 0.24) * Math.min(1, r / 6) * (e.big ? 1.16 : 1), l = qu(e.id, e.from) * Math.PI * 2, h = u * Math.sqrt(qu(e.id, t.id));
      e.tx = Ie(t.x + (t.vx || 0) * o * d + Math.cos(l) * h, 0.01, roadW - 0.01), e.tz = Ie(t.z + (t.vz || 0) * o * d + Math.sin(l) * h, 0.01, i.height - 0.01), Ey(i, e, t), a.totals.shots = (a.totals.shots || 0) + 1, e.field = true;
    }
    rxBlast(i,e,t);i.projectiles.push(e), Zg(i, e, t), Sg(i, e, t);
  }
  function ky(i, e, t, n) {
    i.nearby(t, e.splash, (s) => {
      if (s === n || !i.hostile(e.team, s.team)) return;
      let r = Math.sqrt($(s, t));
      if (r >= e.splash) return;
      let o = 1 - 0.86 * r / e.splash, a = Math.max(1, e.power * 0.42 * o - i.stats(s).missile * 0.5);
      i.hurt(s, a, e.team, e);
    });
  }
  function Ry(i, e) {
    let t = { x: e.tx, z: e.tz }, n = i.get(e.to), s = n && n.hp > 0 && !n.post && i.hostile(n.team, e.team);
    if (e.padding == null) {
      let o = s && (!e.fixed || n.type === "building" || $(n, t) <= (0.45 + ht[n.kind]) ** 2);
      wu(i, e, t, n, o, false), o ? i.impact(e, n) : (t.fx = Wu(i, e, n, false, false) || null, i.event(e.big ? "blast" : "miss", t));
      return;
    }
    let r = s && (n.type === "building" || $(n, t) <= (ht[n.kind] + e.padding) ** 2);
    if (r) {
      let o = e.block && cc(n, e);
      o && (n.blocked = i.time, t.kind = "block");
      let a = e.block ? Math.max(sbCarrier(n)&&!e.big?0:1, e.unblocked * (o ? 1 - e.block : 1)) : e.damage;
      i.hurt(n, a, e.team, e);
    } else if (e.field) {
      let o = i.teams[e.team].totals;
      if (o.misses = (o.misses || 0) + 1, s && n.evadingShot === e.id) {
        let a = i.teams[n.team].totals;
        a.dodges = (a.dodges || 0) + 1, i.event("dodge", n, "", n.team);
      }
    }
    wu(i, e, t, n, r, t.kind === "block"), e.splash && ky(i, e, t, r ? n : null), t.fx = Wu(i, e, n, r, t.kind === "block") || null, i.event(e.big ? "blast" : r ? "hit" : "miss", t, "", e.team);
  }
  function jg(i, e) {
    if (!i.projectiles.length) return;
    let t = 0;
    for (let n of i.projectiles) n.left -= e, n.left > 1e-6 ? i.projectiles[t++] = n : Ry(i, n);
    i.projectiles.length = t;
  }
  var Iy = (i) => i.upgrade === "arrows" ? 4 : Me[i.kind].arrows || (Me[i.kind].damage ? 1 : 0), Wt = 0.1, gc = 180, Xu = 360, xc = 135, bc = 96, Py = Se(0, 320, 0, 160), cd = ["wood", "gold", "stone"], Yu = (i) => i.kind === "hall" ? Py : Me[i.kind].cost, By = [["hall", 0, 0], ["mill", -7.5, -5.5], ["farm", -8, 0], ["house", 4.5, -4.5], ["house", 8.5, -4.5], ["barracks", 7, 2], ["tower", 12.5, -4.5], ...[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5].map((i) => [i === -0.5 ? "gate" : "palisade", 12.5, i, 1])], Ly = [["villager", -4, 1.6], ["villager", -4.5, 3], ["villager", -6.6, 4.1], ["villager", -4, -2.6], ["villager", -2.7, 4.15], ["villager", 1.5, 5.3], ["villager", 4.3, 5], ["villager", -7.3, -0.8], ["spearman", 3.55, -0.58], ["spearman", 4.45, -0.58], ["militia", 3.55, 0.6], ["militia", 4.45, 0.6], ["archer", 0.28, 3.9], ["archer", 1.36, 3.9], ["archer", 2.44, 3.9]], Ps = (i, e) => i.reduce((t, n) => t + e(n), 0);
  function rn(i, e, t, n = $) {
    let s = 1 / 0, r = null;
    for (let o of i) if (!t || t(o)) {
      let a = n(e, o);
      a < s && (s = a, r = o);
    }
    return r;
  }
  function Ac(i, e, t = null) {
    return ai.every((n) => !e[n] || i.res[n] >= e[n] + (t?.[n] || 0));
  }
  function Ws(i, e, t = -1) {
    for (let n of ai) i.res[n] += t * e[n];
  }
  function Dy(i, e) {
    let { id: t, alliance: n, faction: s, home: r } = i, a = { normal: 88, hard: 78, easy: 312, peace: 1e9 }[el(i, e)];
    return { ...i, out: false, fallenAt: null, target: -1, focusUntil: 0, rallyUntil: 0, rallyFor: -1, loadouts: {}, intel: {}, plan: "Gathering supplies", nextRaid: a + 47 + t * 4, raids: 0, defeats: 0, style: t === 0 ? "adaptive" : Ht[s].style, age: 1, res: Se(285, 375, 145, 140), tech: [], study: null, backlog: [], badges: [], orders: { economy: true, research: true, army: t !== 0 }, policy: { economy: "balanced", research: "growth", army: t === 0 || e === "peace" ? "guard" : "campaign" }, report: { economy: "Assigning workers", research: "Planning discoveries", army: "Under your command" }, sleep: {}, avoid: [], nextWave: a + Math.max(0, t - 1) * 4, waves: 0, home: r, totals: { trained: 0, built: 0, kills: 0, lost: 0, gathered: 0, advances: [] }, income: Se(), ledger: [], lastAlert: -100, lastFight: -100, canBuildAt: 0, planIndex: 0, lastOrder: 0, bank: Se() };
  }
  const lcCatalog={"japan":[["Inari Shrine","Rural income","Each 20 food villagers deliver also earns 1 gold.","abbey"],["Clan Muster Hall","Reinforcements","Five paid Barracks or Range recruits bring a free Yari Kachi if space permits.","barracks"],["Rice Estates","Farm economy","Samurai cost 106 food and 23 gold. Shift 30 gold to food per recruit.","mill"],["Foreign Quarter","Early firearms","Train Hand Cannoneers now for 60 food, 24 wood and 48 gold. Keep this price in Imperial.","market"],["School of the Banners","Experienced troops","Samurai and Yumi Ashigaru enter service at Veteran rank.","range"],["Shogun’s Foundry","Heavy artillery","Train Bombards at Siege Works for 180 wood and 145 gold.","workshop"]],"vale":[["Sunlit Orchard","Food supply","Berries yield twice as much before depletion. Farms cost 40 wood instead of 65.","mill"],["Beacon Tower","Border defense","Lookouts fire a defensive arrow.","tower"],["Royal Yew Forest","Archers","Longbows cost 35 food and 68 wood, with no gold cost.","range"],["Couriers’ Lodge","Cavalry","Sun Lancers cost 135 food and 30 gold.","stable"],["Crown Marches","Town control","Each controlled town grants 20 extra housing and double income. On maps without towns, gain 20 housing and 72 gold per minute.","keep"],["Hall of the Sun","Experienced troops","New Sun Yeomen and Sun Lancers begin at Veteran rank.","barracks"]],"fjord":[["Fur Exchange","Timber income","Every 20 wood delivered also earns 1 gold.","market"],["Hall of Spoils","Battle spoils","Earn 7 gold for every enemy military kill. Villagers pay nothing.","barracks"],["Oath Circle","Shield infantry","New Huscarls start at Veteran rank.","abbey"],["Red Forge","Shock troops","Berserkers replace 35 of their 50 gold cost with wood.","smith"],["King’s Road","Mobility","Barracks troops and cavalry move 15% faster while the landmark stands.","stable"],["Great Timberworks","Siege economy","Rams and Trebuchets can be paid for entirely in wood.","workshop"]],"dune":[["Silk Bazaar","Market rates","Market exchanges return 85 instead of 65 per 100 traded.","market"],["Caravan Well","Mining income","Every 10 gold delivered by miners earns 1 wood.","mill"],["Wind Pavilion","Veteran archers","New Wind Archers start at Veteran rank.","range"],["Nomads’ Council","Gold savings","Horse Archers cost 73 food and 30 wood. Shift all 25 gold to food.","stable"],["Ivory Court","War elephants","Both elephant lines begin at Veteran rank.","keep"],["Palace of the Winds","Rapid training","Stable recruits train in 25% less time.","barracks"]],"jade":[["Ministry of Works","Army production","The second Barracks, Range, Stable, Monastery and Siege Works each cost half wood. Foundations count.","smith"],["Mountain Temple","Shock troops","Iron Monks cost 84 food and 11 gold.","abbey"],["Stone Treasury","Fortification","Half the stone cost of walls, towers and Citadels.","market"],["Banner School","Reinforcements","Every 4 paid Range recruits bring a free Iron Monk.","range"],["Jade Guard Hall","Experienced troops","New Iron Monks and Zhuge Crossbowmen start at Veteran rank.","keep"],["War Ministry","Combat experience","Infantry, cavalry and archers recruited under this landmark earn double combat XP while it stands.","barracks"]],"france":[["Marshal’s Paddock","Cavalry","Mounted Sergeants cost 89 food and 12 gold.","stable"],["Royal Hunt","Reconnaissance","Train Scouts for 35 food, and all mounted units gain 2 sight.","barracks"],["Field of Lilies","Heavy cavalry","Gendarmes cost 108 food, 38 wood and 35 gold.","abbey"],["Siege College","Siege access","Unlock Onagers and replace 40 of their gold cost with wood.","workshop"],["Royal Stud","Cavalry economy","Train Mounted Sergeants and Gendarmes individually for 25% less food and gold.","mill"],["Grand Tourney","Veterans and Knights","Mounted Sergeants and Gendarmes start at Veteran rank. Includes Horse Fair, so Knights cost 120 food and 32 gold instead of 92 food and 60 gold.","keep"]],"spain":[["Royal Mint","Mining income","Each 12 gold delivered by villagers earns 1 stone.","market"],["Arsenal of Seville","Infantry","Rodeleros cost 59 food and 23 wood, no gold.","smith"],["Gunmakers’ Quarter","Early firearms","Unlock Hand Cannoneers in Castle. They train in 25% less time in Castle and Imperial.","workshop"],["Riders’ Plaza","Mounted gunners","Conquistadors cost 81 food, 30 wood and 26 gold.","stable"],["Palace of Captains","Veteran gunners","New Hand Cannoneers and Conquistadors start at Veteran rank.","keep"],["Order of Santiago","Veteran front line","New Paladins and Rodeleros start at Veteran rank.","abbey"]],"rome":[["Chain of Beacons","Border defense","Lookouts fire a defensive arrow and gain 2 sight.","tower"],["Imperial Granaries","Food supply","Farms cost 35 wood instead of 65 and hold a fifth worker.","mill"],["Praetorian School","Veteran infantry","New Legionaries begin at Veteran rank.","barracks"],["Engineering Academy","Siege economy","Rams and Ballistas replace their full gold cost with wood.","smith"],["Engine Court","Rapid training","Siege Works training takes 30% less time.","workshop"],["Double Walls","Fortress volleys","Guard Towers and Citadels fire two extra arrows per volley.","keep"]]};
// Tables are keyed by realm, then permanent slot (Feudal A/B, Castle A/B, Imperial A/B).
const lcPrices={
 japan:{2:{samurai:[106,0,23]},3:{handgunner:[60,24,48]}}
}
const lcVeterans={
 japan:{4:['samurai','yumi']}
}
const lcFavorites={
 japan:[[],[],['samurai'],['handgunner'],['samurai','yumi'],['bombard']]
}
function lcPerk(t,id,k){return t?.faction===id&&lcOn(t,k)}
function lcAllows(t,u){
 return hs(u,t.faction)||(u.key==='onager'&&lcPerk(t,'france',3))||(u.key==='bombard'&&lcPerk(t,'japan',5))
}
function lcRequired(t,u){
 return u.key==='handgunner'&&(lcPerk(t,'japan',3)||lcPerk(t,'spain',2))?3:u.age
}
function lcUnitPrice(t,kind,c,job=null,paid=null){
 if(!t.lc)return c
 const active=k=>paid==null?lcOn(t,k):!!(paid&(1<<k))
 const mark=k=>{if(job)job.lcMask=(job.lcMask||0)|(1<<k)}
 for(const k of t.lc.picks){
  const price=lcPrices[t.faction]?.[k]?.[kind]
  if(price&&active(k)){c=Se(...price);mark(k)}
 }
 if((kind==='sergeant'||kind==='gendarme')&&t.faction==='france'&&active(4)){
  c={...c,food:Math.floor(c.food*.75),gold:Math.floor(c.gold*.75)}
  mark(4)
 }
 if(kind==='handgunner'&&(paid!=null||t.age===3)&&t.faction==='spain'&&active(2))mark(2)
 if(kind==='bombard'&&t.faction==='japan'&&active(5))mark(5)
 return c
}
function lcSpeed(t,kind){
 if(kind==='handgunner'&&lcPerk(t,'spain',2))return .75
 if(te[kind].site==='workshop'&&lcPerk(t,'rome',4))return .7
 if(te[kind].site==='stable'&&lcPerk(t,'dune',5))return .75
 return 1
}
function lcVeteran(t,u){
 const list=lcVeterans[t.faction]
 return t.lc&&list&&t.lc.picks.some(k=>list[k]?.includes(u.kind)&&lcOn(t,k))
}
function lcPrefer(t){
 if(!t.lc)return []
 const options=[]
 for(const k of t.lc.picks)if(k>=0&&lcOn(t,k))options.push(...(lcFavorites[t.faction]?.[k]||[]))
 if(options.length)options.push(...options.splice(0,t.planIndex%options.length))
 return options
}
function lcRoles(t,D,emergency,needsTreb,army,engines){
 if(emergency)return
 const picks=lcPrefer(t)
 for(const role of ['bow','horse','line','engine']){
  if(role==='line'&&t.counter==='Cavalry'||role==='engine'&&needsTreb&&!army.some(u=>u.kind==='trebuchet'))continue
  const candidates=picks.filter(kind=>wo(role,kind)&&!(kind==='bombard'&&army.filter(u=>u.kind===kind).length>engines/2))
  if(candidates.length)D[role]=[...new Set([...candidates,...D[role]])]
 }
}

lcPrices.vale={2:{longbow:[35,68]},3:{sunlance:[135,0,30]}}
lcVeterans.vale={5:['yeoman','sunlance']}
lcFavorites.vale=[[],[],['longbow'],['sunlance'],[],['yeoman','sunlance']]
function lcBeacon(t){return lcPerk(t,'vale',1)||lcPerk(t,'rome',0)}
function lcWatch(t){return lcPerk(t,'rome',0)?20:18}
function lcTownIncome(g,n){return xo(n)*(n.owner===0&&lcPerk(g.me,'vale',4)?2:1)}
function lcTownBeds(g,n){return zr(n)+wrBeds(g,{site:n.id})+(n.owner===0&&lcPerk(g.me,'vale',4)?20:0)}
function lcCosts(g,t,kind,count=1){
 const base=Me[kind].wk?wkPrice(g,t,kind):Me[kind].cost
 let each=base
 if(kind==='farm'&&lcPerk(t,'rome',1))each=Se(0,35)
 if(kind==='farm'&&lcPerk(t,'vale',0))each=Se(0,40)
 if(lcPerk(t,'jade',2)&&['wall','tower','keep'].includes(kind))each={...base,stone:Math.floor(base.stone/2)}
 if(lcPerk(t,'jade',0)&&lcProducers.includes(kind)){
  const existing=g.towns[t.id].filter(b=>b.hp>0&&b.kind===kind).length
  const rows=Array.from({length:count},(_,i)=>existing+i===1?{...base,wood:Math.floor(base.wood/2)}:base)
  const total=lr(base,count)
  total.wood=rows.reduce((sum,row)=>sum+row.wood,0)
  return {each:rows[0],rows,total}
 }
 return {each,total:lr(each,count)}
}
function lcAbout(g,t,b){
 if(b.key==='lookout'&&lcBeacon(t))return 'Reveals '+lcWatch(t)+' tiles when complete. Fires one defensive arrow. No garrison.'
 if(b.key==='farm')return 'Renewable food for up to '+lcFarm(t)+' villagers.'
 if(lcPerk(t,'rome',5)&&(b.key==='tower'||b.key==='keep'))return b.about.replace('one arrow','three arrows').replace('four arrows or','six arrows or').replace('Fires four arrows','Fires six arrows')
 return b.about
}

lcPrices.fjord={3:{berserker:[78,35,15]},5:{ram:[0,203],trebuchet:[0,328]}}
lcVeterans.fjord={2:['huscarl']}
lcFavorites.fjord=[[],[],['huscarl'],['berserker'],[],['ram','trebuchet']]
const lcDeposits={japan:[0,'food',20,'gold'],fjord:[0,'wood',20,'gold']}
function lcSpoils(g,killer,victim){
 const t=g.teams[killer]
 if(victim.type==='unit'&&victim.kind!=='villager'&&lcPerk(t,'fjord',1)&&g.hostile(killer,victim.team))g.credit(t,'gold',7)
}

lcPrices.dune={3:{horsebow:[73,30]}}
lcVeterans.dune={2:['windbow'],4:['elephant','towerElephant']}
lcFavorites.dune=[[],[],['windbow'],['horsebow'],['elephant','towerElephant'],['windbow','horsebow']]
lcDeposits.dune=[1,'gold',10,'wood']
function lcTrade(t){return lcPerk(t,'dune',0)?85:65}

lcPrices.jade={1:{ironmonk:[84,0,11]}}
lcVeterans.jade={4:['ironmonk','repeater']}
lcFavorites.jade=[[],['ironmonk'],[],['repeater','archer'],['ironmonk','repeater'],[]]
const lcProducers=['barracks','range','stable','abbey','workshop']
const lcRewards={
 japan:{k:1,sites:['barracks','range'],need:5,kind:'pikeman'},
 jade:{k:3,sites:['range'],need:4,kind:'ironmonk'}
}
function lcExperience(g,a){
 return a.lcAcademy&&lcPerk(g.teams[a.team],'jade',5)?2:1
}

lcPrices.france={0:{sergeant:[89,0,12]},1:{scout:[35]},2:{gendarme:[108,38,35]},3:{onager:[0,219,56]},5:{knight:[120,0,32]}}
lcVeterans.france={5:['sergeant','gendarme']}
lcFavorites.france=[['sergeant'],[],['gendarme'],['onager'],['sergeant','gendarme'],['gendarme','knight','sergeant']]
function lcSight(t,u){return te[u.kind]?.mounted&&lcPerk(t,'france',1)?2:0}

lcPrices.spain={1:{rodelero:[59,23]},3:{conquistador:[81,30,26]}}
lcDeposits.spain=[0,'gold',12,'stone']
lcVeterans.spain={4:['handgunner','conquistador'],5:['paladin','rodelero']}
lcFavorites.spain=[[],['rodelero'],['handgunner'],['conquistador'],['handgunner','conquistador'],['paladin','rodelero']]

lcPrices.rome={3:{ram:[0,203],ballista:[0,192]}}
lcVeterans.rome={2:['legionary']}
lcFavorites.rome=[[],[],['legionary'],['ram','ballista'],[],[]]
function lcFarm(t){return lcPerk(t,'rome',1)?5:4}
function lcReduceFarms(g,t){
 // Keep earlier manual assignments first. The displaced gatherer keeps cargo
 // and uses the normal depleted-target path to find other food.
 for(const farm of g.towns[t.id].filter(b=>b.kind==='farm')){
  const farmers=g.workers[t.id].filter(u=>u.order==='gather'&&u.target===farm.id)
  farmers.sort((a,b)=>Number(b.manual)-Number(a.manual)||a.id-b.id)
  for(const u of farmers.slice(4)){u.target=0;u.route=null;u.returning=u.load>0}
 }
}

const lcDefs=lcCatalog.japan
const lcGame=new WeakMap(),lcCache=new WeakMap()
const lcAge=k=>2+Math.floor(k/2)
const lcKey=(k,t)=>'monument'+(t.faction==='japan'?'':t.faction)+k
for(const [faction,defs] of Object.entries(lcCatalog))defs.forEach(([name,role,about,model],k)=>{
 const age=lcAge(k),key=lcKey(k,{faction})
 if(!Me[model]||Me[key])throw Error('Invalid landmark '+name)
 Me[key]={key,name,group:'Landmarks',size:4,age:age-1,time:GA[age].time,hp:800+age*320,cost:GA[age].cost,about,lcIndex:k,lcModel:model,lcRealm:faction}
})
function lcInit(g,saved,opts){
 for(const t of g.teams){
  if(!saved && !opts.lcClassic &&lcCatalog[t.faction]){
   t.lc={picks:[-1,-1,-1],food:0,muster:0,roll:t.id ? rvRoll(t.faction) : null}
  }
  if(t.lc)lcGame.set(t,g)
 }
}
function lcSite(g,t,age){
 const k=t.lc?.picks[age-2]
 if(!(k>=0))return null
 const key=lcKey(k,t)
 let cache=lcCache.get(t)
 if(!cache)lcCache.set(t,cache=[])
 const b=cache[k]
 if(b&&b.hp>0&&g.get(b.id)===b)return b
 return cache[k]=g.towns?.[t.id]?.find(x=>x.hp>0&&x.kind===key)||null
}
function lcOn(t,k){
 if(!t?.lc||t.lc.picks[k>>1]!==k)return false
 const g=lcGame.get(t)
 return !!(g&&lcSite(g,t,lcAge(k))?.done)
}
function lcPrice(t,age){
 return age>t.age?GA[age].cost:lr(GA[age].cost,.3)
}
function lcIssue(g,t,age){
 if(!t.lc||t.out||age<2||age>4||age>t.age+1)return 'Unavailable'
 if(lcSite(g,t,age))return 'Landmark already placed'
 if(!g.has(t,'hall'))return 'Requires a Town Hall'
 if(age===4&&t.age===3&&!g.has(t,'keep'))return 'Build a Citadel first'
 const cost=lcPrice(t,age)
 return Ac(t,cost)?'':g.shortfall(t,cost)
}
function lcPlace(g,t,k,selected=[]){
 if(!Number.isInteger(k)||!lcDefs[k])return 'Invalid choice'
 const age=lcAge(k), issue=lcIssue(g,t,age)
 if(issue)return issue
 const prior=t.lc.picks[age-2]
 if(t.id&&k!==2*(age-2)+((t.lc.roll>>(age-2))&1))return 'Opponent choice locked'
 if(prior!==-1&&prior!==k)return 'Choice already locked'
 const kind=lcKey(k,t),site=(t.id?(py(g,t,kind)||lcFindSpace(g,t,kind)):(stDistrictSpot(g,t,kind)||stCivicOverflow(g,t,kind)))
 if(!site)return 'Clear a visible 4 × 4 site near the Hall'
 const workers=selected.filter(u=>u?.team===t.id&&u.kind==='villager'&&u.hp>0&&!u.post)
 if(!workers.length){
  const crew=g.workers[t.id].filter(u=>u.hp>0&&!u.manual&&!u.post&&['idle','gather'].includes(u.order)&&!Mo(g,u))
  if(!crew.length&&t.id)crew.push(...g.workers[t.id].filter(u=>u.hp>0&&!u.manual&&!u.post&&Mo(g,u)).slice(0,1))
  crew.sort((a,b)=>$(a,site)-$(b,site)||a.id-b.id)
  workers.push(...crew.slice(0,2))
 }
 if(!workers.length)return 'Select a villager or free a non-farm worker'
 g.lcPermit=kind
 let error
 try{error=g.build(t,kind,[site],workers,!selected.length)}finally{delete g.lcPermit}
 if(error)return error
 t.lc.picks[age-2]=k
 t.bank=Se()
 delete t.lc.wait
 if(!t.id)g.log(Me[kind].name+' started.','Hammer',site.x,site.z)
 return ''
}
function lcStudy(g,t,age,auto){
 const issue=lcIssue(g,t,age)
 if(issue)return issue
 if(!t.id){
  if(!auto||!t.lc.wait)g.lcPrompt=age
  return 'Choose a landmark'
 }
 const idx=age-2
 return lcPlace(g,t,2*idx+((t.lc.roll>>idx)&1))
}
function lcFinish(g,t,b){
 const k=Me[b.kind].lcIndex
 if(k==null||!t.lc||lcAge(k)!==t.age+1)return
 // Invoke the real age completion path. Leave unrelated research and its queue untouched.
 const study=t.study,queue=t.backlog
 try{
  t.study={key:String(t.age+1)}
  t.backlog=[]
  g.completeStudy(t)
 }finally{t.study=study;t.backlog=queue}
 delete t.lc.wait
 g.refresh()
}
function lcLost(g,b){
 const k=Me[b.kind].lcIndex
 if(k==null)return
 const t=g.teams[b.team]
 if(!t.lc||t.out)return
 if(k===1&&b.done&&t.faction==='rome')lcReduceFarms(g,t)
 for(const prod of g.towns[t.id]){
  for(let j=prod.queue.length-1;j>=0;j--){
   const job=prod.queue[j]
   if(job.lcPaid!==k&&!(job.lcMask&(1<<k)))continue
   Ws(t,job.cost,1)
   prod.queue.splice(j,1)
   t.reserved=Math.max(0,t.reserved-te[job.kind].pop)
  }
 }
 if(!t.id)g.log(Me[b.kind].name+' lost. Rebuild with Alt+L.','Hammer',b.x,b.z)
}
function lcDelivery(g,t,u){
 const rule=lcDeposits[t.faction]
 if(!rule||u.cargo!==rule[1]||!lcOn(t,rule[0]))return
 // Keep the original Japan save's remainder key. Only worker deliveries enter this counter.
 const total=t.lc.food+u.load,bonus=Math.floor(total/rule[2])
 t.lc.food=total%rule[2]
 if(bonus)g.credit(t,rule[3],bonus)
}
function lcRecruit(g,t,b,u,paid=true){
 if(lcPerk(t,'jade',5)&&['Shock','Infantry','Cavalry','Ranged'].includes(te[u.kind].role))u.lcAcademy=true
 if(lcVeteran(t,u)){
  u.xp=vNext(u.kind,0);u.vrk=1;u.hp=u.max=g.stats(u).hp
 }
 const reward=lcRewards[t.faction]
 if(paid&&reward&&reward.sites.includes(b.kind)&&lcOn(t,reward.k))t.lc.muster++
}
function lcTick(g,t){
 if(!t.lc||t.out)return
 const reward=lcRewards[t.faction]
 if(reward&&t.lc.muster>=reward.need&&lcOn(t,reward.k)&&t.cap>=t.pop+t.reserved+te[reward.kind].pop){
  const b=lcSite(g,t,lcAge(reward.k)), home=g.nav.open({x:t.home.x,z:t.home.z+3.55*t.home.sign},t.id)
  const p=home&&g.nav.open({x:b.x,z:b.z+2.6*t.home.sign},t.id,5,x=>g.nav.region(x,t.id)===g.nav.region(home,t.id))
  const u=p&&g.spawn(t,reward.kind,p.x,p.z)
  if(u){
   lcRecruit(g,t,b,u,false)
   t.lc.muster-=reward.need;t.totals.trained++;g.refresh();g.event('train',b,troopLabel(t.faction,u.kind)+' joined',t.id)
  }
 }
 if(!t.id||!t.orders.research||t.danger>=5||Math.floor(g.time)%4)return
 for(let age=2;age<=Math.min(4,t.age+1);age++){
  const k=t.lc.picks[age-2]
  if(k<0)continue
  const b=lcSite(g,t,age)
  if(!b){
   if(!lcIssue(g,t,age)&&il(t,lcPrice(t,age),age<=t.age?1:0))lcPlace(g,t,k)
  }else if(!b.done&&!g.workers[t.id].some(u=>u.target===b.id&&u.order==='build')){
   const u=g.workers[t.id].find(u=>!u.manual&&!u.post&&['idle','gather'].includes(u.order)&&!Mo(g,u))
   if(u)g.command(u,'build',b,false)
  }
 }
}
function lcCheckSave(state){
 for(const t of state.teams){
  const l=t.lc, sites=state.entities.filter(b=>b.team===t.id&&Me[b.kind]?.lcIndex!=null)
  const valid=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max
  if(!l&&!sites.length){
   if(state.entities.some(b=>b.team===t.id&&(b.lcCost||b.lcAcademy||b.queue?.some(j=>j.lcMask||j.lcPaid!=null||j.lcSpeed))))throw Error('Missing landmark choices')
   continue
  }
  if(sites.some(b=>b.type!=='building'||typeof b.done!=='boolean'||b.done!==(b.progress===1)))throw Error('Invalid landmark progress')
  if(!l||typeof l!=="object"||Array.isArray(l)||!Object.hasOwn(lcCatalog,t.faction)||(l.wait!=null&&typeof l.wait!=='boolean')||!valid(l.food,(lcDeposits[t.faction]?.[2]||1)-1)||!valid(l.muster,lcRewards[t.faction]?65535:0)||!Array.isArray(l.picks)||l.picks.length!==3||
    (t.id?!valid(l.roll,7):l.roll!==null)||[t.study,...t.backlog].some(j=>j&&GA[j.key]))throw Error('Invalid landmark data')
  const active=sites.reduce((mask,b)=>b.done?mask|(1<<Me[b.kind].lcIndex):mask,0)
  for(const b of state.entities)if(b.team===t.id)lcCheckEntity(t,b,active)
  for(let j=0;j<3;j++){
   const k=l.picks[j],a=j+2, bs=sites.filter(b=>lcAge(Me[b.kind].lcIndex)===a)
   if((k!==-1&&(!valid(k,5)||lcAge(k)!==a||a>t.age+1||t.id&&k!==2*j+((l.roll>>j)&1)))||
     (k===-1&&a<=t.age)||bs.length>1||bs.some(b=>b.kind!==lcKey(k,t)||b.done&&a>t.age||!Number.isFinite(b.progress)||b.progress<0||b.progress>1))
     throw Error('Inconsistent landmark')
   if(bs.length&&!bs[0].done&&ai.some(key=>bs[0].lcCost?.[key]!==lcPrice(t,a)[key])) throw Error('Invalid landmark payment')
  }
 }
}

// The stock planner searches around a fixed front entrance. In fortified towns
// that rectangle can fill completely. Search all sides without removing objects,
// checking visibility, access to the Hall and that no connected units get cut off.
function lcFindSpace(g,t,kind){
 const nav=g.nav,n=Me[kind].size,half=n/2,h=t.home
 const door=nav.open({x:h.x,z:h.z+3.55*h.sign},t.id,5)
 if(!door)return null
 const region=nav.region(door,t.id)
 if(!region)return null
 const connected=g.folk[t.id].filter(u=>!u.post&&!u.climb&&u.hp>0&&nav.region(u,t.id)===region)
 for(let radius=6;radius<=20;radius++){
  for(let i=-radius;i<=radius;i++)for(let side=0;side<4;side++){
   const dx=[i,radius,-i,-radius][side],dz=[radius,-i,-radius,i][side]
   const x=tn(h.x+h.sign*dx,n),z=tn(h.z+h.sign*dz,n)
   if((x-h.x)**2+(z-h.z)**2>400||g.placeIssue(t,kind,x,z,0,true))continue
    if(Math.abs(door.x-x)<half&&Math.abs(door.z-z)<half)continue
   if(!t.id&&!stCitySafe(g,t,[{x,z}],kind))continue
   const site={x,z,rot:h.sign===1?0:2,team:t.id,kind,size:n}
   if(!nav.accessible(site,t.id,region))continue
   nav.mark(site)
   try{
    const r=nav.region(door,t.id)
    if(r&&nav.accessible(site,t.id,r)&&connected.every(u=>Math.abs(u.x-x)<half&&Math.abs(u.z-z)<half||nav.region(u,t.id)===r))return {x,z,rot:site.rot}
   }finally{nav.mark(site,true)}
  }
 }
 return null
}

// Check prices against the branch at purchase. A perk may have been activated
// after an ordinary order, so recomputing at today's rate is insufficient.
function lcCheckEntity(t,b,active){
 const paid=(c,d)=>ai.every(key=>c?.[key]===d[key])
 if(b.lcAcademy!=null&&(b.type!=='unit'||b.lcAcademy!==true||t.faction!=='jade'||t.lc.picks[2]!==5||t.age<4||!['Infantry','Shock','Cavalry','Ranged'].includes(te[b.kind].role)))throw Error('Invalid academy')
 if(b.type!=='building')return
 const d=Me[b.kind]
 if(b.lcCost&&d.lcIndex==null){
  let expected
  if(b.kind==='farm'&&(t.faction==='vale'&&t.lc.picks[0]===0||t.faction==='rome'&&t.lc.picks[0]===1))expected=Se(0,t.faction==='vale'?40:35)
  if(t.faction==='jade'&&t.lc.picks[0]===0&&lcProducers.includes(b.kind))expected={...d.cost,wood:Math.floor(d.cost.wood/2)}
  if(t.faction==='jade'&&t.lc.picks[1]===2&&['wall','tower','keep'].includes(b.kind))expected={...d.cost,stone:Math.floor(d.cost.stone/2)}
  const oldJadeKeep=b.kind==='keep'&&t.faction==='jade'&&t.lc.picks[1]===2&&paid(b.lcCost,Se(0,145,90,110));
  if(!oldJadeKeep&&(!expected||!paid(b.lcCost,expected))&&!ai.every(k=>Number.isFinite(b.lcCost[k])&&b.lcCost[k]>=0))throw Error('Invalid building price')
 }
 if(b.outpost!=null)return;for(const j of b.queue){
  const mask=j.lcPaid!=null?1<<j.lcPaid:j.lcMask??0
  if(j.lcPaid!=null&&(t.faction!=='japan'||![2,3,5].includes(j.lcPaid)||j.lcMask!=null))throw Error('Invalid old order')
  if(!Number.isInteger(mask)||mask<0||mask>63||(mask&active)!==mask)throw Error('Invalid purchase branch')
  const kind=j.kind,def=te[kind]
  if(!hs(def,t.faction)&&!(kind==='bombard'&&t.faction==='japan'&&mask===32)&&!(kind==='onager'&&t.faction==='france'&&mask===8))throw Error('Unavailable recruit')
  if(def.age>t.age&&!(kind==='handgunner'&&t.age===3&&(t.faction==='japan'&&mask===8||t.faction==='spain'&&mask===4)))throw Error('Early recruit')
  const tags={},base=Bs.prototype.unitCost({faction:t.faction},kind)
  const cost=lcUnitPrice(t,kind,base,tags,mask)
  if((tags.lcMask||0)!==mask||!paid(j.cost,cost)&&!ai.every(k=>Number.isFinite(j.cost?.[k])&&j.cost[k]>=0&&j.cost[k]<=5000))throw Error('Invalid paid order')
  if(j.lcSpeed!=null&&![1,.75,.7].includes(j.lcSpeed)||!Number.isFinite(j.duration)||j.duration<=0||!Number.isFinite(j.left)||j.left>j.duration+.001)throw Error('Invalid training progress')
 }
}

  // Site coordinates are printed on the public map. Reports are private to a side.
const rdOffers=[{title:'Alpine Pikemen',kind:'pikeman',n:6,food:180,gold:360},{title:'Border Riders',kind:'scout',n:4,food:120,gold:180}]
const rdNames=['Westreach Mine','Free Company','Millcross']
function rdFresh(k,cross=false){
 const [x,z,type]=cross?crossSites[k]:[[32,96,0],[160,96,1],[96,96,2]][k]
 return {k,x,z,...(cross?{siteType:type}:{}),owner:-1,claim:-1,seconds:0,paused:false,contested:false,guard:type===2?160:120,
 ore:type===0?3600:0,paid:0,stock:[0,0],jobs:[null,null],service:'',active:0,nextCart:0,cart:null}
}
// The public camp location is the former lodge footprint, clear of the crossing.
// Negative team keys never participate in the player list, diplomacy or victory.
const watchSide=-2, vacantSide=-3
function opSide(g,id){
 const t=Dy({id,alliance:id,faction:'vale',home:{x:roadW/2,z:g.height/2,sign:1}},'normal')
 t.posts='off';g.teams[id]=t;Ui[id]=id===watchSide?'#ab7843':'#a08c69'
}
Object.defineProperty(te,'guildCart',{value:{...te.villager,key:'guildCart',name:'Guild cart',site:'guildRoad',role:'Worker',pop:0,hp:60,speed:2.15,range:0,damage:0,armor:0,missile:0,vision:4}})
function opNew(g,s){
 const team=g.teams[s.owner<0?vacantSide:s.owner]
 const b=g.structure(team,'tower',s.x,s.z,0,true)
 b.outpost=s.k;b.postMode='off';b.minePost=rdKind(s)===0
 s.fort=b.id;s.reopen=0
 return b
}
function opInitialize(g,state){
 opSide(g,watchSide);opSide(g,vacantSide)
 for(const s of g.camps){
  if(s.outpost===1)continue
  s.outpost=1;s.x-=3.5;s.z-=6.5;s.wagon=0
  opNew(g,s)
  let remaining=s.guard
  const hp=rdKind(s)===2?80:60
  for(let j=0;j<2&&remaining>0;j++){
   const u=g.spawn(g.teams[watchSide],'spearman',s.x+(j?2.2:-2.2),s.z+1.85)
   if(!u)throw Error('No sentry position')
   u.variant=(u.variant+4)%4;u.sentry=s.k;u.hp=Math.min(remaining,hp);u.max=hp;remaining-=u.hp
   g.command(u,'guard',{x:u.x,z:u.z},true)
  }
  if(rdKind(s)===2){
   if(s.owner>=0){s.service='trade';s.automatic=true}
   if(s.cart){
    const old=s.cart,cart=opLaunch(g,s,g.teams[old.team],old)
    if(cart)cart.hp=old.hp
    s.cart=null
   }
  }
 }
 g.refresh()
 for(const u of g.units)if(u.rd&&u.kind==='villager'&&!u.post&&u.order!=='post'){
  const b=g.get(g.camps[u.rd.k].fort),rd=u.rd
  if(b&&g.command(u,'post',b,true))u.rd=rd
  else rdRelease(g,u)
 }
}
function opClear(g,s,b){
 for(let j=0;j<2;j++)rdCancel(g,s,j)
 if(b){
  while(b.queue.length)g.cancelTrain(b,0)
  const posted=opMiners(g,b)
  g.unpost(b);b.rally=null
  for(const u of posted)g.command(u,'move',g.teams[u.team].home,true)
  for(const u of g.units)if(u.hp>0&&u.rd?.k===s.k&&u.kind==='villager')rdRelease(g,u,true)
 }
 if(s.owner>=0)g.teams[s.owner].roadAI.seen[s.k]=null
 Object.assign(s,{owner:-1,claim:-1,paused:false,contested:false,seconds:0,service:'',automatic:false})
}
function opFall(g,b){
 const s=g.camps[b.outpost]
 opClear(g,s,b);s.fort=0;s.reopen=g.time+15
}
function opOwn(g,s,b,id){
 const old=s.owner
 if(old>=0)opClear(g,s,b)
 b.team=id;b.postMode='off';b.blockPost=0;b.wait=0;b.max=g.stats(b).hp;b.hp=b.max
 s.owner=id;s.claim=-1;s.seconds=0;s.contested=false;s.paused=false;s.active=g.time+10
 if(rdKind(s)===2){s.service='trade';s.automatic=true}
 g.version++;g.refresh();g.sight()
 if(!id||!old)g.log(rdName(s)+(!id?[' · Right-click with villagers to mine.',' · Select the camp to hire troops.',' · Automatic trade needs a Market.'][rdKind(s)]:' lost.'),'Flag',s.x,s.z)
}
function opCapture(g,s){
 let b=g.get(s.fort)
 if(!b){
  if(s.reopen>g.time)return
  b=opNew(g,s);g.refresh()
 }
 const teams=new Set()
 let hp=0
 for(const u of g.units){
  if(u.hp<=0)continue
  if(u.sentry===s.k){hp+=u.hp;continue}
  if(u.team>=0&&ms(u)&&$(u,s)<=36)teams.add(u.team)
 }
 s.guard=hp
 for(const id of b.seats){const u=g.get(id);if(u&&u.kind!=='villager')teams.add(u.team)}
 const ids=[...teams].sort((a,b)=>a-b)
 s.paused=ids.some(id=>g.hostile(id,ids[0]))
 s.contested=s.paused||s.owner>=0&&ids.some(id=>g.hostile(id,s.owner))
 if(hp>0||b.invaders?.length||!ids.length||ids.some(id=>g.friendly(id,s.owner))){
  s.claim=-1;s.seconds=0;return
 }
 if(s.paused)return
 const id=teams.has(s.claim)?s.claim:ids[0]
 if(!g.friendly(id,s.claim))s.seconds=0
 s.claim=id
 if(++s.seconds>=10)opOwn(g,s,b,id)
}
function opMiners(g,b){return b?b.seats.map(id=>g.get(id)).filter(u=>u?.kind==='villager'):[]}
function opStaff(g,t,s,auto,ids=[]){
 const b=g.get(s.fort)
 if(!b||!b.minePost||s.owner!==t.id||s.contested||!s.ore)return !s.ore?'Mine depleted':'Secure the mine first'
 const assigned=g.workers[t.id].filter(u=>u.post===b.id||u.order==='post'&&u.target===b.id)
 let n=0,slots=4-assigned.length
 if(!slots)return 'All four miner posts filled'
 if(auto)slots=Math.min(slots,Math.max(0,g.workers[t.id].length-14-assigned.length))
 const pool=g.workers[t.id].filter(u=>!u.post&&u.hp>0&&!assigned.includes(u)&&(auto?!u.rd&&!u.load&&!u.manual&&!Mo(g,u)&&!(u.safeUntil>g.time)&&['idle','gather'].includes(u.order):ids.includes(u.id))).sort((a,c)=>$(a,b)-$(c,b))
 for(const u of pool)if(n<slots&&g.command(u,'post',b,true)){
  u.rd={k:s.k,auto,ends:g.time+50+Math.sqrt($(u,s))*2.25};n++
 }
 return n?n+' ordered into '+rdName(s):slots<=0?'Protecting home workforce':'Select an available villager with a clear route'
}
function opMine(g,s){
 const b=g.get(s.fort)
 if(!b||s.owner<0)return
 if(!s.contested&&g.ticks%50===0)for(const u of opMiners(g,b)){
  const amount=Math.min(s.ore,6)
  if(!amount)break
  s.ore-=amount;s.paid+=amount;g.credit(g.teams[s.owner],'gold',amount)
 }
 if(!s.ore)for(const u of opMiners(g,b)){g.unpost(b,u);g.command(u,'move',g.teams[u.team].home,true)}
}
function opGuild(g,s){
 if(s.owner<0||s.contested||s.wagon||g.time<s.active||g.time<s.nextCart)return
 const t=g.teams[s.owner]
 if(t.out||!opMarket(g,t,s))return
 if(opLaunch(g,s,t))s.nextCart=g.time+60
}
function opMarket(g,t,from){
 const choices=g.buildings.filter(b=>b.team===t.id&&b.kind==='market'&&b.done&&b.hp>0).sort((a,b)=>$(a,from)-$(b,from)||a.id-b.id)
 if(!choices.length)return null
 const start=g.nav.open(from,t.id)
 return start&&choices.find(b=>g.nav.route(start,b,.8,t.id,false,null,.28)?.length||Vt(start,b)<.85)
}
function opLaunch(g,s,t,old){
 const at=old||g.nav.open({x:s.x,z:s.z+2.25},t.id,4)
 if(!at)return
 const u=g.spawn(t,'guildCart',at.x,at.z)
 if(!u)return
 s.wagon=u.id;u.guild=s.k;u.manual=true;u.market=0;u.retry=0
 return u
}
function opEnd(g,u){
 const s=g.camps[u.guild]
 if(s.wagon===u.id)s.wagon=0
}
function opDrive(g,u){
 u.px=u.x;u.pz=u.z;u.action='idle'
 const t=g.teams[u.team],s=g.camps[u.guild]
 let h=g.get(u.market)
 if(!h?.done||h.hp<=0||h.team!==t.id||h.kind!=='market'||u.stuck>=3){
  if(g.time<u.retry)return
  h=opMarket(g,t,u);u.retry=g.time+3;u.route=null;u.stuck=0;u.market=h?.id||0
  if(!h)return
 }
 if(g.move(u,h,.8)){
  opEnd(g,u);u.hp=0;g.objects.delete(u.id);g.dirty=true
  g.credit(t,'gold',90)
  if(!t.id)g.log(rdName(s)+' · Market received 90 gold','Coins',h.x,h.z)
 }
}
function opGuildStatus(g,s){
 const u=g.get(s.wagon)
 if(u&&u.team===s.owner)return g.get(u.market)?.done?'Cart en route · 90 gold':'Cart waiting for a route'
 if(!g.has(g.teams[s.owner],'market'))return 'Build a Market to trade'
 if(g.time<s.active)return 'Opening in '+Math.ceil(s.active-g.time)+'s'
 if(u)return 'Previous caravan on the road'
 if(s.nextCart>g.time)return 'Next cart in '+Math.ceil(s.nextCart-g.time)+'s'
 return 'Needs a clear road to Market'
}
function opOffer(kind){return rdOffers.find(o=>o.kind===kind)}
function opCost(kind){const o=opOffer(kind);return Se(o.food/o.n,0,o.gold/o.n)}
function opIssue(g,b,kind){
 const t=g.teams[b.team],s=g.camps[b.outpost]
 if(rdKind(s)!==1||!opOffer(kind)||b.team<0||s.owner!==b.team)return 'Capture a mercenary camp'
 if(s.contested)return 'Clear enemies from the camp'
 if(t.age<2)return 'Reach Feudal Age'
 if(b.queue.length>=8)return 'Training queue full'
 if(t.pop+t.reserved+te[kind].pop>t.cap)return t.cap===t.limit?'Population limit reached':'Build a cottage'
 const price=opCost(kind)
 return Ac(t,price)?'':g.shortfall(t,price)
}
function opHire(g,b,kind,auto){
 const issue=opIssue(g,b,kind);if(issue)return issue
 const t=g.teams[b.team],cost=opCost(kind),duration=kind==='scout'?10:8
 if(auto&&(b.wait>g.time||b.queue.length||t.res.food-cost.food<(t.bank?.food||0)+120||t.res.gold-cost.gold<(t.bank?.gold||0)))return 'Protect reserves'
 Ws(t,cost);t.reserved+=te[kind].pop
 const q={kind,cost,duration,left:duration,auto,contract:true}
 const at=auto?-1:b.queue.findIndex(j=>j.auto)
 if(at>=0)b.queue.splice(at,0,q);else b.queue.push(q)
 return ''
}
ht.guildCart=.32
function opValidate(state){
 const all=state.entities,by=new Map(all.map(e=>[e.id,e])),camps=state.camps||[]
 function require(v){if(!v)throw Error('Inconsistent outpost')}
 for(const s of camps){
  if(s.outpost==null){require(!s.fort&&!s.wagon);continue}
  require(s.outpost===1&&s.cart===null&&Number.isInteger(s.fort)&&Number.isInteger(s.wagon))
  const b=by.get(s.fort),u=by.get(s.wagon)
  if(s.fort)require(b?.outpost===s.k&&b.kind==='tower'&&b.team===(s.owner<0?vacantSide:s.owner)&&b.x===s.x&&b.z===s.z&&b.done&&b.minePost===(rdKind(s)===0)&&!b.upgrade&&!b.install&&(s.owner>=0||!b.seats.length&&!b.queue.length))
  else require(s.owner===-1&&Number.isFinite(s.reopen)&&s.reopen<=state.ticks*Wt+16)
  if(s.wagon)require(rdKind(s)===2&&u?.kind==='guildCart'&&u.guild===s.k)
  if(rdKind(s)===2&&s.owner>=0)require(s.service==='trade')
  if(b?.minePost)require(b.seats.filter(id=>by.get(id)?.kind==='villager').length<=4)
  require(all.filter(o=>o.sentry===s.k).length<=2)
 }
 for(const o of all){
  if(o.team===watchSide||o.sentry!=null)require(o.team===watchSide&&o.type==='unit'&&o.kind==='spearman'&&camps[o.sentry]?.outpost===1&&camps[o.sentry].owner===-1&&!o.post)
  if(o.team===vacantSide||o.outpost!=null)require(o.type==='building'&&camps[o.outpost]?.fort===o.id)
  if(o.kind==='guildCart'||o.guild!=null)require(o.kind==='guildCart'&&o.type==='unit'&&camps[o.guild]?.wagon===o.id&&o.max===60&&o.hp<=60&&o.team>=0&&!o.post&&Number.isFinite(o.retry)&&Number.isInteger(o.market))
  if(o.type==='building'&&o.outpost!=null){
   require(o.queue.length<=8)
   for(const j of o.queue)require(rdKind(camps[o.outpost])===1&&!!opOffer(j.kind)&&j.contract===true&&j.duration===(j.kind==='scout'?10:8)&&Number.isFinite(j.left)&&j.left>=0&&j.left<=j.duration&&ai.every(k=>j.cost[k]===opCost(j.kind)[k]))
  }else require(!o.minePost&&!o.queue?.some?.(j=>j.contract))
 }
}
// Distinct trade goods around a common working tower. One cached mesh per role.
function mxDeck(b){if(sbCarrier(b))return b.kind==="siegeTower"?1.69:0.76;return b?.outpost!=null?2.09:Me[b?.kind]?.deck}
 function mxModel(g,b){
  const k=rdKind(g.camps[b.outpost])
  return ['oreHouse','freeCompany','silkHall'][k]
 }
function rdInit(g,state){
 if(!g.options.road||!g.options.fronts)return
 g.camps=state?.camps||Array.from({length:g.options.crossings?crossSites.length:3},(_,k)=>rdFresh(k,g.options.crossings))
 opInitialize(g,state)
 for(let t of g.teams)t.roadAI??={mode:'auto',mark:-1,skip:[],seen:[],retry:[],next:0,job:-1,note:'',until:0}
}
function rdVision(g,t,s){
 if(!t.alliance)return !!g.visible[Le(s.x,s.z)]
 return g.teams.some(ally=>ally.alliance===t.alliance&&!ally.out&&(g.folk[ally.id].some(u=>u.hp>0&&$(u,s)<=Math.max(te[u.kind].vision||7.8,g.stats(u).range+1.5)**2)||
 g.towns[ally.id].some(b=>b.hp>0&&$(b,s)<=(b.done?Me[b.kind].vision||(b.kind==='hall'?19:Me[b.kind].range?13:8):4)**2)))
}
function rdReport(g,t,s){
 if(!rdVision(g,t,s))return
 const around=g.units.filter(u=>u.hp>0&&!u.post&&g.hostile(t.id,u.team)&&$(u,s)<=15**2&&rdVision(g,t,u))
 t.roadAI.seen[s.k]={time:g.time,owner:s.owner,ore:s.ore,guard:s.guard,contested:s.contested,stock:s.stock.slice(),service:s.service,
 danger:around.length,mounted:around.some(u=>te[u.kind].mounted),spears:around.some(u=>te[u.kind].counter===te.scout.role)}
}
function rdDuty(g,t,k){return g.folk[t.id].filter(u=>u.hp>0&&u.rd?.k===k)}
function rdRelease(g,u,home=false){
 const auto=u.rd?.auto;if(u.post)Jo(g,u)
 void(u.rd=undefined)
 if(u.hp<=0)return
 g.idle(u);u.manual=!auto
 if(home){const h=g.teams[u.team].home;g.command(u,'move',{x:h.x+5,z:h.z},!auto)}
}
function rdOrder(g,u,s,auto){
 const worker=u.kind==='villager'
 if(!g.command(u,worker?'move':'guard',{x:s.x+((u.id%3)-1)*.7,z:s.z+((u.id%5)-2)*.8},!auto))return false
 u.rd={k:s.k,auto,ends:g.time+45+Math.sqrt($(s,u))*(worker?1.85:2.25)}
 u.manual=true // reserve against stock planners. Explicit commands clear the duty.
 return true
}
function rdStaff(g,t,s,auto,chosen){return opStaff(g,t,s,auto,chosen)}
function rdCancel(g,s,j){
 const q=s.jobs[j];if(!q)return
 s.jobs[j]=null
 const t=g.teams[q.team],o=rdOffers[j]
 t.res.gold+=o.gold;t.res.food+=o.food
 g.refresh()
}
function rdIssue(g,t,s,j){const b=g.get(s.fort);return b&&t.id===s.owner?opIssue(g,b,rdOffers[j].kind):'Capture this post'}
function rdBuy(g,t,s,j,auto=false){return rdIssue(g,t,s,j)||g.train(g.get(s.fort),rdOffers[j].kind,auto)}
function rdMuster(g,s,j){
 const q=s.jobs[j];if(!q)return
 const t=g.teams[q.team],o=rdOffers[j]
 if(!g.friendly(s.owner,q.team)||t.out)return rdCancel(g,s,j)
 if(s.contested||q.left>0&&--q.left>0)return
 const seats=[]
 for(let r=1;r<=5&&seats.length<o.n;r++)for(let m=0;m<8&&seats.length<o.n;m++){
  const p={x:s.x+Math.round(Math.cos(m*Math.PI/4)*r)+.5,z:s.z+Math.round(Math.sin(m*Math.PI/4)*r)+.5}
  if(g.nav.walkable(Le(p.x,p.z),t.id)&&!g.units.some(u=>u.hp>0&&$(p,u)<1)&&!seats.some(u=>$(p,u)<1))seats.push(p)
 }
 if(seats.length<o.n||t.pop+t.reserved>t.cap){if(++q.blocked>=20)rdCancel(g,s,j);return}
 s.jobs[j]=null;s.stock[j]=g.time+90
 for(const p of seats){
  const u=g.spawn(t,o.kind,p.x,p.z)
  u.companyHire=q.id;u.manual=!q.auto;u.freeSince=g.time
 }
 if(!t.id)g.log(o.title+' ready at '+rdName(s)+'.','Flag',s.x,s.z)
 g.refresh()
}
function rdCapture(g,s){opCapture(g,s)}
function rdMine(g,s){opMine(g,s)}
function rdStep(g){
 for(const s of g.camps){
  if(s.owner>=0&&g.teams[s.owner].out){
   for(let j=0;j<2;j++)rdCancel(g,s,j)
   Object.assign(s,{owner:-1,claim:-1,seconds:0,service:'',automatic:false})
  }
  if(s.cart&&g.teams[s.cart.team].out)s.cart=null
  rdCapture(g,s)
  if(rdKind(s)===0)rdMine(g,s)
  if(rdKind(s)===1)for(let j=0;j<2;j++)rdMuster(g,s,j)
  if(rdKind(s)===2)rdService(g,s)
  for(const t of g.teams)if(!t.out)rdReport(g,t,s)
 }
 for(const t of g.teams)if(!t.out)rdThink(g,t)
}
function rdPermissions(g,t,k){
 const a=t.roadAI,allowed=a.mode!=='manual'&&!a.skip.includes(k)&&(a.mode==='auto'||a.mark===k||g.camps[k].owner===t.id)
 const marked=a.mark===k,campaign=t.orders.army&&t.policy.army==='campaign'&&(!t.id||g.options.mode!=='peace')
 return {army:allowed&&campaign,econ:allowed&&t.orders.economy&&(marked||campaign||a.mode==='support'),hire:allowed&&t.orders.army&&t.policy.army!=='muster'&&(campaign||marked||g.camps[k].owner===t.id&&$(g.camps[k],t.home)<28**2)}
}
function rdThink(g,t){
 const a=t.roadAI
 const raid=g.units.some(u=>u.hp>0&&g.hostile(t.id,u.team)&&!u.post&&u.kind!=='villager'&&$(t.home,u)<19**2&&rdVision(g,t,u))
 const danger=raid||g.time-(g.get(t.hall)?.hit??-100)<5
 for(const u of g.folk[t.id]){
  if(!u.rd?.auto||u.post)continue
  const s=g.camps[u.rd.k],p=rdPermissions(g,t,s.k),worker=u.kind==='villager'
  if(danger||!(worker?p.econ:p.army)||g.time>u.rd.ends&&$(u,s)>36||u.stuck>=4){
   if(u.stuck>=4){a.retry[s.k]=g.time+90;a.note='Blocked approach'}
   if(g.time>u.rd.ends&&$(u,s)>36)a.retry[s.k]=g.time+90
   const enabled=worker?t.orders.economy:t.orders.army
   rdRelease(g,u,enabled&&(danger||worker))
  }
 }
 if(danger){a.note='Defending home';a.job=-1;return}
 if(a.next>g.time)return
 a.next=g.time+5
 const camps=g.camps,free=g.armies[t.id].filter(u=>ms(u)&&!rvOn(u)&&!svMarch(u)&&!u.manual&&!u.mission&&(!u.forward||t.fob&&$(u,t.fob)<22**2)&&!u.homeGuard&&!u.focus&&!(u.raidUntil>g.time)&&!(u.aidUntil>g.time)&&(!u.squad||u.squad.startsWith('field'))&&u.hp>=u.max*.7)
 const localGold=g.byRes.gold.reduce((sum,n)=>sum+($(n,t.home)<19**2&&rdVision(g,t,n)?n.amount:0),0)
 const short=t.res.gold-(t.bank?.gold||0)<180&&t.age>=2&&g.workers[t.id].length>=18
 const local=localGold>(short?2100:950)
 const need=t.res.gold-(t.bank?.gold||0)<650
 const mineralDemand=(!local&&need||short&&t.income.gold<95||t.age>=3&&localGold<1450&&t.res.gold<900)&&g.workers[t.id].length>=16
 let score=0,target,busy=false
 a.note=a.mode==='manual'?'Under your command':'Holding field army'
 for(const s of camps){
  const k=s.k,kind=rdKind(s),p=rdPermissions(g,t,k),r=a.seen[k],live=rdVision(g,t,s),ours=s.owner===t.id
  const assigned=rdDuty(g,t,k).filter(u=>u.rd.auto&&u.kind!=='villager')
  if(ours&&live&&!s.contested){
   if(kind===0&&p.econ&&!(a.retry[k]>g.time)&&s.ore&&(a.mark===k||mineralDemand||s.paid>0||g.workers[t.id].length>=22)&&!r?.danger&&g.time>=10)a.note=rdStaff(g,t,s,true)
   if(kind===1&&p.hire&&t.age>=2){
    const j=r?.mounted||r?.spears?0:1,o=rdOffers[j]
    const localReady=g.towns[t.id].some(b=>b.done&&b.kind===te[o.kind].site&&!b.queue.length&&$(b,s)<20**2)
    if((!localReady||a.mark===k)&&(j===0||!r?.spears)&&(a.mark===k||r?.danger||t.res.gold>600)&&
     (p.army||r?.danger)&&!s.jobs.some(Boolean)){
       const post=g.get(s.fort)
       if(post&&!(post.nextHire>g.time&&post.nextHire<=g.time+35)){
         const problem=rdBuy(g,t,s,j,true)
         if(!problem)post.nextHire=g.time+30
         a.note=problem||'Hiring at '+rdName(s)
       }
     }
   }
   
   if(assigned.length&&(a.job!==k||a.until<=g.time||g.time-(r?.time??0)<=1)){
    for(const u of assigned.slice(kind===0&&!s.ore?0:2))rdRelease(g,u)
    if(a.job===k)a.job=-1
   }
   continue
  }
  if(assigned.length&&a.job===k){
   if(r&&live&&r.danger>assigned.length+2||a.until<=g.time){
    for(const u of assigned)rdRelease(g,u,true)
    a.job=-1;a.retry[k]=g.time+75;a.note='Regrouping at home'
   }else{a.job=k;a.note='Securing '+rdName(s);busy=true;continue}
   continue
  }
  if(g.options.crossings&&a.mark!==k&&((live&&s.owner>=0&&g.friendly(s.owner,t.id)&&s.owner!==t.id)||g.partners(t).some(other=>other.roadAI?.job===k&&other.roadAI.until>g.time)))continue
  if(assigned.length||!p.army||a.retry[k]>g.time||t.age<2||t.expedition||t.pushHall||t.fob&&a.mark!==k&&$(s,t.fob)>26**2||r?.danger>7&&g.time-r.time<30)continue
  const value=a.mark===k?100:kind===0?r?.ore===0?0:mineralDemand&&t.orders.economy?19:0:kind===1?t.res.gold>=250&&t.res.food>=180?12:0:13
  const distance=Math.sqrt($(t.fob||t.home,s))
  const dangerCost=r&&g.time-r.time<25?Math.min(12,r.danger*2):0
  const priority=value-dangerCost-distance/(g.options.crossings?22:42)
  if(priority>score){target=s;score=priority}
 }
 if(busy||!target||free.length<10)return
 // No detachment may displace a protected field army or drain an active march.
 if(g.armies[t.id].some(u=>svMarch(u)||u.mission&&u.breakthrough))return
 if(t.fob&&(Ng(g,t,t.fob,10)||a.mark!==target.k&&free.length<18))return
 if(Vs(t)&&t.age===4){
  const n=Vs(t)
  if(free.length<6+n.minimum||free.filter(u=>te[u.kind].range<2).length<6+n.line)return
 }
 if(rdKind(target)===0&&a.mark!==target.k&&!t.orders.economy)return
 const detachment=free.sort((x,y)=>$(x,target)-$(y,target)||x.id-y.id).slice(0,6)
 let sent=0
 for(const u of detachment)if(rdOrder(g,u,target,true))sent++
 if(sent){a.job=target.k;a.note='En route to '+rdName(target);a.until=g.time+Math.max(125,55+Math.sqrt($(t.home,target)))}
 else {a.note='No clear approach';a.retry[target.k]=g.time+75}
}
function rdCheck(state){
 const on=state.options.road&&state.options.fronts,c=state.camps
 const fail=()=>{throw Error('Invalid frontier data')}
 if(!on){if(c!=null||state.entities.some(u=>u.rd)||state.teams.some(t=>t.roadAI))fail();return}
 const num=(v,min=0,max=1e9)=>Number.isFinite(v)&&v>=min&&v<=max
 const int=(v,min,max)=>Number.isSafeInteger(v)&&num(v,min,max)
 if(!Array.isArray(c)||c.length!==(state.options.crossings?crossSites.length:3))fail()
 for(const [k,s] of c.entries()){
  const d=rdFresh(k,state.options.crossings),kind=rdKind(d)
  if(s.k!==k||s.x!==d.x-(s.outpost?3.5:0)||s.z!==d.z-(s.outpost?6.5:0)||s.siteType!==d.siteType||!int(s.owner,-1,state.teams.length-1)||!int(s.claim,-1,state.teams.length-1)||!int(s.seconds,0,9)||(s.claim<0)!==(s.seconds===0)||s.claim>=0&&(s.guard>0||state.teams[s.claim].alliance===state.teams[s.owner]?.alliance)||!num(s.guard,0,s.outpost?400:d.guard)||
   typeof s.contested!=='boolean'||typeof s.paused!=='boolean'||s.owner>=0&&s.guard>0||!int(s.ore,0,d.ore)||!int(s.paid,0,d.ore)||s.ore+s.paid!==d.ore||
   !Array.isArray(s.jobs)||s.jobs.length!==2||!Array.isArray(s.stock)||s.stock.length!==2||!num(s.active)||!num(s.nextCart)||
   !['','gears','trade'].includes(s.service)||kind!==2&&(s.service||s.cart))fail()
  if(kind===2)rdCheckService(s,state,fail)
  for(let j=0;j<2;j++){
   const q=s.jobs[j]
   if(!num(s.stock[j],0,state.ticks*Wt+91)||q!==null&&(kind!==1||s.owner<0||!int(q.team,0,state.teams.length-1)||state.teams[q.team].alliance!==state.teams[s.owner].alliance||!int(q.id,0,state.ticks*(state.options.crossings?20:2)+19)||state.options.crossings&&q.id%20!==k*2+j||q.id%2!==j||!state.options.crossings&&q.id>state.ticks*2+1||!int(q.left,0,12)||!int(q.blocked,0,19)||typeof q.auto!=='boolean'||s.stock[j]>state.ticks*Wt))fail()
  }
 }
 for(const t of state.teams){
  const a=t.roadAI,key=k=>int(k,0,c.length-1)
  if(!a||!['auto','manual','support'].includes(a.mode)||!int(a.mark,-1,c.length-1)||!Array.isArray(a.skip)||!a.skip.every(key)||
   !Array.isArray(a.retry)||!a.retry.every(x=>x===null||num(x))||!Array.isArray(a.seen)||a.seen.length>c.length||!num(a.next)||!num(a.until)||
   typeof a.note!=='string'||a.note.length>120||!int(a.job,-1,c.length-1))fail()
  for(const r of a.seen)if(r&&(!num(r.time,0,state.ticks*Wt)||!int(r.owner,-1,state.teams.length-1)||!num(r.ore)||!num(r.guard)||typeof r.contested!=='boolean'||typeof r.mounted!=='boolean'||typeof r.spears!=='boolean'||!['','trade','gears'].includes(r.service)||!Array.isArray(r.stock)||r.stock.length!==2||!r.stock.every(v=>num(v))||!int(r.danger,0,10000)))fail()
 }
 for(const u of state.entities)if(u.rd&&(u.type!=='unit'||!int(u.rd.k,0,c.length-1)||typeof u.rd.auto!=='boolean'||!num(u.rd.ends)||u.kind==='villager'&&(rdKind(c[u.rd.k])!==0||u.team!==c[u.rd.k].owner)))fail()
 for(const s of c)if(!rdKind(s)&&state.entities.filter(u=>u.rd?.k===s.k&&u.kind==='villager').length>4)fail()
}

// A service lasts one occupation. A departing cart belongs to its original buyer.

function rdGears(g,id){return g.camps?.some(s=>rdKind(s)===2&&s.owner===id&&!s.contested&&g.time>=s.active)?1.2:1}
function rdService(g,s){opGuild(g,s)}
function rdServiceStatus(g,s){return opGuildStatus(g,s)}
function rdGuildButtons(g,s,btn){return '<small>Trade runs automatically to your nearest reachable Market. Delivery earns 90 gold. Siege movement +20% while open and secure.</small>'}

function rdCheckService(s,state,fail){
 if(s.service&&(s.owner===-1||typeof s.automatic!=='boolean')||s.active>state.ticks*Wt+11||s.nextCart>state.ticks*Wt+61)fail()
 const c=s.cart
 if(c===null)return
 if(!c||s.owner<0&&!state.options.crossings||s.guard||Math.abs(s.nextCart-c.id*Wt-60)>1e-6||Math.sqrt($(s,c))>.215*(state.ticks-c.id+1)+1e-6||!Number.isInteger(c.team)||!state.teams[c.team]||!Number.isSafeInteger(c.id)||c.id>state.ticks||c.id<0||c.hall!==state.teams[c.team].hall||!state.entities.some(b=>b.id===c.hall&&b.kind==="hall"&&b.team===c.team&&b.done)||!gi(c.x,c.z,state.options.height)||
 !Number.isFinite(c.x+c.z+c.angle)||!Number.isInteger(c.hp)||c.hp<=0||c.hp>60||!Number.isInteger(c.stall)||c.stall<0||c.stall>20)fail()
 // Recompute the path after import, never trust supplied waypoints.
 delete c.route
}
function rdCartMesh(){return Zl("merchantWagon","vale",2)}
function rdCartView(v,g){
 if(v.rdCartScene!==v.scene){v.rdCartScene=v.scene;v.rdWagons=new Map()}
 for(const s of g.camps){
  const c=g.get(s.wagon)
  let model=v.rdWagons.get(s.k)
  if(c&&!model){model=rdCartMesh();v.rdWagons.set(s.k,model);v.scene.add(model)}
  if(!model)continue
  model.visible=!!c&&(!c.team||rdVision(g,g.me,c))
  if(model.visible){model.position.set(c.x,.04,c.z);model.rotation.y=c.angle}
 }
}

function rdMax(o,key){return key==='field'?o.road?Math.floor(o.road/6):o.worldSize?24:16:8}
function rdArmy(g,t,counts){
 if(!g.options.road||t.age<3||t.policy.army!=='campaign'||t.id&&g.options.mode==='peace')return counts
 const workers=g.workers[t.id].length
 const cost=Os(t,workers),income=t.income?.food||0
 const available=t.res.food-(t.bank?.food||0)
 const target=t.age===3?12:Math.floor((t.limit-workers*.5-36)/6)
 const healthy=available>Math.max(220,cost*.55)||available>135&&income>=cost*1.15
 // Expand gradually, keeping the current companies during a shortage.
 const field=Math.floor((g.armies[t.id].length+t.reserved)/6)
 counts.field=Math.max(counts.field,Math.min(target,Math.max(0,field+(healthy?4:0))))
 if(t.age===4&&healthy&&field>14)counts.siege=Math.max(counts.siege,Math.min(8,Math.floor(field/6)+1))
 return counts
}
function rdProduction(g,t,type,base,jobs){
 if(!g.options.road||t.age<3||jobs<9||t.danger>1||t.res.wood-(t.bank?.wood||0)<360||t.res.food-(t.bank?.food||0)<230)return base
 if(!['barracks','range','stable','workshop'].includes(type))return base
 const local=g.towns[t.id].filter(b=>b.kind===type&&b.hp>0)
 if(!local.length||local.some(b=>!b.done||!b.queue.length))return base
 return Math.max(base,Math.min(type==='workshop'?3:5,1+Math.floor(t.pop/65),local.length+1))
}
function rdColumns(g,t,units,target){
 // Several self-contained groups fit a bridge better than a single deep formation.
 const n=Math.ceil(units.length/30),columns=Array.from({length:n},()=>[])
 const priority=u=>te[u.kind].role==='Siege'?3:te[u.kind].mounted?1:te[u.kind].range>2?2:0
 const roster=units.slice().sort((a,b)=>priority(a)-priority(b)||a.id-b.id)
 roster.forEach((u,k)=>columns[k%n].push(u))
 let any=false
 for(const col of columns)any=g.assault(t,col,false,target)||any
 return any
}
function rdSquadKey(options,id){
 const m=/^([a-z]+)([1-9][0-9]?)$/.exec(id)
 return !!m&&Object.hasOwn(Is,m[1])&&+m[2]<=rdMax(options,m[1])
}

const ROAD_PHASE=4;
// A single active simulation owns the renderer and grid. Temporary previews and
// validation restore its layout even if an imported file fails a check.
const worldSizes=Object.freeze({large:224,grand:288})
function worldWidth(m){return !m?.road&&Object.hasOwn(worldSizes,m?.worldSize)?worldSizes[m.worldSize]:128}
function worldHeight(m){return Zf(m.players)*worldWidth(m)/128}
function worldHomes(homes,w){return homes.map(h=>({...h,x:Math.round(h.x*w/128),z:Math.round(h.z*w/128)}))}
function worldSetup(hud,r){
 const m=hud.newOpts
 if(Object.hasOwn(worldSizes,r)&&!m.road)m.worldSize=r;else delete m.worldSize
 delete m.height
 hud.dialog('new',true)
}
function roadUse(wide){
 roadW=wide===224||wide===288||wide===248?wide:wide===128||!wide?128:192; Na=roadW/2; ho=Na+2
 Da=roadW===248?[12,36,80,100,124,148,168,212,236]:roadW===192?[12,32,64,96,128,160,180]:[12,32,53,75,96,116]
}
function roadChoices(){
 const o={classic:'Classic · all maps',400:'Two Roads · 400 · duel'}
 if(ROAD_PHASE>=2)o['400bare']='Two Roads · 400 · no camps'
 if(ROAD_PHASE>=4){o[500]='Two Roads · 500 · duel';o['500bare']='Two Roads · 500 · no camps'}
 o.c400='Nine Crossings · 400 · 4–6 players';o.c500='Nine Crossings · 500 · 4–6 players'
 return Object.fromEntries(['classic','c400','c500','400','500','400bare','500bare'].filter(k=>o[k]).map(k=>[k,o[k]]))
}
function roadMapValid(o){return (o.road===400||ROAD_PHASE>=4&&o.road===500)&&o.map==='river'&&(o.crossings===true?o.height===248&&o.fronts===true&&[4,5,6].includes(o.players)&&Object.hasOwn(crossTeams(o.players),o.alliances):o.crossings==null&&o.players===2&&o.alliances===2&&o.height===192)&&typeof o.fronts==='boolean'}
function roadSetup(hud,r){
 const m=hud.newOpts
 if(r!=='classic')delete m.worldSize
 delete m.crossings
 if(r==='classic')delete m.road
 else if(r[0]==='c'){
  const n=[4,5,6].includes(m.players)?m.players:6
  Object.assign(m,{crossings:true,road:Number(r.slice(1)),fronts:true,players:n,alliances:Object.hasOwn(crossTeams(n),m.alliances)?m.alliances:2,realms:m.realms?.slice(0,n),map:'river'})
 }
 else Object.assign(m,{map:'river',players:2,alliances:2,realms:m.realms?.slice(0,2),road:parseInt(r),fronts:!r.endsWith('bare')})
 hud.dialog('new',true)
}
function roadAbout(m){if(m.crossings)return "Control the river and both banks. "+m.road+" per player. ";return (m.fronts!==false&&ROAD_PHASE>=2?'Take the west mine or hire on the east road. ':'Seven crossings. ')+m.road+' population per side including towns.'}
function roadWorkers(g,t,base){
 if(t.age<3)return base
 const food=t.res.food-(t.bank?.food||0)
 const want=Math.ceil(t.pop*.20)+(t.age===3?31:44)
 return Math.max(base,Math.min(t.age===3?62:Math.floor(t.limit*.27),food<100?g.workers[t.id].length:want))
}
function roadTitle(m){return m.crossings?'Nine Crossings':'Two Roads'}
function roadWidth(m){return m?.crossings?248:m?.road?192:worldWidth(m)}
function roadKey(m){return m.road?(m.crossings?'c':'')+m.road+(m.fronts===false?'bare':''):'classic'}
function crossTeams(n){return {2:n===5?'3 vs 2':n===4?'2 vs 2':'3 vs 3',...(n===6?{3:'Three pairs'}:{}),[n]:'Free-for-all'}}
function roadLayout(m,n){
 if(m.crossings&&[4,5,6].includes(n)){
  if(!Object.hasOwn(crossTeams(n),m.alliances))m.alliances=m.alliances===m.players?n:2
 }else{delete m.crossings;delete m.road}
}
function crossHomes(n,teams){
 // Even and odd seats face one another in team games. Put pairs together around the perimeter.
 const south=n===4?[60,188]:[42,124,206],north=n===6?[206,124,42]:[188,60]
 const slots=teams===3?[[108,207],[21,164],[188,41],[188,207],[21,84],[108,41]]:
 Array.from({length:n},(_,j)=>[j%2?north[j>>1]:south[j>>1],j%2?45:203])
 return slots.map(([x,z])=>({x,z,sign:z>124?1:-1}))
}
var crossSites=[
 [36,124,0,'Amber Mine'],[80,124,2,'Alderbridge'],[124,124,0,'Kingsford Mine'],[168,124,2,'Eastweir'],[212,124,0,'Flint Mine'],
 [51,84,1,'Northwatch'],[197,84,1,'Highgate'],[51,164,1,'Southwatch'],[197,164,1,'Lowgate']
]
function crossClear(x,z){
 return Math.abs(z-124)<5||crossSites.some(([a,b])=>Math.abs(x-a)<8&&Math.abs(z-b)<12)
}
function rdKind(s){return s.siteType??s.k}
function rdName(s){return s.siteType==null?rdNames[s.k]:crossSites[s.k][3]}
function roadLegend(){
 return '<div class="crossKey">'+['3 gold mines','4 hiring posts','2 guilds','8 towns'].map((v,j)=>'<span style="--dot:'+['#ffd157','#ff9263','#7dffef','#ffecc2'][j]+'">'+v+'</span>').join('')+'</div>'
}


// One paid outlying Hall per enlarged realm. The home rebuild retains its own slot.
const satPlans=new WeakMap(), satPrice=Se(0,160,0,80);
function satPlan(t){
 let p=satPlans.get(t)
 if(!p){p={turn:0,next:0,recent:[],scout:0};satPlans.set(t,p)}
 return p
}
function satHall(g,t){
 return g.towns[t.id].find(b=>b.satellite&&b.hp>0)
}
function satView(g,t){
 const p=satPlan(t)
 if(p.view?.tick===g.ticks)return p.view
 // Independently reproduce the sight disks for the opposing realm.
 const mask=t.id||g.spectating?(p.mask??=new Uint8Array(g.grid.length)):g.visible
 if(mask!==g.visible){
  mask.fill(0)
  const paint=(a,r)=>{
   for(let z=Math.max(0,Math.floor(a.z-r));z<=Math.min(g.height-1,Math.floor(a.z+r));z++){
    const d=Math.sqrt(Math.max(0,r*r-(z+.5-a.z)**2))
    mask.fill(1,z*roadW+Math.max(0,Math.round(a.x-d)),z*roadW+Math.min(roadW,Math.round(a.x+d)))
   }
  }
  for(const v of g.teams)if(g.friendly(t.id,v.id)){
   for(const u of g.folk[v.id])paint(u,Math.max(te[u.kind].vision||7.8,g.stats(u).range+1.5)+lcSight(v,u))
   for(const b of g.towns[v.id])paint(b,!b.done?4:b.kind==='lookout'?lcWatch(v):Me[b.kind].vision||(b.kind==='hall'?19:Me[b.kind].range?13:8))
  }
 }
 const sees=a=>!!mask[Le(a.x,a.z)]
 const threats=[]
 for(const v of g.teams)if(g.hostile(t.id,v.id)){
  for(const u of g.folk[v.id])if(!u.post&&sees(u))
   threats.push({x:u.x,z:u.z,range:Math.max(6,(g.stats(u).range||0)+2),watch:Math.max(te[u.kind].vision||7.8,(g.stats(u).range||0)+1.5)+lcSight(v,u)})
  for(const b of g.towns[v.id])if(sees(b))
   threats.push({x:b.x,z:b.z,range:Math.max(5,(g.stats(b).range||0)+3),watch:b.kind==='lookout'?lcWatch(v):Me[b.kind].vision||(b.kind==='hall'?19:Me[b.kind].range?13:8)})
 }
 p.recent=p.recent.filter(a=>a.until>g.time)
 for(const a of threats)if(!p.recent.some(b=>$(a,b)<25)&&p.recent.length<36)p.recent.push({x:a.x,z:a.z,until:g.time+50})
 return p.view={tick:g.ticks,sees,threats,recent:p.recent}
}
function satSafe(v,q,site=false){
 return !v.threats.some(a=>$(q,a)<(site?Math.max(a.range,a.watch)+5:a.range)**2)&&
  (!site||!v.recent.some(a=>$(a,q)<14**2))
}
function satPath(g,t,v,u,q){
 const path=g.nav.route(u,q,.6,t.id,false,null,Nt('villager'))
 if(!path||!path.length&&Vt(u,q)>.61)return false
 let from=u,len=0
 for(const b of path){
  const d=Math.sqrt($(from,b));len+=d
  if(b.block||len>Math.sqrt($(u,q))*1.55+6)return false
  for(let j=0;j<d;j+=1.5)if(!satSafe(v,{x:from.x+(b.x-from.x)*j/d,z:from.z+(b.z-from.z)*j/d}))return false
  from=b
 }
 return Vt(from,q)<=.61&&satSafe(v,from)
}
function satSite(g,t,q,v=satView(g,t)){
 if($(q,t.home)<28**2||$(q,t.home)>55**2||!satSafe(v,q,true))return false
 for(const b of g.buildings)if(b.hp>0&&b.kind==='hall'&&(g.friendly(t.id,b.team)||v.sees(b))&&$(q,b)<26**2)return false
 // A continuous two-tile apron keeps the exit and neighboring approaches connected.
 for(let x=q.x-5;x<q.x+5;x++)for(let z=q.z-5;z<q.z+5;z++){
  if(!gi(x,z,g.height)||!v.sees({x,z})||!g.nav.pass(x,z,t.id)||g.nav.occ[Le(x,z)]||g.grid[Le(x,z)]!==0)return false
 }
 return true
}
function satLocal(g,t,h,v){
 const out=[],region=g.nav.region(h.kind==="hall"?{x:h.x,z:h.z+3.55}:h,t.id)
 if(!region)return out
 for(const a of g.nodes)if(a.amount>0&&$(a,h)<16**2&&v.sees(a)&&satSafe(v,a)&&g.nav.accessible(a,t.id,region))out.push(a)
 return out
}
function satChoose(g,t,u,v){
 const nodes=satLocal(g,t,u,v)
 if(!nodes.length)return
 let best,score=-Infinity
 for(let x=Math.round(u.x)-3;x<=u.x+3;x++)for(let z=Math.round(u.z)-3;z<=u.z+3;z++){
  const q={x,z}
  if(!satSite(g,t,q,v))continue
  let food=0,wood=0,ore=0
  for(const a of nodes)if($(a,q)<13**2){
   if(a.kind==='wood')wood++;else if(a.kind==='food')food++;else ore++
  }
  if(!wood&&!ore)continue
  let cover=0
  for(let j=0;j<24;j++){
   const a=j*Math.PI/12,b={x:q.x+6*Math.cos(a),z:q.z+6*Math.sin(a)}
   if(gi(b.x,b.z,g.height)&&v.sees(b)&&!g.nav.pass(b.x,b.z,t.id))cover++
  }
  const value=cover+Math.min(wood,8)+Math.min(food,3)*4+Math.min(ore,3)*3+
   Math.min(8,...v.recent.map(a=>Math.sqrt($(q,a))-14))-.1*Math.sqrt($(u,q))
  if(value>score){best=q;score=value}
 }
 return best
}
function satProbe(g,t,p,u,v){
 const outward=Math.atan2(t.home.z-g.height/2,t.home.x-roadW/2)
 // Approach a visible resource edge first. Never inspect unseen deposits for ranking.
 const edge=[],spots=[]
 for(const n of g.nodes)if(n.amount>0&&v.sees(n)&&$(n,t.home)>23**2&&$(n,t.home)<51**2)edge.push(n)
 for(const n of edge){
  if(spots.length>=12)break
  const a=Math.atan2(n.z-t.home.z,n.x-t.home.x)
  for(const offset of [0,1.35,-1.35]){
   const q={x:n.x+6*Math.cos(a+offset),z:n.z+6*Math.sin(a+offset)}
   if(!gi(q.x,q.z,g.height)||$(q,t.home)<30**2||spots.some(s=>$(q,s.q)<36)||!satSafe(v,q,true))continue
   const near=edge.filter(b=>$(q,b)<13**2)
   const score=new Set(near.map(b=>b.kind)).size*6+Math.min(7,near.length)+4*Math.cos(a-outward)-Math.sqrt($(q,u))*.12
   spots.push({q,score})
  }
 }
 for(const {q} of spots.sort((a,b)=>b.score-a.score).slice(0,4)){
  if(p.tried?.some(b=>$(b,q)<36)||$(u,q)<16||!g.nav.fits(q.x,q.z,t.id,.4)||!satPath(g,t,v,u,q))continue
  if(g.command(u,'move',q,false)){
   p.tried=[...(p.tried||[]).slice(-7),q];p.scout=u.id;p.until=g.time+45;return
  }
 }
 for(let k=0;k<10;k++){
  const i=p.turn++,angle=outward+2.4*i,r=31+(i*7%17)
  const q=g.nav.open({x:t.home.x+Math.cos(angle)*r,z:t.home.z+Math.sin(angle)*r},t.id,4)
  if(!q||$(q,t.home)<28**2||!satSafe(v,q,true)||!satPath(g,t,v,u,q))continue
  if(g.command(u,'move',q,false)){p.scout=u.id;p.until=g.time+50;return}
 }
 p.scout=0;p.next=g.time+10
}
function satTower(g,t,h,v,u){
 for(let r of [7,8,9])for(let k=0;k<16;k++){
  const a=Math.atan2(t.home.z-h.z,t.home.x-h.x)+k*2.4
  const q={x:Math.floor(h.x+r*Math.cos(a))+.5,z:Math.floor(h.z+r*Math.sin(a))+.5}
  if(Math.max(Math.abs(q.x-h.x),Math.abs(q.z-h.z))<6.5||!satSafe(v,q))continue
  if(g.placeIssue(t,'tower',q.x,q.z,2,true)||!satPath(g,t,v,u,q))continue
  if(!g.build(t,'tower',[q],[u],true)){g.towns[t.id].at(-1).satGuard=true;return true}
 }
}
function satStep(g,t){
 const p=satPlan(t),h=satHall(g,t),workers=g.workers[t.id],home=g.get(t.hall)
 const free=u=>u&&u.hp>0&&!u.manual&&!u.post&&!u.climb&&!(u.safeUntil>g.time)
 const available=u=>free(u)&&['idle','gather'].includes(u.order)&&!u.load&&!(t.farmTarget!=null&&Mo(g,u))
 if(!h&&(!home?.done||workers.length<17||t.age<2||p.next>g.time))return
 const v=satView(g,t)
 const retreat=u=>{
  const q=g.nav.open(t.home,t.id,10)
  if(q&&g.command(u,'move',q,false))u.safeUntil=g.time+14
 }
 if(!h){
  let u=g.get(p.scout)
  if(free(u)&&!satSafe(v,u)){retreat(u);p.scout=0;p.next=g.time+10;return}
  if(t.danger>=4||home.hp<home.max*.75||!il(t,satPrice,1)||
     !g.towns[t.id].some(b=>b.hp>0&&b.done&&b.kind==='tower'&&$(b,t.home)<20**2))return
  if(!free(u)||!['idle','gather','move'].includes(u.order)){
   u=workers.find(available)
   if(u)satProbe(g,t,p,u,v)
   return
  }
  if($(u,t.home)>=26**2){
   const site=satChoose(g,t,u,v)
   if(site&&satPath(g,t,v,u,site)&&!g.build(t,'hall',[site],[u],true)){
    p.scout=0
    if(!t.id)g.log('Steward founded a satellite Town Hall for 160 wood and 80 stone.','Hammer',site.x,site.z)
    return
   }
  }
  if(u.order!=='move'||u.stuck>1||p.until<g.time)satProbe(g,t,p,u,v)
  return
 }
 const local=workers.filter(u=>free(u)&&$(u,h)<15**2)
 const tower=g.towns[t.id].find(b=>b.kind==='tower'&&b.hp>0&&$(h,b)<11**2)
 for(const u of workers)if(free(u)&&($(u,h)<225||u.target===h.id||u.target===tower?.id)&&
   (!satSafe(v,u)||!satSafe(v,g.get(u.target)||u)))retreat(u)
 if(!satSafe(v,h))return
 const job=!h.done?h:tower&&!tower.done?tower:null
 if(job&&satSafe(v,job)&&!workers.some(u=>u.target===job.id&&u.order==='build')){
  const builder=rn(workers,job,u=>available(u)&&($(u,h)<225||t.danger<3&&workers.length>=14)&&satPath(g,t,v,u,job))
  if(builder)g.command(builder,'build',job,false)
 }
 if(!h.done)return
 const nodes=satLocal(g,t,h,v)
 if(!h.rally&&nodes.length&&local.length<5&&!h.queue.length&&!(h.wait>g.time)&&il(t,te.villager.cost,.5))g.train(h,'villager',true)
 if(!tower&&g.time>=p.next&&il(t,lcCosts(g,t,'tower').total,.6)){
  const builder=local.find(available)
  if(builder){satTower(g,t,h,v,builder);p.next=g.time+6}
 }
 for(const u of local)if(available(u)&&(u.order==='idle'||$(g.get(u.target)||t.home,h)>16**2)){
  const a=rn(nodes,u,b=>g.nav.accessible(b,t.id,g.nav.region(u,t.id)),(u,b)=>$(u,b)+$(b,h)*.4+local.filter(w=>w.target===b.id).length*14-(b.kind==='food'?32:0))
  if(a&&satPath(g,t,v,u,a))g.command(u,'gather',a,false)
 }
}

 const svTrains=k=>lcProducers.includes(k)
 function svAlive(team,units,buildings){
   return units.some(u=>u.team===team.id&&u.kind==="villager"&&u.hp>0)&&
     buildings.some(b=>b.team===team.id&&svTrains(b.kind)&&b.done===true&&b.hp>0)
 }
 function svRecover(g,t){
   const hall=g.get(t.hall)
   if(hall?.done||!t.orders.economy||g.time<(t.sleep.hall||0))return
   const refuge=g.options.worldSize&&satHall(g,t)
   const workers=g.workers[t.id].filter(u=>u.hp>0&&!u.manual&&!u.post&&!u.climb&&
     (!refuge?.done||$(u,refuge)>225||satSafe(satView(g,t),t.home,true)&&satPath(g,t,satView(g,t),u,hall||t.home)))
   if(hall&&workers.some(u=>u.order==="build"&&u.target===hall.id))return
   t.sleep.hall=g.time+4
   const free=workers.filter(u=>u.order!=="build"&&u.order!=="repair").sort((a,b)=>$(a,t.home)-$(b,t.home))
   if(!free.length)return
   if(hall){g.command(free[0],"build",hall,false);return}
   if(wrRebuild(g,t,free))return
   const home={x:t.home.x,z:t.home.z}
   if(g.build(t,"hall",[home],free.slice(0,3),true)){
     const site=lcFindSpace(g,t,"hall")
     if(site)g.build(t,"hall",[site],free.slice(0,3),true)
   }
 }
 var Bs = class i {
    constructor(e = {}, t = null) {
roadUse(roadWidth(e));this.war={v:1};      this.options = JA(t ? { ...e, height: e.height ?? 128 } : e), this.height = this.options.height, t && e.height == null && delete this.options.height;
      let { map: n, mode: s, seed: r } = this.options;
      this.teams = t?.teams || mo(this.options).map((a) => Dy(a, s)), lcInit(this,t,e), t && (this.me.fob && (!Number.isFinite(this.me.fob.x + this.me.fob.z) || !gi(this.me.fob.x, this.me.fob.z, this.height)) && delete this.me.fob, (typeof this.me.forwardStatus != "string" || !/^[a-z0-9 ·,/:]+$/i.test(this.me.forwardStatus)) && delete this.me.forwardStatus, Yf(this.me, this.me.campaignTempo), (!Number.isSafeInteger(this.me.pushHall) || !this.opponents().some((a) => a.hall === this.me.pushHall)) && delete this.me.pushHall, (!Number.isFinite(this.me.pushRest) || this.me.pushRest > t.ticks * 0.1 + 12.01) && delete this.me.pushRest, hc(this.me, "minVillagers", this.me.minVillagers), hc(this.me, "farmTarget", this.me.farmTarget));
      let o = this.teams.map((a) => a.home);
      if (this.grid = Xo(n, o, this.height), this.nav = new La(this.grid, this.teams.map((a) => a.alliance)), this.crowd = new Gf(this.nav), sg(this, o, t ? t.sites ?? [] : e.sites === false ? [] : void 0), this.guides = /* @__PURE__ */ new Map(), this.nextBand = t?.nextBand || 0, this.bands = t?.bands || [], this.fallen = t?.fallen || [], this.ruins = t?.ruins || [], this.sectors = Array.from({ length: roadW/8 * (this.height / 8) }, () => []), this.sidePlans = t?.sidePlans || Array.from({ length: this.options.alliances }, () => ({ target: -1, expires: 0, launch: 0 })), this.objects = /* @__PURE__ */ new Map(), this.units = [], this.buildings = [], this.nodes = [], this.events = [], this.logs = [], this.visible = new Uint8Array(this.grid.length), this.explored = new Uint8Array(this.grid.length), this.byRes = { food: [], wood: [], gold: [], stone: [] }, this.nextSectors = -1, this.id = 1, this.ticks = 0, this.time = 0, this.winner = null, this.version = 0, this.projectiles = [], this.shotId = 0, this.incoming = /* @__PURE__ */ new Map(), this.engaged = /* @__PURE__ */ new Map(), t) {
        Object.assign(this, { teams: t.teams, id: t.id, logs: t.logs, ticks: t.ticks, time: t.ticks * Wt, winner: t.winner, projectiles: t.projectiles, shotId: t.shotId }), this.explored.set(t.explored);
        for (let a of t.entities) this.add(a);
        if(this.me.cvFlags!=null)cvFlagLoad(this);
        for (let a of this.buildings) this.refundRetired(a);
        for (let a of this.units) if (te[a.kind].role === "Siege" && a.max !== te[a.kind].hp) {
          let f = this.stats(a).hp;
          a.hp *= f / a.max, a.max = f;
        }
        for (let a of this.units) a.kind === "trebuchet" && a.setup == null && a.swing && (a.setup = 1);
        if (!t.bands) {
          this.crowd.begin(this);
          for (let a = 0; a < 5 && this.crowd.resolve(this, 10); a++) ;
          this.crowd.begin(this);
        }
      } else {
        for (let a of this.teams) {
          let f = a.home.sign, c = f < 0 ? 1 : 0;
          for (let [d, u, l, h = 0] of By) {
            let p = this.structure(a, d, a.home.x + u * f, a.home.z + l * f, (h + c * 2) % 4, true);
            d === "hall" && (a.hall = p.id);
          }
          for (let [d, u, l] of Ly) this.spawn(a, d, a.home.x + u * f, a.home.z + l * f);
        }
        Nf(n, r, this.grid, (a, f, c, d) => {
          this.nav.occ[Le(a, f)] || this.add({ type: "node", kind: c, x: a, z: f, size: 1, id: this.id++, amount: d, max: d });
        }, o, this.sites), this.log("Without a Hall, keep both a villager and a training building alive.", "Flag");
      }
      rdInit(this,t);this.refresh(), t?.visible ? this.visible.set(t.visible) : this.sight();gwInit(this,t?.war);if (!t) for (let a of this.teams) ia(this, a, true);
    }
    get me() {
      return this.teams[0];
    }
    get spectating() {
      return !this.teams.some((e) => e.alliance === 0 && !e.out);
    }
    friendly(e, t) {
      return this.teams[e] !== void 0 && this.teams[t] !== void 0 && this.teams[e].alliance === this.teams[t].alliance;
    }
    hostile(e, t) {
      if(e===vacantSide||t===vacantSide)return false;return this.teams[e] !== void 0 && this.teams[t] !== void 0 && this.teams[e].alliance !== this.teams[t].alliance;
    }
    opponents(e = this.me) {
      return this.teams.filter((t) => !t.out && t.alliance !== e.alliance);
    }
    partners(e = this.me) {
      return this.teams.filter((t) => t.id !== e.id && !t.out && t.alliance === e.alliance);
    }
    targetFor(e = this.me) {
      let t = this.teams[e.target];
      if (t && !t.out && this.hostile(e.id, t.id) && e.focusUntil > this.time) return wrSeat(this, t);const work=wkAim(this,e);if(work)return work;
      let n = this.sidePlans[e.alliance], s = this.teams[n?.target];
      return wrSeat(this, s && !s.out && this.hostile(e.id, s.id) && n.expires > this.time ? s : rn(this.opponents(e), e.home, null, (r, o) => $(r, o.home)));
    }
    setObjective(e) {
      let t = this.me;
      if (t.out) return false;
      if (e === -1) return t.target = -1, t.focusUntil = 0, this.sidePlans[t.alliance].expires = 0, true;
      let n = this.teams[e];
      return !n || n.out || !this.hostile(0, e) ? false : (t.target = e, t.focusUntil = 1e9, this.log("Campaign target set to " + $t(n) + ".", "Flag", n.home.x, n.home.z), true);
    }
    requestHelp(e = "defend") {
      let t = this.me, n = this.partners(), s = this.targetFor(t);
      if (t.out || !n.length || !s || e === "attack" && this.options.mode === "peace") return false;
      if (e === "attack") {
        Object.assign(this.sidePlans[t.alliance], { target: s.id, expires: this.time + 190, launch: this.time + 8 }), rvAsked(this, t, s.id);
        for (let r of n) this.options.mode !== "peace" && (r.nextWave = Math.min(r.nextWave, this.time + 8), r.rallyFor = -1, r.rallyUntil = 0);
        this.log("Allies asked to march on " + $t(s) + ".", "Flag", s.home.x, s.home.z);
      } else {
        for (let r of n) r.rallyFor = t.id, r.rallyUntil = this.time + 70, r.reliefUntil = 0;
        this.log("Allies asked to send relief to our town.", "Shield", t.home.x, t.home.z);
      }
      return true;
    }
    nearby(e, t, n, s = false, r = false, enemies=false) {
      if (this.nextSectors !== this.ticks) {
        for (let u of this.sectors){u.length=0;u.owner=null}
        for (let u of this.units) if(u.hp>0&&!u.post){
          const cell=this.sectors[(u.x>>3)+(u.z>>3)*(roadW/8)]
          cell.owner=cell.length&&cell.owner!==u.team?null:u.team
          cell.push(u)
        }
        for(let u of this.buildings)if(u.hp>0){
          const cell=this.sectors[(u.x>>3)+(u.z>>3)*(roadW/8)]
          cell.owner=null;cell.push(u)
        }
        this.nextSectors = this.ticks;
      }
      let o = t + (s ? 3 : 0) + 1, a = Math.max(0, e.x - o >> 3), f = Math.max(0, e.z - o >> 3), c = Math.min(roadW/8-1, e.x + o >> 3), d = Math.min(this.height / 8 - 1, e.z + o >> 3);
      for (let u = f; u <= d; u++) for (let l = a; l <= c; l++) {
        const cell=this.sectors[l+u*(roadW/8)]
        if(!cell.length||enemies&&cell.owner===e.team)continue
        for (let h of cell) h.hp <= 0 || h.post || !r && h.climb || h === e || !s && h.type === "building" || $(h, e) <= (t + (h.size || 0) * 0.71) ** 2 && n(h);}
    }
    pack() {
      return { schema: 2,war:gwPack(this),camps:this.camps, ...this.sites.length ? { sites: this.sites.map(mu) } : {}, bands: this.bands, nextBand: this.nextBand, fallen: this.fallen, ruins: this.ruins, sidePlans: this.sidePlans, options: this.options, teams: this.teams, id: this.id, ticks: this.ticks, winner: this.winner, logs: this.logs, entities: [...this.objects.values()], explored: Array.from(this.explored), visible: Array.from(this.visible), projectiles: this.projectiles, shotId: this.shotId };
    }
    static load(e) {
      if (e?.schema !== 2 || !e.options || !Array.isArray(e.entities) || !e.teams?.length) throw Error("Invalid Crownvale save");
      return new i(e.options, e);
    }
    add(e) {
      if(e.type==="unit")e=unitShape(e);return this.nextSectors = -1, this.objects.set(e.id, e), e.type === "unit" ? this.units.push(e) : (this.nav.mark(e), e.type === "node" ? (this.nodes.push(e), this.byRes[e.kind].push(e)) : (this.buildings.push(e), e.kind === "farm" && this.byRes.food.push(e))), e;
    }
    get(e) {
      return e < 0 ? this.sites[-e - 1] : this.objects.get(e);
    }
    log(e, t = "Flag", n = null, s = null) {e=gwText(e);
      this.logs.unshift({ text: e, icon: t, x: n, z: s, time: this.time }), this.logs.length > 52 && this.logs.pop();
    }
    event(e, t = {}, n = "", s = 0, r) {
      Tg(this, e, t, s, r), n && s === 0 && this.log(n, e === "alarm" ? "Swords" : e === "age" ? "Crown" : e === "tech" ? "BookOpen" : "Hammer", t.x, t.z), this.events.length < 128 && this.events.push({ name: e, ...e === "charge" ? { fx: Yg(this, t, r) || null } : t.fx !== void 0 ? { fx: t.fx } : {}, kind: t.kind, x: t.x, z: t.z, id: t.id, text: s === 0 ? n : "", team: s });
    }
    refresh() {
      this.folk = this.teams.map(() => []), this.towns = this.teams.map(() => []), this.armies = this.teams.map(() => []), this.workers = this.teams.map(() => []), this.nextSectors = -1;
      if(this.camps)for(const id of [watchSide,vacantSide])for(const a of [this.folk,this.armies,this.workers,this.towns])a[id]=[];
      for (let e of this.units) e.hp > 0 && !wrCart(e.kind) && (this.folk[e.team].push(e), (e.kind === "villager" ? this.workers : this.armies)[e.team].push(e));
      for (let e of this.buildings) e.hp > 0 && this.towns[e.team].push(e);
      for (let e of this.teams) {
        let t = Ps(this.towns[e.id], (n) => n.site && n.done ? zr(n)+wrBeds(this,n)+(lcPerk(e,"vale",4)?20:0) : 0)+(!this.sites.length&&lcPerk(e,"vale",4)?20:0);
        e.limit = co + t, e.cap = t + Math.min(co, Ps(this.towns[e.id], (n) => n.done && !n.site && Me[n.kind].beds || 0)), e.pop = Ps(this.folk[e.id], (n) => te[n.kind].pop), e.reserved = Ps(this.towns[e.id], (n) => Ps(n.queue, (s) => te[s.kind].pop));if(this.options.road){e.limit=this.options.road;e.cap=Math.min(e.limit,t+Ps(this.towns[e.id],n=>n.done&&!n.site&&Me[n.kind].beds||0));e.roadHousing=t;for(const s of this.camps||[])if(rdKind(s)===1)for(const [j,q] of s.jobs.entries())if(q?.team===e.id)e.reserved+=rdOffers[j].n}wkRoom(this,e);
      }
    }
    sight() {
      let e = this.visible;
      e.fill(0);
      let t = (n, s) => {
        let r = Math.max(0, Math.floor(n.z - s)), o = Math.min(this.height - 1, Math.floor(n.z + s));
        for (let a = r; a <= o; a++) {
          let f = Math.sqrt(Math.max(0, s * s - (a + 0.5 - n.z) ** 2)), c = Math.max(0, Math.round(n.x - f)), d = Math.min(roadW, Math.round(n.x + f));
          e.fill(1, a * roadW + c, a * roadW + d), this.explored.fill(1, a * roadW + c, a * roadW + d);
        }
      };
      if (this.spectating || this.trial) {
        e.fill(1), this.explored.fill(1);
        return;
      }
      for (let n of this.units) this.friendly(0, n.team) && t(n, Math.max(te[n.kind].vision || 7.8, this.stats(n).range + 1.5)+lcSight(this.teams[n.team],n));
      for (let n of this.buildings) this.friendly(0, n.team) && t(n, n.done ? n.kind==="lookout"?lcWatch(this.teams[n.team]):Me[n.kind].vision || (n.kind === "hall" ? 19 : Me[n.kind].range ? 13 : 8) : 4);
      for (let n of this.buildings) {
        if (n.size === 1 || this.friendly(0, n.team)) continue;
        let s = Le(n.x - n.size / 2, n.z - n.size / 2), r = false;
        for (let o = 0; o < n.size && !r; o++) for (let a = 0; a < n.size; a++) e[s + o * roadW + a] && (r = true);
        if (r) for (let o = 0; o < n.size; o++) {
          let a = s + o * roadW;
          e.fill(1, a, a + n.size), this.explored.fill(1, a, a + n.size);
        }
      }
    }
    seen(e) {
      return e.type === "site" || this.friendly(0, e.team) || !sbHost(this,e)&&!!this.visible[Le(e.x, e.z)];
    }
    tech(e, t) {
      return e.tech.includes(t);
    }
    unitCost(e,t,job=null) {
      let n = te[t], s = { ...n.cost };
      return e.faction === "dune" && n.mounted && (s.food = Math.floor(0.8 * s.food)), e.faction === "jade" && n.role === "Siege" && (s.wood = Math.floor(0.75 * s.wood)), e.faction === "spain" && n.gun && (s.gold = Math.floor(0.8 * s.gold)), lcUnitPrice(e,t,s,job);
    }
    stats(e) {
      return gwHooks.stats?gwPipe("stats",this,e,this.coreStats(e)):this.coreStats(e);
    }
    coreStats(e) {
      if(wrCart(e.kind))return te[e.kind];if(e.outpost!=null)return {...this.baseStats(e),arrows:0,range:0,damage:0};let s = this.baseStats(e);if(te[e.kind]?.role==="Siege")s.speed*=rdGears(this,e.team);
      if (e.type !== "unit") return s;
      {
        let a7 = te[e.kind], K = vKit(e.kind, e.variant || 0);
        s = { ...s, armor: s.armor + Math.max(0, K.armor - a7.armor), missile: s.missile + Math.max(0, K.missile - Ag(a7)), interval: s.interval * (K.bare ? 0.85 : 1) };
      }
      if(sbCarrier(e)&&e.seats?.length){const c=Math.min(sbCap(e),e.seats.length);s.damage*=1+c*(e.kind==="ram"?.05:.03);s.speed*=1+c*(e.kind==="ram"?.04:.025);}
      if (!e.vrk) return s;
      let k = e.vrk, a = te[e.kind], m = 1 + 0.15 * k;
      return { ...s, hp: Math.round(s.hp * m * (a.mounted && k >= 2 ? 1.1 : 1)), damage: s.damage * m, armor: s.armor + (k >= 1 ? 1 : 0) + (k >= 3 ? 1 : 0), missile: s.missile + (k >= 1 ? 1 : 0) + (k >= 3 ? 1 : 0), range: s.range + (k >= 2 && s.range > 2 ? 1 : 0) };
    }
    baseStats(e) {
      let t = this.teams[e.team], n = e.kind, s = t.faction, r = (g) => t.tech.includes(g);
      if (e.type === "building") {
        let beacon=n==="lookout"&&e.done&&lcBeacon(t),extra=(n==="tower"||n==="keep")&&lcPerk(t,"rome",5)?2:0,g = Me[n], T = g.seats || n === "lookout", v = s === "rome" && T ? 1.25 : s === "vale" && g.seats ? 1.2 : 1;
        return { hp: Math.round(g.hp * (r("masonry") ? 1.3 : 1) * v), damage: beacon?7:g.damage || 0, arrows: beacon?1:Iy(e)+extra, range: beacon?6+(r("murderholes")?2:0):g.range ? g.range + (r("murderholes") ? 2 : 0) : 0, protection: (t.age - 1) * 10, armor: (g.seats ? 3 : 1) + (r("masonry") ? 1 : 0), missile: (n === "palisade" ? 2 : g.seats ? 5 : 3) + (r("masonry") ? 2 : 0), interval: 1.8 };
      }
      let o = jo(t, n)?.gains || {}, a = te[n], f = Me[this.get(e.post)?.kind], c = a.role, d = c === "Ranged", u = d || a.mounted && a.range > 2, l = c === "Infantry" || c === "Shock", h = l || a.mounted && !u, p = Math.round(a.hp * (a.mounted && r("barding") ? 1.35 : 1) * (s === "fjord" && c === "Infantry" ? 1.15 : 1) * (s === "france" && c === "Cavalry" && h ? 1.12 : 1)), A = po(this, e), m = !!f && Mn(n), x = (a.damage + (o.damage || 0)) * (e.blessedUntil > this.time ? 1.1 : 1) * (c === "Shock" && s === "fjord" ? 1.2 : 1) * (c === "Siege" && r("siegecraft") ? 1.15 : 1) * (u && !a.gun && r("bodkin") ? 1.3 : 1) * (h && r("steel") ? 1.25 : 1) * (c !== "Worker" && r("standards") ? 1.2 : 1) * (f && d ? f.boost : 1), b = a.range + (o.range || 0) + ((n === "trebuchet" || n === "bombard" && !f) && r("siegecraft") ? 2 : 0) + (s === "vale" && d ? 1 : 0) + (u && !a.gun && r("fletch") ? 1 : 0) + (m ? 6 : f && !Jt(n) ? f.extra + (r("murderholes") ? 2 : 0) : 0), w = a.speed * (s === "dune" && a.mounted ? 1.15 : 1) * (n === "villager" && r("carts") ? 1.3 : 1) * (s === "japan" && l ? 1.1 : 1) * (s === "rome" && c === "Siege" ? 1.2 : 1), y = t.age < 3 ? 1 : s === "japan" && l ? 0.85 : s === "spain" && a.gun ? 0.8 : 1;
      return { hp: p + (o.hp || 0), damage: A ? Math.round(10 + x * 0.3) : x, armor: a.armor + (o.armor || 0) + (c !== "Siege" && r("leather") ? 1 : 0) + ((h || a.mounted) && r("mail") ? 2 : 0), missile: Ag(a) + (o.missile || 0) + (c !== "Siege" && r("leather") ? 1 : 0) + ((h || a.mounted) && r("mail") ? 1 : 0), range: A ? 4 + (r("murderholes") ? 1 : 0) : b, speed: (w+(o.speed||0))*((a.site==="barracks"||a.mounted)&&lcPerk(t,"fjord",4)?1.15:1), interval: A ? 2.2 : (a.interval + (o.interval || 0)) * y, parry: o.parry || 0 };
    }
    structure(e, t, n, s, r = 0, o = false) {
      this.ruins.length && (this.ruins = this.ruins.filter((f) => {
        let c = (f.size + Me[t].size) * 0.5;
        return Math.abs(f.x - n) >= c || Math.abs(f.z - s) >= c;
      }));
      let a = { type: "building", kind: t, team: e.id, id: this.id++, x: n, z: s, rot: r, size: Me[t].size, done: o, progress: o ? 1 : 0, queue: [], seats: [], rally: null, cd: 0.8, hit: -100, original: o };
      return a.max = this.stats(a).hp, a.hp = o ? a.max : a.max * 0.12, this.version++, this.add(a);
    }
    spawn(e, t, n, s) {
      let r = this.nav.open({ x: n, z: s }, e.id);
      if (!r) return null;
      let o = { type: "unit", kind: t, team: e.id, id: this.id++, x: r.x, z: r.z, px: r.x, pz: r.z, angle: e.home.sign < 0 ? Math.PI : 0.32, variant: ((e.loadouts[t] = (e.loadouts[t] || 0) + 1) - 1 + e.id) % 4, walk: 0, order: "idle", target: 0, manual: false, post: 0, action: "idle", cd: 0, hit: -100, load: 0, resource: "", guard: null, route: null, destination: null, focus: 0, work: 0, stuck: 0, again: 0, list: [] };
      return o.max = this.stats(o).hp, o.hp = o.max, o=this.add(o),gwRun("spawned",this,o),o;
    }
    has(e, t) {
      return this.towns[e.id].some((n) => n.kind === t && n.done && n.hp > 0);
    }
    studyDef(e, t) {
      let n = Number(t), s = n ? { ...GA[n], name: Ti[n], age: n - 1, site: "hall", advance: n } : Pi[t];
      return s?.cost ? { ...s, key: String(t), time: Math.round(s.time * (e.faction === "jade" ? n ? 0.9 : 0.75 : 1)) } : null;
    }
    studyIssue(e, t) {
      let n = this.studyDef(e, t);if(n?.advance&&e.lc && n.advance>e.age)return lcIssue(this,e,n.advance);
      return n ? n.advance === 4 && e.age === 3 && !this.towns[e.id].some((b) => b.kind === "keep" && b.done && b.hp > 0) ? "Build a Citadel first" : !n.advance && !es(e.faction, n.key) ? "Unavailable to " + Ht[e.faction].name : (n.advance ? e.age >= n.advance : e.tech.includes(t)) ? "Already discovered" : [e.study, ...e.backlog].some((s) => s?.key === n.key) ? "Already in the queue" : e.age < n.age ? "Requires " + Ti[n.age] : n.requires && !e.tech.includes(n.requires) ? "Research " + Pi[n.requires].name + " first" : this.has(e, n.site) ? e.backlog.length >= 5 ? "Research queue full" : Ac(e, n.cost) ? "" : this.shortfall(e, n.cost) : "Build a " + Me[n.site].name + " first" : "Unknown discovery";
    }
    shortfall(e, t) {
      return "Need " + ai.filter((n) => e.res[n] < t[n]).map((n) => Math.ceil(t[n] - e.res[n]) + " " + n).join(" and ");
    }
    study(e, t, n = false) {
      if(e.lc&&GA[t])return lcStudy(this,e,+t,n);let s = this.studyIssue(e, t);
      if (s) return s;
      let r = this.studyDef(e, t);
      Ws(e, r.cost);
      let o = { key: r.key, auto: n, duration: r.time, left: r.time, cost: r.cost };
      if (!e.study) e.study = o;
      else if (!n && e.study.auto) e.backlog.unshift(e.study), e.study = o;
      else if (n) e.backlog.push(o);
      else {
        let a = e.backlog.findIndex((f) => f.auto);
        e.backlog.splice(a < 0 ? e.backlog.length : a, 0, o);
      }
      return "";
    }
    cancelStudy(e, t) {
      let n = e.study?.key === t, s = n ? e.study : e.backlog.find((r) => r.key === t);
      s && (Ws(e, s.cost, 1), n ? e.study = e.backlog.shift() || null : e.backlog = e.backlog.filter((r) => r !== s), e.avoid.push(t));
    }
    completeStudy(e) {
      let t = this.studyDef(e, e.study.key);
      t.advance ? (e.age = t.advance, e.ageWaves = e.waves, e.totals.advances.push(this.time)) : e.tech.push(t.key), e.study = e.backlog.shift() || null;
      for (let n of [...this.folk[e.id], ...this.towns[e.id]]) {
        let s = this.stats(n).hp;
        n.hp *= s / n.max, n.max = s;
      }
      this.event(t.advance ? "age" : "tech", e.home, t.advance ? "Welcome to the " + t.name : t.name + " discovered", e.id), e.id && t.advance && this.log($t(e) + " reached the " + t.name + ".", "Crown");
    }
    refundRetired(e) {if(e.outpost!=null)return;
      let t = this.teams[e.team], n = VA[t?.faction];
      !n || !e.queue?.some((s) => n.includes(s.kind)) || (e.queue = e.queue.filter((s) => n.includes(s.kind) ? (Ws(t, this.unitCost(t, s.kind), 1), t.reserved = Math.max(0, t.reserved - te[s.kind].pop), t.id || this.log(te[s.kind].name + " retired \xB7 Training refunded.", "Coins", e.x, e.z), false) : true));
    }
    trainIssue(e, t) {if(e?.outpost!=null)return opIssue(this,e,t);
      if (!e || !e.done || e.hp <= 0) return "Complete this building first";
      let n = this.teams[e.team], s = te[t];
      if (!s || s.site !== e.kind) return "Unavailable here";
      if (!lcAllows(n,s)) return "Unavailable to " + Ht[n.faction].name;
      if (lcRequired(n,s)>n.age) return "Requires " + Ti[lcRequired(n,s)];
      if (e.queue.length >= 8) return "Training queue full";
      if (n.pop + n.reserved + s.pop > n.cap) return n.cap === n.limit ? "Population limit reached" : "Build a cottage for more space";
      let r = this.unitCost(n, t);
      return Ac(n, r) ? "" : this.shortfall(n, r);
    }
    trainTime(e, t) {
      let n = te[t], s = e.faction === "jade" && e.age >= 3 && t !== "villager" && this.towns[e.id].filter((a) => a.kind === n.site && a.done && a.hp > 0).length >= 2, r = e.faction === "japan" && n.site === "barracks" || e.faction === "france" && n.site === "stable", o = e.faction === "rome" && e.age >= 3 && n.role === "Infantry";
      return lcSpeed(e,t)*n.time * (this.tech(e, "drill") ? 0.8 : 1) * (s || o ? 0.8 : r ? 0.85 : 1);
    }
    train(e, t, n = false) {if(e?.outpost!=null)return opHire(this,e,t,n);
      let s = this.trainIssue(e, t);
      if (s) return s;
      let r = this.teams[e.team], o=te[t],tags={},a=this.unitCost(r,t,tags),f=this.trainTime(r,t);
      Ws(r, a), r.reserved += o.pop;
      let c = { kind: t, cost: a, duration: f, left: f, auto: n }, d = n ? -1 : e.queue.findIndex((u) => u.auto);
      if(r.lc){Object.assign(c,tags);const speed=lcSpeed(r,t);if(speed!==1)c.lcSpeed=speed} return d >= 0 ? e.queue.splice(d, 0, c) : e.queue.push(c), "";
    }
    cancelTrain(e, t) {
      if (!e?.queue[t]) return;
      let n = this.teams[e.team], s = e.queue.splice(t, 1)[0];
      Ws(n, s.cost, 1), n.reserved -= te[s.kind].pop, e.wait = this.time + 35;
    }
    trade(e, t, n, s = false) {
      return this.has(e, "market") ? !ai.includes(t) || !ai.includes(n) || t === n ? "Select different resources" : e.res[t] < 100 ? "Need 100 " + t : (e.res[t] -= 100, e.res[n] += lcTrade(e), s ? e.id === 0 && this.log("Steward traded 100 " + t + " for " + lcTrade(e) + " " + n + ".", "Coins", e.home.x, e.home.z) : this.event("coin", e.home, "Exchanged 100 " + t + " for " + lcTrade(e) + " " + n + ".", e.id), "") : "Build a Marketplace first";
    }
    unknownSite(e, t) {
      return [e - 1, e].some((n) => [t - 1, t].some((s) => !this.visible[Le(n, s)]));
    }
    placeIssue(e, t, n, s, r = 0, o = false) {
      let a = Me[t];
      if(!a)return "Unavailable";
      const expansion=t==="hall"&&this.get(e.hall)&&o&&this.options.worldSize&&!this.trial
      if(expansion){
        if(e.out||!this.get(e.hall).done||e.age<2||satHall(this,e))return "Satellite unavailable"
        if(!satSite(this,e,{x:n,z:s}))return "Scout a safe satellite site"
      }else if(t==="hall"&&(e.out||this.trial||this.get(e.hall)))return "Only one Town Hall";
      if(t==="hall"&&!e.id){
        for(let x=n-3;x<n+3;x++)for(let z=s-3;z<s+3;z++)
          if(!gi(x,z,this.height)||!this.visible[Le(x,z)])return "Scout this area first"
      }
      if(!expansion&&t==="hall"&&$(e.home,{x:n,z:s})>400&&!wrNearCourt(this,e,n,s))return "Rebuild within 20 tiles of home";
      if (e.age < a.age) return "Requires " + Ti[a.age];if(a.wk){const why=wkIssue(this,e,t,n,s);if(why)return why}
      let f = a.size / 2;
      if (n !== tn(n, a.size) || s !== tn(s, a.size)) return "Off grid";
      if (!Number.isFinite(n + s) || n < f || s < f || n + f > roadW || s + f > this.height) return "Choose open land";
      if(this.camps?.some(c=>Math.hypot(c.x-n,c.z-s)<6+f))return "Keep the frontier approach open";if (!e.id && t === "lookout" && this.unknownSite(n, s)) return o ? "Scout this area first" : "";
      for (let c = n - f - r; c < n + f + r; c++) for (let d = s - f - r; d < s + f + r; d++) {
        if (!gi(c, d, this.height) || this.grid[Le(c, d)] !== 0) return "Choose open land";
        if (this.nav.occ[Le(c, d)]) return "Space is occupied";
        if (e.id === 0 && !this.visible[Le(c, d)]) return "Scout this area first";
      }
      return t === "lookout" && this.units.some((c) => c.hp > 0 && !c.post && c.x >= n - f && c.x < n + f && c.z >= s - f && c.z < s + f) || this.units.some((c) => c.team !== e.id && !c.post && Math.abs(c.x - n) < f && Math.abs(c.z - s) < f) ? "Other troops in the way" : o && this.folk[e.id].some((c) => c.manual && Math.abs(c.x - n) < f && Math.abs(c.z - s) < f) ? "Direct orders in progress" : o && !a.line && this.towns[e.id].some((c) => c.kind === "gate" && yn(c.x - n, c.z - s) < (f + 2) ** 2) ? "Keep the gate clear" : "";
    }
    build(e, t, n, s = [], r = false, o = false) {
      let a = Me[t], f = n[0];
      if (!a || !f || t==="hall"&&n.length!==1) return "Choose a site";
      for (let h of n) {
        let p = this.placeIssue(e, t, h.x, h.z, 0, r);
        if (p) return p;
      }
      if(r&&!e.id&&t!=="hall"&&n.every(p=>Math.max(Math.abs(p.x-e.home.x),Math.abs(p.z-e.home.z))<stTownRange-3)&&!stCitySafe(this,e,n,t))return "Keep the town routes open";
      if(a.lcIndex!=null&&this.lcPermit!==t)return "Use the landmark council"; const quote=a.lcIndex==null?lcCosts(this,e,t,n.length):null;const satellite=t==="hall"&&!!this.get(e.hall)
      let c=satellite?satPrice:quote?quote.total:lcPrice(e,lcAge(a.lcIndex));
      if (!Ac(e, c)) return this.shortfall(e, c);
      let d = s.filter((h) => h.team === e.id && h.hp > 0 && h.kind === "villager");
      if (!d.length) {
        let h = rn(this.workers[e.id], f, (p) => (!r || e.farmTarget == null || !Mo(this, p)) && !p.manual && p.order !== "build" && p.order !== "repair");
        h && (d = [h]);
      }
      if (!d.length) return "Select an available villager";
      if (!e.id && t === "lookout" && n.some((h) => this.unknownSite(h.x, h.z))) {
        if (r || n.length !== 1) return "Choose one Lookout site";
        let h = rn(d, f), p = { x: f.x, z: f.z, rot: f.rot || 0 };
        return o && h.order === "build" && h.manual ? h.list.push(p) : (void(h.rd=undefined),this.idle(h), h.manual = true, h.order = "build", h.survey = p), this.log("Villager scouting Lookout site. Wood due on placement.", "Eye", p.x, p.z), "";
      }
      let u = n.map((h) => ({ ...h, kind: t, team: e.id, type: "building", size: a.size }));
      for (let h of u) this.nav.mark(h);
      try {
        d = d.filter((h) => {
          let p = this.nav.open(h, e.id);
          if (!p) return false;
          let A = this.nav.region(p, e.id);
          return u.every((m) => this.nav.accessible(m, e.id, A));
        });
      } finally {
        for (let h of u) this.nav.mark(h, true);
      }
      if (!d.length) return "No route to the site";
      Ws(e, c);
      let l = n.map((h) => this.structure(e, t, h.x, h.z, h.rot || 0));
      if(t==="keep"&&quote.each===a.cost)l.forEach(b=>{b.keepStonePaid=a.cost.stone});
      if(satellite)l[0].satellite=true;else if(t==="hall")e.hall=l[0].id;if(a.lcIndex!=null)l[0].lcCost={...c};else if(e.lc)l.forEach((b,j)=>{const cost=quote.rows?.[j]||quote.each;if(cost!==a.cost)b.lcCost={...cost}});for (let h of d) {
        if (o && h.order === "build" && h.manual) {
          h.list.push(...l.map((p) => p.id));
          continue;
        }
        this.command(h, "build", l[0], !r), h.list = l.slice(1).map((p) => p.id);
      }
      for (let h of this.units) if (!h.post && !h.climb && !this.nav.pass(h.x, h.z, h.team)) {
        let p = this.nav.open(h, h.team);
        p && (h.x = h.px = p.x, h.z = h.pz = p.z, h.route = null);
      }
      return this.refresh(), this.event("build", l[0], "", e.id), "";
    }
    repairIssue(e, t = this.me) {
      if (!e?.rebuild || e.rebuild <= this.time || e.type !== "site" || this.get(e.id) !== e || t.out) return "This town is already open.";
      let n = false, s = false;
      if (this.nearby(e, Ur, (o) => {
        ms(o) && (this.friendly(t.id, o.team) ? n = true : s = true);
      }), s) return "Clear the enemy from the town circle.";
      if (!n) return "Bring a soldier into the town circle.";
      let r = nc(e);
      return Ac(t, r) ? "" : this.shortfall(t, r);
    }
    repairTown(e, t = this.me) {
      let n = this.repairIssue(e, t);
      return n || (Ws(t, nc(e)), gu(this, e), this.event("complete", e, e.name + " restored. Hold the circle to claim it.", t.id), "");
    }
    installIssue(e, t) {if(e?.outpost!=null)return "Frontier towers keep their original fittings";
      let n = hn[t];
      if (!n || !e?.done || e.hp <= 0 || n.site !== e.kind) return "Choose a completed fort.";
      if (e.upgrade) return "An emplacement is permanent.";
      if (e.install) return "Work is already in progress.";
      let s = this.teams[e.team];
      return s.age < n.age ? "Requires " + Ti[n.age] : Ac(s, n.cost) ? "" : this.shortfall(s, n.cost);
    }
    install(e, t) {
      let n = this.installIssue(e, t);
      if (n) return n;
      let s = hn[t];
      return Ws(this.teams[e.team], s.cost), e.install = { key: t, left: s.time }, this.version++, this.event("build", e, s.name + " commissioned.", e.team), "";
    }
    cancelInstall(e) {
      !e?.install || e.hp <= 0 || (Ws(this.teams[e.team], hn[e.install.key].cost, 1), e.install = null, this.version++);
    }
    raze(e) {
      if (e.kind === "hall" || e.site || e.outpost!=null || e.hp <= 0) return;
      let t = this.teams[e.team];
      const refund=e.lcCost||(e.kind==='keep'?{...Me.keep.cost,stone:e.keepStonePaid??220}:Me[e.kind].cost);
      e.done || Ws(t, lr(refund, 1 - e.progress), 1);
      for (let n of e.queue) Ws(t, n.cost, 1);
      this.destroy(e, null), this.prune();
    }
    postCount(e) {
      return e.seats.length + Ps(this.folk[e.team], (t) => t.order === "post" && t.target === e.id && !t.post ? 1 : 0);
    }
    unpost(e, t = null) {
      let n = 0;
      for (let s of [...e.seats]) {
        let r = this.get(s);
        r && (!t || t === r) && Jo(this, r) && (this.idle(r), r.manual = true, n++);
      }
      for (let s of this.folk[e.team]) (!t || t === s) && s.target === e.id && s.order === "post" && (this.idle(s), s.manual = true, n++);
      return e.blockPost = this.time + 50, n;
    }
    bless(e, t) {
      let n = te[t?.kind];
      if (!n?.damage || n.role === "Siege" || n.role === "Worker" || t.post || t.climb || t.hp <= 0 || !this.friendly(0, t.team)) return "Choose an allied field fighter.";
      if (t.blessedUntil > this.time) return "Already blessed.";
      let s = e.filter((o) => o.kind === "abbot" && !o.team && o.hp > 0 && !o.post && !(o.blessReady > this.time));
      if (!s.length) return "Bless is recharging.";
      let r = rn(s, t, (o) => $(o, t) <= this.stats(o).range ** 2);
      return r ? (r.blessReady = this.time + 12, t.blessedUntil = this.time + 8, "") : "Choose a fighter within 6 tiles.";
    }
    idle(e) {
      if(e.forward&&fbDuty.has(e))fbRelease(e);
      if(cgPosts.has(e))cgRelease(e);
      huntOrders.delete(e)
      if(e.soTurn)void(e.soTurn=undefined);if(e.rxRelief)rlClear(this,e);if(e.rxUntil){void(e.rxUntil=undefined);void(e.rxRider=undefined)}if(e.rxStep)void(e.rxStep=undefined);if(e.mxAt)void(e.mxAt=undefined);e.forward && void(e.forward=undefined), e.survey && (e.survey = null), e.patient && (e.patient = 0), e.swing && !e.swing.spent && (e.swing = null), e.door = 0, e.freeSince = this.time, e.parked = false, e.kind === "trebuchet" && (e.battery = 0, e.depart = null, e.preferred = 0, e.checkFort = 0), e.barrage = null, e.escort && (e.escort = null), (e.pursuit || e.resumeUntil) && (e.pursuit = null, e.resumeUntil = 0), e.tactic = "", e.approach = null, e.evade = null, e.detour = null, e.retryDetour = 0, e.lastStep = null, e.jam = 0, e.band = 0, e.steady = 0, e.atSlot = false, e.forming = false, e.deploy = false, e.facing = null, e.homeGuard = false, e.onWatch = false, e.mission = 0, e.regroup = false, e.breakthrough = false, e.raidUntil = 0, e.aidUntil = 0, e.breach = 0, e.pace = 0, e.order = e.post ? "posted" : "idle", e.target = 0, e.destination = null, e.route = null, e.focus = 0, e.action = "idle", e.list = [], e.guard = null, e.stuck = 0, e.again = 0, e.delay = 0;
    }
    command(e, t, n = null, s = true) {if(wrCart(e?.kind))return false;
      if(stBuilderReassignBlocked(this,e,t,n,s)){this.stTrace?.("builder-site-hold",n.id,n.kind);return false;}
      if (!e || e.hp <= 0 || e.type !== "unit" || !s && (e.manual || e.climb) || t === "attack" && (!n || !this.hostile(e.team, n.team) || n.hp <= 0) || (t === "build" || t === "repair") && n?.team !== e.team || t === "gather" && !this.validResource(this.teams[e.team], n)) return false;
      let r;
      if(t==="post"&&sbCarrier(n)){
        if(!s||!sbReady(this,e,n,true)||!sbReach(this,e,n)&&!sbDock(this,e,n))return false;
        if(e.cvFlag)void(e.cvFlag=undefined);
        this.idle(e);e.manual=true;e.squad="";e.order="post";e.target=n.id;return true;
      }
      if(t==="attack"&&sbHost(this,e)&&!sbRanged(e))return false;
      if(t==="post"&&n?.minePost&&e.kind==="villager"&&(!this.camps[n.outpost].ore||this.camps[n.outpost].contested))return false;if (t === "post" && (e.post || n?.team !== e.team || !dr(this, n, e.kind, e) || !s && this.postCount(n) >= Dr(this.teams[e.team], n) || (r = Yn(this, n, e), !r)) || t === "gather" && n?.kind === "farm" && Ps(this.workers[e.team], (f) => f !== e && f.order === "gather" && f.target === n.id ? 1 : 0) >= lcFarm(this.teams[e.team]) || ["build", "repair", "gather"].includes(t) && e.kind !== "villager") return false;
      if (e.attackPlan && (!s || !["move", "march"].includes(t)) && (e.attackPlan = ""), e.climb) {
        if (t === "attack" && e.climb.fort === n.id && !e.climb.out) return e.manual = s, true;
        e.climb.out = true;
      }
      if(s&&e.cvFlag)void(e.cvFlag=undefined);if(s&&e.lg)e.lg=0;
      const stSlot=e.team===0?stKnownState.get(this.me)?.body?.members.get(e.id):null;
      if(stSlot)delete stSlot.arrivedAt;
      if(t==="release")void(e.rd=undefined);if (t === "release") return e.manual = false, e.gallery || this.idle(e), true;
      if (e.post && t === "attack") return this.get(e.post)?.site && Jt(e.kind) || !n || n.team === e.team || n.post || Vt(e, n) > Dn(e, n, this.stats(e).range) ? false : (ec(e, false), e.swing && !e.swing.spent && e.swing.to !== n.id && (e.swing = null), e.focus = n.id, e.tactic = "focus", e.barrage = null, e.order = "posted", e.manual = s, true);
      if (e.post) {
        if (t === "hold") ec(e, false);
        else if (!Jo(this, e)) return false;
      }
      (s || t === "post") && (e.squad = "");
      let o = e.order === "hold" ? e.steady : 0, a = !s && t === "guard" && e.guard && e.swing;
      if(s&&e.rd)void(e.rd=undefined);if (this.idle(e), a && (e.swing = a), e.manual = s, t === "hold") return e.steady = o, e.order = e.post ? "posted" : "hold", true;
      if (["move", "march", "guard"].includes(t)) {
        let f = this.nav.open(n, e.team, 14);
        if (!f) return false;
        e.destination = this.nav.footing(f, e.team, Nt(e.kind)), e.guard = t === "guard" ? e.destination : null, e.setup > 0 && t !== "move" && $(e, e.destination) > 0.16 && (e.depart = { x: e.x, z: e.z });
      } else n && (e.target = n.id, t === "gather" && (e.resource = n.kind === "farm" ? "food" : n.kind, e.returning = e.load > 0));
      return r && (e.door = r.at(-1)), e.order = t, true;
    }
    formation(e, t, n = "move", s = true, r = {}) {
      return Xf(this, e, t, n, s, r);
    }
    attackGroup(e, t, n = "block", s = true, r = "", o = 0) {
      let a = e.filter((c) => !c.post && c.hp > 0 && (s || !c.manual)), f = 0;
      for (let c of e) c.post && this.command(c, "attack", t, s) && (c.tactic = r || "focus", f++);
      if (a.length >= 2 && Vt(Mi(a), t) > 6) {
        let c = Xf(this, a, t, "attack", s, { shape: n, victim: t, tactic: r, mission: o });
        if (c) return Kf(this, a, t), f + c.slots.length;
      }
      for (let c of a) this.command(c, "attack", t, s) && (c.mission = o, c.tactic = r, f++);
      return Kf(this, a, t), f;
    }
    assault(e, t, n = true, s = this.targetFor(e)) {
      if(!n&&this.options.road&&t.length>36)return rdColumns(this,e,t,s);let r = this.get(s?.hall);
      if(!s||s.out||!this.hostile(e.id,s.id))return false;
      if(!r&&this.options.worldSize){
        const refuge=satHall(this,s)
        if(refuge&&satView(this,e).sees(refuge))r=refuge
      }
      const lead=!n&&rvLeads(this,e);if(!r||!s.wkNow&&(lead?!rvKnown(this,e,r.id):!e.id&&!this.seen(r))){
        const group=t.filter(u=>u.team===e.id&&u.hp>0&&!u.post&&(n||!u.manual))
        if(!group.length)return false
        const sent=this.formation(group,s.home,"march",n,!e.id&&!n&&!lead&&e.orders.army&&e.policy.army==="campaign"?{tactic:"scoutedMarch"}:{})
        if(!e.id&&!n&&s.stBlindStage&&((sent?.slots.length??0)<9)){
          for(const slot of sent?.slots||[]){const u=this.get(slot.id);if(u&&svMarch(u))this.idle(u);}
          return false;
        }
        return !!sent?.slots.length
      }
      const steward=!n&&!e.id&&!lead&&e.orders.army&&e.policy.army==="campaign";
      let o = t.filter((m) => m.team === e.id && m.hp > 0 && !m.post && (n || !m.manual));
      if(steward){
        const routes=new Map();
        o=o.filter(u=>{
          const region=this.nav.region(u,0);
          if(!region)return true;
          if(!routes.has(region))routes.set(region,this.nav.accessible(r,0,region)||!!this.nav.route(u,r,1.25,0,true,null,0));
          if(routes.get(region))return true;
          const reach=this.stats(u).range;
          return mxSiege(u)&&reach>2&&!!this.nav.route(u,r,reach,0,true,null,Nt(u.kind));
        });
        if(!o.length)return false;
      }
      let a = o.filter((m) => Hi(m) === "horse"), c = o.length >= 8 && a.length >= 2 && (n || e.waves % 3 !== 1) ? $f(this, a, Mi(o), r, n, null, r.id) : [], d = o.filter((m) => ["ram", "trebuchet", "bombard"].includes(m.kind)), u = !n && !lead && e.age === 4 && e.waves >= 4 && o.length >= 12, l = u ? o.filter((m) => {
        let x = te[m.kind];
        return !c.includes(m) && !d.includes(m) && x.damage && !x.aura && !x.heal && !x.cover;
      }).sort((m, x) => x.hp + te[x.kind].damage * 3 - m.hp - te[m.kind].damage * 3).slice(0, Math.ceil(o.length * (e.waves % 3 === 0 ? 0.26 : e.waves >= 8 ? 0.69 : 0.51))) : [], h = /* @__PURE__ */ new Set([...d, ...l]), p = o.filter((m) => !h.has(m) && !c.includes(m));
      !n && d.length && (l.length && Vt(Mi(o), r) > 72 && p.push(...l), p.length && Vt(Mi(p), r) > 28 && p.push(...d));
      if(!n&&!e.id){
        for(const infantry of l){h.delete(infantry);if(!p.includes(infantry))p.push(infantry)}
      }
      let A = this.formation(p, s.home, "march", n, { shape: "block", tactic: "screen", mission: r.id });
      _f(this, c, A);
      const committed=steward?new Set(c):null;
      if(committed)for(const slot of A?.slots||[])committed.add(this.get(slot.id));
      for (let m of h) {
        const sent=A&&m.band===A.id?(m.order="attack",m.target=r.id,true):this.command(m,"attack",r,n);
        if(!steward||sent){m.tactic=te[m.kind].role==="Siege"?"breach":"assault";committed?.add(m);}
      }
      Kf(this, [...h], r);
      for (let m of (committed||o)) m.mission = r.id, m.breakthrough = u && h.has(m), !n && m.order === "march" && (m.pace = d.length ? 1.4 : 2);
      return committed?committed.size>0:o.length>0;
    }
    gatherForce(e, t, n, s) {if(!this.get(n.hall))return this.assault(e,t,false,n);
      let r = Math.sqrt($(e.home, s)) / 0.98 + 25;
      e.expedition = { target: n.id, hall: n.hall, point: s, deadline: this.time + r }, this.formation(t, s, "march", false, { forts: this.sidePlans[e.alliance].forts });
      for (let o of t) o.manual || o.order !== "march" || (o.regroup = true, o.mission = n.hall, o.pace = 1.31);
    }
    arrive(e) {
      stKnownMarkArrival(this,e);
      let t = e.deploy, n = e.steady;
      if (e.facing != null && (e.angle = e.facing), !e.regroup) {
        this.idle(e), t && (e.order = "hold", e.parked = e.shape !== "turtle", e.steady = n);
        return;
      }
      e.order = "hold", e.band = 0, e.atSlot = false, e.destination = null, e.route = null;
    }
    follow(e, t, n = false) {
      if(e.team===0&&!e.manual&&duelFollow(this,e))return;
      let s = this.guides.get(e.id);
      if (s) {
        this.move(e, s, 0.017, n, true);
        return;
      }
      if (e.onWatch && e.guard && !e.manual && this.ticks % 20 === e.id % 20 && !this.nav.watchSpace(e.guard, e.team)) {
        let r = false;
        this.nearby(e, 2, (o) => {
          o !== e && (o.delay >= 3 || o.jam) && this.friendly(e.team, o.team) && (r = true);
        }), r && ic(this, e, true);
      }
      if (!(e.atSlot && $(e, e.destination) < 0.016) && (e.atSlot = false, !!this.move(e, e.destination, e.band ? 0.055 : t, n))) {
        if (e.facing != null && (e.angle = e.facing), e.guard) {
          e.onWatch = true, e.depart && (e.depart = null), e.band = 0;
          return;
        }
        e.band ? e.atSlot = true : this.arrive(e);
      }
    }
    assemble(e) {
      let t = e.expedition, n = this.armies[e.id].filter((c) => c.regroup && c.mission === t.hall && !c.manual && c.hp > 0);
      if (!n.length || !this.get(t.hall)) {
        e.expedition = null;
        return;
      }
      let s = n.filter((c) => $(c, t.point) < 49);
      !t.arrived && s.length >= n.length * 0.4 && (t.arrived = this.time);
      let r = n.filter((c) => te[c.kind].role === "Siege"), o = r.some((c) => $(c, t.point) > 92), a = this.get(t.hall);
      r.filter((c) => c.kind === "trebuchet" && Vt(c, a) <= this.stats(c).range + 0.22).length < (e.waves >= 4 ? 1 : 2) && this.time < t.deadline && !(t.arrived && this.time - t.arrived > 18) && (s.length < n.length * 0.73 || o) || (this.assault(e, n, false, Me[a.kind].wk&&wkAim(this,e)||this.teams[t.target]), e.expedition = null);
    }
    postArchers(e, t, n = true) {
      if (!e?.done || !Me[e.kind]?.seats) return 0;
      let s = 0;
      for (let r of [...t].filter((o) => Gs(o.kind, e) && !o.post && o.team === e.team && !(o.order === "post" && o.target === e.id)).sort((o, a) => $(o, e) - $(a, e))) this.command(r, "post", e, n) && s++;
      return s;
    }
    step() {if(roadW!==roadWidth(this.options))roadUse(roadWidth(this.options));
      if (this.winner === null) {
        for (this.ticks++, this.time = this.ticks * Wt; this.fallen[0] && this.time - this.fallen[0].at >= gc; ) this.fallen.shift();
        for (; this.ruins[0] && this.time - this.ruins[0].at >= xc; ) this.ruins.shift();
        this.ticks % 5 === 0 && (rg(this), this.refresh(), this.sight());if(this.camps&&this.ticks%10===0)rdStep(this);gwRun("tick",this);if(this.ticks%10===0)gwRun("second",this);
        if(this.ticks%10===5&&!this.me.out&&this.me.orders.army&&this.me.policy.army!=="muster"&&this.armies[0].some(huntFree))
          huntStage(this,null,this.armies[0])
        if(this.me.fob&&this.ticks%5===0)fbPulse(this);
        if(this.ticks%5===0&&cgCalls.has(this))cgDispatch(this);
        if(this.ticks%10===6&&this.me.cvFlags)cvFlagStep(this);
        for (let e of this.teams) if (!e.out) {
          if (e.study && (e.study.left -= Wt, e.study.left < 1e-6 && this.completeStudy(e)), this.ticks % 50 === 0) {
            let t = Ps(this.towns[e.id], (n) => n.kind === "market" && n.done ? 1 : 0);
            if(!this.sites.length&&lcPerk(e,"vale",4))this.credit(e,"gold",6);if (t && this.credit(e, "gold", t * 3), e.tech.includes("charter")) for (let n of ai) this.credit(e, n, 9);
          }
          if (this.ticks % 10 === 0 && !this.trial) {
            let t = (e.rations || 0) + Os(e, this.workers[e.id].length);
            e.res.food = Math.max(0, e.res.food - Math.floor(t / 60)), e.rations = t % 60;
          }
          if ((this.ticks + e.id * 3) % 10 === 0) {
            for (; e.ledger.length && e.ledger[0].at <= this.time - 30; ) e.ledger.shift();
            e.income = Se();
            for (let t of e.ledger) e.income[t.key] += t.qty * 2;
            e.expedition && this.assemble(e),lcTick(this,e), ia(this, e);
          }
        }
        cvCampaignPace(this);duelTick(this);this.engaged.clear();
        for (let e of this.units) !e.focus || e.post || e.climb || e.hp <= 0 || te[e.kind].range > 2 || this.engaged.set(e.focus, (this.engaged.get(e.focus) || 0) + 1);
        this.incoming.clear();
        for (let e of this.projectiles) e.field && this.incoming.set(e.to, (this.incoming.get(e.to) || 0) + e.damage);
        for (let e of this.buildings) e.hp > 0 && e.done && this.runBuilding(e);
        this.crowd.begin(this), this.ticks % 5 === 0 && ug(this), ig(this, Wt);
        for (let e of this.units) e.hp > 0 && this.runUnit(e);
        if (this.ticks % 10 === 0) for (let e of this.units) e.vrk >= 2 && !(e.hungry >= 45) && e.hp > 0 && e.hp < e.max && (e.hp = Math.min(e.max, e.hp + e.max * (this.time - e.hit > 5 ? 0.015 : 4e-3)));
        this.crowd.finish(this), jg(this, Wt), this.dirty && this.prune(), this.trial?.update(this);
      }
    }
    credit(e, t, n) {
      e.res[t] += n, e.totals.gathered += n, e.ledger.push({ at: this.time, key: t, qty: n });
    }
    runBuilding(e) {if(e.outpost!=null&&(e.team<0||!e.queue.length||this.camps[e.outpost].contested))return;
      e.queue.length && this.refundRetired(e);
      let t = this.teams[e.team], n = Me[e.kind], s = e.queue[0];
      if(s&&t.lc&&!s.contract){const speed=lcSpeed(t,s.kind);if((s.lcSpeed||1)!==speed){s.left*=speed/(s.lcSpeed||1);s.duration*=speed/(s.lcSpeed||1);s.lcSpeed=speed}} if (s && t.pop + te[s.kind].pop <= t.cap && (s.left -= Wt, s.left <= 1e-5)) {
        let r = e.rot === 2 ? -1 : 1, o = this.nav.open(e.satellite?{x:e.x,z:e.z+r*3.55}:{ x: t.home.x, z: t.home.z + t.home.sign * 3.55 }, e.team), a = o && this.nav.region(o, e.team), f = this.nav.open({ x: e.x, z: e.z + r * (e.size / 2 + 0.54) }, e.team, 5, (c) => e.outpost!=null?!this.units.some(u=>u.hp>0&&!u.post&&$(u,c)<.65):this.nav.region(c, e.team) === a);
        if (f) {
          let c = this.spawn(t, s.kind, f.x, f.z);
          if(!s.contract)lcRecruit(this,t,e,c);else c.companyHire=e.id;if (s.squad && (c.squad = s.squad), !t.id && !s.auto && !e.rally && c.kind !== "villager" && (c.manual = true, c.freeSince = this.time), t.totals.trained++, e.queue.shift(), this.refresh(), e.rally) {
            let d = this.get(e.rally.id);
            s.kind === "villager" && d && (d.type === "node" || d.kind === "farm") ? this.command(c, "gather", d, true) : this.command(c, s.kind === "villager" ? "move" : "march", e.rally, true);
          }
          this.event("train", e, "", e.team);
        }
      }
      if(e.outpost!=null){if(s&&s.left<0)s.left=0;return}if (e.kind === "abbey" && this.ticks % 10 === 0 && this.nearby(e, 6, (r) => {
        this.friendly(t.id, r.team) && (r.hp = Math.min(r.hp + 5, r.max));
      }), e.install && (e.install.left -= Wt) < 1e-6 && (e.upgrade = e.install.key, e.install = null, this.version++, this.event("complete", e, hn[e.upgrade].name + " ready.", e.team)), n.damage || e.kind==="lookout"&&lcBeacon(t)) {
        if (us(this, e)) return;
        e.cd -= Wt;
        let r = hn[e.upgrade];
        if (r?.range && (e.emplacementCD = (e.emplacementCD || 0) - Wt), this.ticks % 4 !== e.id % 4) return;
        if (e.cd <= 0) {
          let o = this.stats(e);
          for (let a = 0; a < o.arrows; a++) {
            let f = this.findTarget(e, o.range, false);
            if (!f) break;
            this.strike(e, f, o, a), a || (e.aim = Math.atan2(f.x - e.x, f.z - e.z));
          }
        }
        if (r?.range && e.emplacementCD <= 0) {
          let o = this.findTarget(e, cvEmplacementRange(t,e.upgrade), false);
          o && (e.aim = Math.atan2(o.x - e.x, o.z - e.z), e.emplacementCD = r.interval, this.strike(e, o, r, -1));
        }
      }
    }
    move(e, t, n, s = false, r = false) {
      if (Vt(e, t) <= n + 1e-3) return e.detour = null, e.route = null, e.stuck = 0, true;
      if (!bo(e, false, Wt) || e.again > this.time) return false;
      r && $(e, t) < 9 && this.nav.wide(e, t, e.team, Nt(e.kind)) && (e.route = [t], e.goalX = t.x, e.goalZ = t.z);
      let o = t === e.destination ? 1e-4 : 1;
      if (e.route?.length && yn(t.x - e.goalX, t.z - e.goalZ) > o && (e.route = null), !e.route?.length && moQueue(this, e)) return false;
      if (!e.route?.length && (e.route = this.nav.route(e, t, n, e.team, s, e.regroup && !e.focus ? this.sidePlans[this.teams[e.team].alliance].forts : null, Nt(e.kind), Nt(e.kind) >= 0.4 && $(e, t) > 16), e.goalX = t.x, e.goalZ = t.z, !e.route?.length)) return e.stuck++, e.again = this.time + 1.5, e.stuck === 2 && e.manual && e.team === 0 && !e.lg && this.event("error", e, "Route blocked. Check the nearest gate."), false;
      let a = e.route;
      if (a[0].block) {
        let g = this.get(a[0].block);
        return g?.hp > 0 && (e.focus = g.id, e.breach = g.id), e.route = null, false;
      }
      for (; a.length >= 2 && !a[1].block && this.nav.wide(e, a[1], e.team, Nt(e.kind)) && (!e.regroup || yn(a[1].x - e.x, a[1].z - e.z) < 8); ) a.shift();
      if (e.detour && (this.time > e.untilDetour || !this.nav.fits(e.detour[0].x, e.detour[0].z, e.team, Nt(e.kind))) && (e.detour = null), (!e.lastStep || this.ticks - e.lastStep.tick >= 14) && (e.jam = e.lastStep && this.ticks - e.lastStep.tick <= 16 && $(e, e.lastStep) < 0.19 ? (e.jam || 0) + 1 : 0, e.lastStep = { x: e.x, z: e.z, tick: this.ticks }), e.detour && !r && (e.detour[0].fight ? e.delay >= 6 || e.jam && e.delay >= 2 : e.delay > 9 && e.jam) && this.time > e.retryDetour && (e.detour = null), !e.detour && (e.delay >= 4 || e.jam && !r) && !(e.retryDetour > this.time)) {
        let g = s && t.type && te[e.kind].range < 2 && Vt(e, t) < 4.5;
        e.retryDetour = this.time + (g ? 1.8 : 2.5), e.detour = g && this.crowd.opening(this, e, t) || !g && (e.jam || e.delay > 7) && this.crowd.bypass(this, e, t, n) || this.crowd.detour(this, e, a[0]), e.untilDetour = this.time + (e.detour?.[0]?.fight ? 11 : Math.max(5, (e.detour?.length || 0) * 1.55));
      }
      let f = e.detour?.[0] || a[0], c = f.x - e.x, d = f.z - e.z, u = Math.hypot(c, d), l = this.stats(e).speed, h = c / (u || 1), p = d / (u || 1), A = (e.pace && (!e.manual || e.tactic === "flank") && !e.focus ? Math.min(l, e.pace) : l) * Wt, m = te[e.kind], x = m.role === "Siege" ? 0.32 : m.mounted ? 0.38 : 0.58, b = Math.max(0, (e.vx || 0) * h + (e.vz || 0) * p), w = !e.band && !r && !e.detour && a.length === 1 && !t.type && u < A * 1.65, y = Math.min(u, A, e.band ? A : b + l * Wt * x, w ? Math.max(A * 0.4, u * 0.65) : A);
      return y > 1e-4 && (this.crowd.steer(e, h, p, y, u, t), e.angle = Math.atan2(c, d), e.action = e.load > 0 ? "carry" : "walk", e.delay = (e.vx || 0) * h + (e.vz || 0) * p < y * 0.27 ? (e.delay || 0) + 1 : 0), e.detour ? yn(f.x - e.x, f.z - e.z) < (f.fight ? 0.245 : 0.07) ** 2 && (f.yield && (e.again = this.time + 1.25), e.detour.shift(), e.detour.length || (e.detour = null, e.route = null)) : yn(f.x - e.x, f.z - e.z) < 0.016 ** 2 && a.shift(), (e.delay > 0 && e.delay % 7 === 0 || !this.nav.pass(f.x, f.z, e.team)) && (e.route = null), e.stuck = 0, Vt(e, t) <= n + 1e-3;
    }
    validResource(e, t) {
      return t && (t.type === "node" ? t.amount > 0 : t.kind === "farm" && t.team === e.id && t.done && t.hp > 0);
    }
    resource(e, t, n, s = 0) {
      let r = this.nav.region(n, e.id);
      if (!r) return null;
      let o = null, a = 1 / 0;
      const depot=this.options.worldSize&&e.orders.economy&&!n.manual&&satHall(this,e);const mills=!e.id&&e.orders.economy&&t==='food'&&!n.manual?this.towns[e.id].filter(b=>b.kind==='mill'&&b.done&&b.hp>0&&this.nav.accessible(b,e.id,r)):[];
      for (let f of this.byRes[t]) {
        if (f.id === s || !this.validResource(e, f)) continue;
        let c = f.kind === "farm", d = !e.id && e.orders.economy && e.farmTarget != null && t === "food" && !n.manual;
        if (d && !c && !uc(this, e, f, n)) continue;
        const returnWalk=depot?.done&&$(n,depot)<225?$(f,depot):c?mills.reduce((best,m)=>{const near=$(f,m);return near<=49?Math.min(best,near):best;},$(f,e.home)):$(f,e.home);
        let u = (d && !c ? -1e3 : 0) + $(n, f) * 0.68 + returnWalk * 0.32 - (c ? 12 : 0);
        if (u >= a) continue;
        let l = 0;
        for (let h of this.workers[e.id]) h.order === "gather" && h.target === f.id && l++;
        if(c&&l>=lcFarm(e)||d&&!c&&l>=3)continue;
        u+=l*(c?1.6:11);
        if(u>=a||!this.nav.accessible(f,e.id,r))continue;
        if(!n.manual&&stWorkRisk(this,e,f)){this.stTrace?.("work-risk",t,f.x,f.z);continue;}
        o=f;a=u;
      }
      return o;
    }
    gather(e, t) {
      let n = this.get(e.target);
      if (e.returning || e.load > 0 && (!this.validResource(t, n) || e.cargo !== e.resource)) {
        let c = this.nav.region(e, t.id), d = rn(this.towns[e.team], e, (l) => l.hp > 0 && l.done && (l.site || Me[l.kind].store?.includes(e.cargo)) && this.nav.accessible(l, t.id, c));
        if (!d) {
          this.idle(e);
          return;
        }
        let u = e.delay >= 10 || e.jam >= 2 ? 1.14 : 0.77;
        this.move(e, d, u) && (lcDelivery(this,t,e),this.credit(t, e.cargo, e.load), this.event("deposit", { x: e.x, z: e.z, id: e.id }, "", e.team), e.load = 0, e.cargo = "", e.returning = false, e.work = 0);
        return;
      }
      if (!this.validResource(t, n) || e.stuck > 1) {
        if (n = this.resource(t, e.resource, e, e.target), e.route = null, e.stuck = 0, e.again = 0, !n) {
          this.idle(e);
          return;
        }
        e.target = n.id;
      }
      let s = n.kind === "farm", r = s ? { x: n.x + (e.id % 3 - 1) * 0.78, z: n.z + (e.id % 4 - 1.5) * 0.54 } : n;
      const work=s?null:cvWorkSpot(this,e,n);
      if (!this.move(e,work||r,work?Math.min(.19,.739-Vt(work,n)):s?0.31:0.74)) return;
      e.angle = Math.atan2(n.x - e.x, n.z - e.z), e.action = "gather";
      let o = e.resource, a = (c) => t.tech.includes(c), f = o === "food" ? 1.74 : o === "wood" ? 1.7 : 1.46;
      s && (this.towns[e.team].some((c) => c.done && c.kind === "mill" && $(n, c) <= 49) && (f *= 1.25), t.faction === "vale" && (f *= 1.15)), (o === "wood" && t.faction === "fjord" || o === "gold" && t.faction === "dune") && (f *= 1.3), o === "gold" && t.faction === "spain" && (f *= 1.15), t.faction === "japan" && o === "food" && !s && (f *= 1.25), t.faction === "rome" && (f *= 0.88), a(o === "wood" ? "axes" : o === "food" ? "plow" : "quarry") && (f *= 1.35), e.work += f * Wt, e.work >= 1 && (e.work--, e.load++, e.cargo = o, e.load % 5 === 1 && this.event(o === "wood" ? "wood" : o === "food" ? "rustle" : "stone", e, "", e.team), !s && (n.amount=Math.max(0,n.amount-(o==="food"&&lcPerk(t,"vale",0)?.5:1))) <= 0 && (this.nav.mark(n, true), this.objects.delete(n.id), this.dirty = true, this.version++), (e.load >= (a("baskets") ? 18 : 12) || !s && n.amount <= 0) && (e.returning = true));
    }
    repairCost(e) {
      let t = Yu(e), n = Se();
      for (let s of cd) n[s] = Math.max(0, Math.ceil(t[s] * 0.5 * (1 - e.hp / e.max) - 1e-8));
      return n;
    }
    missingMaterial(e) {
      let t = Yu(e), n = this.teams[e.team].res;
      return cd.find((s) => t[s] && n[s] < 1e-8);
    }
    construct(e, t) {
      if (e.survey) return Pg(this, e);
      let n = this.get(e.target);
      if (!n || n.team !== t.id || n.hp <= 0 || n.done && n.hp >= n.max - 0.01) {
        for (; e.list.length; ) {
          let r = e.list.shift();
          if (r && typeof r == "object" && !e.team) {
            e.target = 0, e.survey = r, e.route = null;
            return;
          }
          let o = this.get(r);
          if (o && !o.done) {
            e.target = o.id, e.route = null;
            return;
          }
        }
        this.idle(e), e.manual = false;
        return;
      }
      if (!this.move(e, n, 0.84)) return;
      e.action = "build", e.angle = Math.atan2(n.x - e.x, n.z - e.z);
      let s = (t.faction === "jade" ? 1.2 : 1) * (t.tech.includes("guilds") ? 1.5 : 1) * Wt;
      if(Me[n.kind].wk&&!n.done&&n.kind!=="battery")return wkRaise(this,e,t,n,s);if(n.wkBurn>this.time){e.action="idle";return}
      if (n.done) {
        let r = n.kind === "hall" ? this.time - n.hit < 15 ? 2 : 8 : this.time - n.hit < 12 ? 6 : 24, o = this.missingMaterial(n);
        if (o) {
          e.action = "idle", e.manual ? (n.repairNotice == null || this.time - n.repairNotice > 30) && (this.event("error", n, Me[n.kind].name + " repairs paused. Waiting for " + o + ".", t.id), n.repairNotice = this.time) : this.idle(e);
          return;
        }
        let a = Yu(n), f = Math.min(n.max - n.hp, s * r);
        for (let c of cd) a[c] && (f = Math.min(f, 2 * n.max * t.res[c] / a[c]));
        for (let c of cd) if (a[c]) {
          let d = Math.max(0, t.res[c] - f * a[c] / (2 * n.max));
          t.res[c] = Math.abs(d - Math.round(d)) < 1e-8 ? Math.round(d) : d;
        }
        n.hp = Math.min(n.max, n.hp + f);
      } else {
        let r = 1;
        if (n.kind === "keep") {
          n.workTick !== this.ticks && (n.workTick = this.ticks, n.builders = 0);
          let a = n.builders++;
          r = a === 0 ? 1 : a < 4 ? 0.35 : 0;
        }
        let o = s * r / Me[n.kind].time;
        n.progress = Math.min(1, n.progress + o), n.hp = Math.min(n.max, n.hp + o * n.max * 0.88), n.progress >= 0.99999 && (n.done = true, n.progress = 1, lcFinish(this,t,n), t.totals.built++, this.version++, this.refresh(), this.event("complete", n, Me[n.kind].line ? "" : Me[n.kind].name + " completed", t.id));
      }
    }
    beginStrike(e, t, n = false) {
      let s = Ko(e) ? 0.2 : po(this, e) ? 0.4 : ja(e.kind);
      e.swing = { at: this.time, delay: s, to: t?.id || 0, mobile: n, spent: false };
    }
    resolveSwing(e) {
      let t = e.swing, n = this.time - t.at;
      if (t.spent) return n >= t.delay / zi && (e.swing = null), false;
      let s = t.to ? this.get(t.to) : e.barrage;
      if (!s || (e.forward || Fr(this, e) || stKnownOwned(this,e)) && !this.seen(s) || e.order === "hold" && te[e.kind].range > 2 && !Iu(this, e, s, this.stats(e).range) || s.post || s.climb && this.stats(e).range <= 2 || !e.manual && te[e.kind].role === "Siege" && _o(this, e, s) || t.to && (s.hp <= 0 || !this.hostile(e.team, s.team))) return e.swing = null, false;
      if (t.mobile || (e.action = "attack", e.angle = Math.atan2(s.x - e.x, s.z - e.z)), n + 1e-7 < t.delay) return !t.mobile;
      t.spent = true;
      let r = this.stats(e);
      if (t.to) {
        let o = Dn(e, s, r.range) + (r.range > 2 ? 0.55 : 0.16);
        Vt(e, s) <= o ? (t.mobile && (r.damage *= 0.75), this.strike(e, s, r)) : (e.momentum = 0, e.cd = r.interval * 0.68, this.event("miss", s, "", e.team));
      } else {
        let o = te[e.kind], a = { id: ++this.shotId, team: e.team, from: e.id, to: 0, damage: 0, splash: o.splash, x: e.x, z: e.z, tx: s.x, tz: s.z, high: e.post ? mxDeck(this.get(e.post)) + 0.65 : 0.65, ty: 0.05, big: true, power: r.damage * 0.8, volley: !!o.volley };
        Zu(this, a, s, Wt), e.cd = r.interval, this.event("siege", e, "", e.team);
      }
      return e.cd = Math.max(0.1, e.cd - t.delay), !t.mobile;
    }
    runUnit(e) {
      const carrier=sbHost(this,e);if(carrier)return sbRide(this,e,carrier);
      if(e.kind==="guildCart")return opDrive(this,e);if(e.post&&e.kind==="villager"){e.action="gather";return}if(e.kind==="villager"&&e.rd&&e.order!=="post")void(e.rd=undefined); if(e.sentry!=null&&$(e,this.camps[e.sentry])>81&&e.order!=="move")this.command(e,"move",this.camps[e.sentry],true);if(e.sentry!=null&&e.order==="idle")this.command(e,"guard",this.camps[e.sentry],true);
      jA(e, this.time), e.px = e.x, e.pz = e.z, e.action = "idle", e.cd = Math.max(0, e.cd - Wt);if(gwHooks.unit&&gwAsk("unit",this,e))return;
      let t = this.teams[e.team];
      if(e.kind==="trebuchet"&&huntShots.has(e)&&(e.setup!==1||!huntVisible(this,e)||huntShots.get(e).until<=this.time))huntShots.delete(e)
      if (e.kind === "trebuchet" && (e.setting = 0, e.battery && !bo(e, e.battery > 0, Wt) || e.battery === -1)) return;
      if (e.post && !e.gallery && !e.manual && this.ticks % 10 === e.id % 10 && Dr(t, this.get(e.post)) === 0 && Jo(this, e), e.gallery) return ZA(this, e, Wt);
      if(!e.team&&!e.manual&&e.order==="attack"&&!e.mission&&(huntOrders.has(e)||e.squad?.startsWith("relief"))&&huntOrder(this,e))return;
      if ((e.climb || e.post) && Rg(this, e, Wt) || e.swing && this.resolveSwing(e)) return;
      if(e.forward&&fbDuty.has(e)&&fbRespond(this,e))return;
      if(!e.team&&cgPosts.has(e)&&cgRelieve(this,e))return;
      if(e.team===0&&!e.manual&&e.mission){cvLostSight(this,e);duelForget(this,e);if(!this.get(e.mission)&&e.stuck<3)duelHandOff(this,e);}
      e.stuck >= 3 && !e.manual && e.order !== "gather" && this.idle(e), e.mission && !this.get(e.mission) && this.idle(e), e.raidUntil && (e.raidUntil < this.time || e.hp < e.max * 0.35) && !e.manual && this.command(e, "move", t.home, false);
      if(e.team===0&&!e.manual&&!e.post&&!e.climb&&!e.rd&&!e.regroup&&!e.homeGuard&&
         (e.order==="idle"||e.order==="guard")&&e.mission>0&&this.hostile(0,this.get(e.mission)?.team)){
        e.mission=0;e.breakthrough=false;
      }
      if(stKnownMember(this,e))stKnownAttackHidden(this,e);
      let n = this.get(e.target), s = e.tactic === "breach" && e.guard, r = e.tactic === "escort" && e.guard;
      if (e.escort && this.ticks % 4 === e.id % 4 && ag(this, e), s) {
        if (!e.onWatch) {
          if (!this.nav.fits(e.guard.x, e.guard.z, e.team, Nt(e.kind)) && !ic(this, e)) return this.idle(e);
          if (!this.move(e, e.guard, 0.14)) {
            e.stuck >= 2 && this.command(e, "hold");
            return;
          }
          e.onWatch = true, e.destination = null, e.angle = e.facing ?? e.angle;
        }
        n && (n.hp <= 0 || n.post || n.climb || !this.hostile(e.team, n.team) || Vt(e, n) > Dn(e, n, this.stats(e).range)) && (n = null, e.target = 0);
      }
      if (e.order === "bombard" && e.barrage) {
        let k = e.barrage, L = this.stats(e);
        if ($(e, k) > L.range ** 2) {
          !e.post && e.destination && e.stuck < 2 ? this.move(e, e.destination, 0.05) : this.idle(e);
          return;
        }
        if (e.destination = null, !bo(e, true, Wt)) return;
        e.angle = Math.atan2(k.x - e.x, k.z - e.z), e.action = "attack", e.cd < 1e-4 && this.beginStrike(e, null);
        return;
      }
      if (e.order === "gather") return this.gather(e, t);
      if (e.order === "build" || e.order === "repair") return this.construct(e, t);
      if (e.order === "post") {
        if(sbCarrier(n)){
          if(!sbReady(this,e,n)||e.stuck>=2){sbDocks.delete(e);return this.idle(e)}
          if(sbReach(this,e,n)){sbBoard(this,e,n);return;}
          if(sbRegion(this,e,n)&&this.nav.wide(e,n,e.team,Nt(e.kind))){
            sbDocks.delete(e);if(this.move(e,n,1.17,false,true))sbBoard(this,e,n);
            return;
          }
          const dock=sbDock(this,e,n);
          if(!dock){sbDocks.delete(e);return this.idle(e)}
          if(this.move(e,dock,.14)&&!sbBoard(this,e,n))sbDocks.delete(e);
          return;
        }
        if (!n?.done || n.team !== e.team || n.hp <= 0 || e.stuck >= 2 || !Gs(e.kind, n)) return this.idle(e);
        let k = this.get(e.door || n.id);
        if (!k?.done || k.team !== e.team) {
          let L = Yn(this, n, e);
          if (!L) return this.idle(e);
          e.door = L.at(-1), e.route = null;
          return;
        }
        if (this.move(e, k, 0.8)) {
          let L = Yn(this, n, null, k.id);
          L && dr(this, n, e.kind, e) ? Wf(this, n, e, L) : (!L && e.manual && this.event("error", e, "Wall access lost. Restore the stairs or reconnect the wall.", e.team), this.idle(e));
        }
        return;
      }
      if (e.destination && !this.nav.fits(e.destination.x, e.destination.z, e.team, Nt(e.kind)) && !ic(this, e)) {
        this.idle(e);
        return;
      }
      if(!e.team&&!e.manual&&e.mission&&e.tactic==="flank"&&e.order==="move"&&e.cd<1e-4&&cgColumn(this,e)){
        const stats=this.stats(e),a=cgReply(this,e,stats)||this.findTarget(e,stats.range,false);
        if(a?.type==="unit"&&this.seen(a)&&Vt(e,a)<=Dn(e,a,stats.range)+.001){
          e.angle=Math.atan2(a.x-e.x,a.z-e.z);e.action="attack";this.beginStrike(e,a);return;
        }
      }
      if (e.depart && !e.breach && e.destination && !e.atSlot && $(e, e.depart) < 1) {
        this.follow(e, 0.34, true);
        return;
      }
      if (e.evade && Xg(this, e, Wt)) return;
      let o = e.deploy && e.atSlot && e.destination && $(e, e.destination) < 0.016, a = !e.manual && !e.post && !e.mission && (e.order === "march" || e.order === "guard" || e.order === "move") && (e.tactic === "patrol" || e.squad?.startsWith("patrol"));
      if (e.order === "move" && !o && !a) {
        if (t.age >= 3 && t.faction === "dune" && te[e.kind].mounted && te[e.kind].range > 2 && e.cd < 1e-4 && !e.swing && this.ticks % 3 === e.id % 3) {
          let k = this.stats(e), L = this.findTarget(e, k.range, false);
          L && this.beginStrike(e, L, true);
        }
        e.destination ? this.follow(e, 0.24) : this.idle(e);
        return;
      }
      if (e.kind === "villager" && e.order !== "attack" && e.order !== "march" && e.order !== "hold") return;
      let f = this.stats(e), c = te[e.kind], d = e.post || e.order === "hold" || o || s;
      e.band && e.tactic === "assault" && n?.kind === "hall" && (Vt(e, n) <= 24 || e.forming) && (e.band = 0, e.destination = null, this.guides.delete(e.id));
      let u = e.order === "attack" && n?.kind === "hall" && (!e.manual || e.mission === n.id);
      if (u && c.role === "Siege" && !cvCampaignUnit(this,e)) {
        let k = Dn(e, n, f.range);
        if (e.band && e.tactic === "breach" && (Vt(e, n) <= k + 6 || !this.guides.has(e.id)) && (e.band = 0, e.destination = null, this.guides.delete(e.id)), f.range > 2) {
          (e.checkFort == null || this.ticks >= e.checkFort) && (e.preferred = this.findTarget(e, f.range, false, n)?.id || 0, e.checkFort = this.ticks + 4);
          let L = this.get(e.preferred);
          L?.hp > 0 && (!Fr(this, e) || this.seen(L)) && !L.post && !L.climb && !_o(this, e, L) && this.hostile(e.team, L.team) && Vt(e, L) <= Dn(e, L, f.range) + 1e-3 && (n = L, e.breach = 0);
        } else Vt(e, n) > k && (n = rn(this.towns[n.team], e, (L) => L.done && (L.kind === "tower" || L.kind === "keep") && (!Fr(this, e) || this.seen(L)) && Vt(e, L) < Math.min(9, Vt(e, n))) || n);
      }
      if (!d && (e.rxRelief&&rlAct(this,e) || rxStep(this,e,c,f)))return;
      if (c.heal) {
        let k = null;
        this.nearby(e, f.range, (L) => {
          !this.friendly(L.team, t.id) || L.hp >= L.max || L.healedTick === this.ticks || (!k || L.id === e.patient || k.id !== e.patient && L.hp / L.max < k.hp / k.max) && (k = L);
        }), e.patient = k?.id || 0, k ? (k.hp = Math.min(k.max, k.hp + c.heal * Wt), k.healedTick = this.ticks, k.healer = e.id, e.angle = Math.atan2(k.x - e.x, k.z - e.z), e.action = "heal", e.kind !== "abbot" && this.ticks % 10 === 0 && this.seen(k) && this.event("heal", k, "", e.team)) : e.destination ? this.follow(e, 0.42) : e.order === "attack" && n ? this.move(e, n, 4) : e.order === "attack" && this.idle(e);
        return;
      }
      if (e.order === "attack" && (!n || n.hp <= 0 || n.post || n.climb && f.range <= 2 || !this.hostile(e.team, n.team)) && (this.idle(e), n = null), e.order === "hold" && f.range > 2) {
        let k = this.findTarget(e, f.range, true);
        if (e.focus = k?.id || 0, k) {
          if (e.angle = Math.atan2(k.x - e.x, k.z - e.z), !bo(e, true, Wt)) return;
          e.action = "attack", e.cd < 1e-4 && this.beginStrike(e, k);
        } else e.setup > 0 && e.setup < 1 && bo(e, true, Wt);
        return;
      }
      let rider=havenFocus(this,e),counter=rider||e.beaconFoe&&beaconCounter(this,e);let l = this.get(e.focus), h = c.role === "Siege" && f.range > 2 && e.order !== "attack" && !(e.post && e.manual && e.tactic === "focus"), p = e.order === "march", A = p && e.tactic === "flank", m = e.guard && !e.raidUntil && !e.aidUntil, x = m && !e.manual && t.danger && $(e, t.home) < 16 ** 2 && this.time - this.get(t.hall)?.hit < 5, b = r ? c.mounted ? 6.5 : f.range > 2 ? 1.3 : 4.3 : a ? 7.5 : m ? e.shape === "turtle" ? 0.8 : c.mounted ? 7 : 4 : 10, w = !counter && m && (e.onWatch || r) && !x && $(e, e.guard) > b * b, y = u && c.role !== "Siege", g = a || p || y || m && !e.onWatch && !e.manual && !c.vision, T = d ? f.range : r ? Math.max(f.range, c.mounted ? 7.8 : 5.8) : a || A ? Math.max(f.range, 8.5) : g ? Math.max(f.range, c.mounted && f.range < 2 ? 8 : 6.3) : m ? f.range + (f.range > 2 ? 0.15 : c.mounted ? 4.1 : 2.9) : Math.max(f.range + 0.1, e.order === "guard" ? 7.5 : 4.3), v = a ? this.ticks % 2 === e.id % 2 : this.ticks % 4 === e.id % 4;
      if(l&&!e.team&&!cgPass(this,e,l,f)){l=null;e.focus=0;e.route=e.detour=null}
      if(!l&&f.range>2&&c.role!=="Siege"&&e.cd<1e-4&&!e.band&&(p||e.order==="idle")&&!e.soScanned){
        v=true;e.soScanned=true
      }
      a && e.pursuit && ($(e, e.pursuit) > 7.5 ** 2 || l && $(l, e.pursuit) > 10 ** 2) && (e.pursuit = null, e.resumeUntil = this.time + 2, e.focus = 0, l = null, e.detour = e.route = null);
      let S = e.detour?.[0]?.fight && e.untilDetour > this.time;
      (!l || (e.forward || Fr(this, e) || stKnownOwned(this,e)) && !this.seen(l) || h && _o(this, e, l) || l.hp <= 0 || l.post || l.climb && f.range <= 2 || !this.hostile(e.team, l.team) || Vt(e, l) > (S ? 16 : T + 1.4) || w && e.focus !== e.breach) && (l = null, e.post && (e.tactic = ""), e.focus = 0, e.breach = 0), S && !l && (e.detour = e.route = null, S = false);
      let I = (e.order === "attack" || s) && n?.hp > 0 && !n.post;
      const cvContact=!d&&!rider&&!e.breach&&(cgReply(this,e,f)||cvCampaignContact(this,e,f,n));
      if(cvContact){if(cvContact!==l)e.route=e.detour=null,e.again=0; l=cvContact;e.focus=l.id;}
      else if(counter&&(!l||rider)){if(l!==counter)l=counter,e.focus=l.id,e.route=e.detour=null}else if (I && (!y || Vt(e, n) <= Dn(e, n, f.range)) && !e.breach) l = n;
      else if (v && !S && (!e.breach || h) && !w && (h || A || !l || g && Vt(e, l) > Dn(e, l, f.range) + 0.15)) {
        let k = this.findTarget(e, a && e.resumeUntil > this.time ? f.range : T, !a && !r && !e.regroup && (p || y || e.order === "guard"));
        k && k !== l && (l = k, e.breach = 0, e.focus = l.id, e.detour = e.route = null, e.again = 0, f.range < 2 && this.engaged.set(l.id, (this.engaged.get(l.id) || 0) + 1));
      }
      if(!rider&&scoutOverreach(this,e,l)){l=null;e.focus=0;e.detour=e.route=null}if (a && (l && !e.pursuit ? e.pursuit = { x: e.x, z: e.z } : l || (e.pursuit = null)), !l && I && (l = n), l && !d && f.range < 2 && Vt(e, l) > Dn(e, l, f.range) + 1e-3) {
        let k = l.x - e.x, L = l.z - e.z, F = 1 / 0, D = null;
        this.nearby(e, f.range + 1, (U) => {
          if (!this.hostile(e.team, U.team) || stKnownOwned(this,e)&&!this.seen(U)) return;
          let H = $(e, U);
          H >= F || H > (Dn(e, U, f.range) + 1e-3) ** 2 || e.manual && e.order === "attack" && (U.x - e.x) * k + (U.z - e.z) * L < 0.35 * Math.sqrt(H * (k * k + L * L)) || (F = H, D = U);
        }), D && (!rider||e.stuck>=1||!this.nav.wide(e,rider,e.team,Nt(e.kind))) && (l = D);
      }
      if(!d&&escortBypass(this,e,rider||l))return;if (Qo(l) && ms(e) && !d && (Jt(e.kind) || l.site && !l.seats.length)) {
        let k = this.findTarget(e, Math.min(5.5, T), false);
        if (k) l = k;
        else {
          if ((l.invaders?.length || 0) < Oa(l) && Jt(e.kind) && (!l.site || l.seats.length || !l.invaders?.length || us(this, l)) && (!this.move(e, l, 0.9, true) || kg(this, e, l))) return;
          if (l.site) {
            $(e, l) > (Ur - 0.45) ** 2 ? this.move(e, l, 2.3, true) : e.angle = Math.atan2(l.x - e.x, l.z - e.z);
            return;
          }
        }
      }
      if(!d&&l&&e.team===0&&!e.manual&&duelLaneGun(this,e,l,f))return;
      if (l) {
        if(!d && ou(e.kind) && soWheel(this,e,l,f))return;
        if(!d && rxBrace(this,e,l) && Vt(e,l)>Dn(e,l,f.range))return;
        let k = Dn(e, l, f.range), L = e.order === "attack" && fg(this, e, l, k);
        if (L && l.type === "building" && f.range < 2 && $(L, e) > 0.065) this.move(e, L, 0.05, true);
        else if (Vt(e, l) <= k + 1e-3) {
          if (e.angle = Math.atan2(l.x - e.x, l.z - e.z), e.detour = null, !bo(e, true, Wt)) return;
          e.action = "attack", e.cd < 1e-4 && this.beginStrike(e, l);
        } else if (L) this.move(e, L, 0.055, true);
        else if (e.order === "attack" && l === n && this.guides.has(e.id) && Vt(e, l) > k + 2.1) this.move(e, this.guides.get(e.id), 0.017, true, true);
        else if (!d && a && f.range < 2 && l.type === "unit") {
          let F = l.vx || 0, D = l.vz || 0, U = Ie(((e.x - l.x) * F + (e.z - l.z) * D) / (F * F + D * D || 1), 0, 16), H = { x: l.x + F * U, z: l.z + D * U };
          U > 1 && $(l, H) > 0.16 && this.nav.wide(e, H, e.team, Nt(e.kind)) ? $(e, H) > 0.04 ? this.move(e, H, 0.12, true) : e.angle = Math.atan2(l.x - e.x, l.z - e.z) : this.move(e, l, k, true);
        } else !d && !(e.guard && !r && ps(e,this) && te[l.kind]?.mounted && te[l.kind].range < 2) ? this.move(e, l, k, true) : e.focus = 0;
      } else e.destination ? this.follow(e, 0.34, true) : e.kind === "trebuchet" && e.setup > 0 && e.setup < 1 ? bo(e, e.order === "hold", Wt) : e.steady && (e.angle = e.front);
    }
    findTarget(e, t, n, s = e.mission) {
      let r = null, o = 1 / 0, a = te[e.kind], f = e.raidUntil > this.time;
      const roof = e.post && (zs(e.kind) || Mn(e.kind)) && Qo(this.get(e.post)) ? e.post : 0;
      if (e.order === "hold" && a?.range > 2) return Bg(this, e, Math.min(t, this.stats(e).range));
      if (a?.role === "Siege" && a.range > 2) {
        let c = cg(this, e, Math.min(t, this.stats(e).range), s);
        if (c || e.kind === "trebuchet") return c;
      }
      return this.nearby(e, t + 0.88, (c) => {
        if (roof && c.climb?.fort === roof) return;
        if (!this.hostile(e.team, c.team) || (e.forward || Fr(this, e) || stKnownOwned(this,e)) && !this.seen(c)) return;
        let d = c.type === "building", u = 0;
        if (d) {
          let l = Vt(e, c);
          if (l > t + 0.23 || !c.done && !f && (e.order === "march" || e.mission) || c.site && !Jt(e.kind) && (c.invaders?.length || c.seats.length === 0 && this.get(c.site).contested) || a?.role !== "Siege" && e.order !== "idle" && !e.post && !f && !Me[c.kind].damage && c.kind !== "hall") return;
          u = l * l + (a?.role === "Siege" ? -50 : 5) + (c.kind === "hall" ? -10 : 0), f && (u += 25);
        } else {
          if (u = $(e, c), u > Dn(e, c, t) ** 2) return;
          if(!e.team&&e.type==="unit"&&te[c.kind]?.mounted&&!cgPass(this,e,c,this.stats(e)))return;
          if ((a?.range > 2 || e.type === "building") && !f) {
            let p = this.incoming.get(c.id) || 0, A = te[c.kind];
            if (u = u * 0.34 + (c.hp - p) / c.max * 9, p >= c.hp ? u = 120 + u * 0.1 : A.heal || A.aura ? u -= 6 : A.role === "Siege" ? u -= 7 : A.range > 2 && (u -= 3), a?.splash && !a.volley && $(e, c) < t * t) {
              let m = 0;
              this.nearby(c, a.splash, (x) => {
                this.hostile(e.team, x.team) && m++;
              }), u -= Math.min(12, m * 2.6);
            }
          }
          if (e.tactic === "escort" && e.guard) {
            let p = a.mounted ? 7.2 : a.range > 2 ? t + 0.35 : 5.2;
            if ($(e.guard, c) > p * p) return;
            e.escort && (c.target === e.escort.id || c.focus === e.escort.id) && (u -= 28);
          }
          e.tactic === "flank" && (u -= (3 - Jf(te[c.kind])) * 160);
          u+=rxPriority(this,e,c,a)+moPrey(this,e,c,a);let l = te[c.kind], h = Or(a, l);
          if (h > 1 && (u -= Math.min(8, (h - 1) * 6 + 2)), (a?.range > 2 || e.type === "building") && !a?.pierce && a?.role !== "Siege" && !f && (l.shield && cc(c, e) && (u += 5), yo(l) && (u += 2)), e.guard && !e.manual && c.action === "attack" && c.target === this.teams[e.team].hall && (u -= 9), a && a.range < 2 && !e.post && !f) if ($(e, c) <= Dn(e, c, a.range) ** 2) u -= 36;
          else {
            let A = Math.max(0, (this.engaged.get(c.id) || 0) - (e.focus === c.id ? 1 : 0));
            u += Math.min(4, A) * (e.manual && e.order === "march" ? 9 : 5);
          }
          (c.kind === "villager" || c.wagon) && (u += f ? -36 : 5), c.hp < c.max * 0.22 && (u -= 2);
        }
        c.id === e.focus && (u -= 1.2), u < o && (r = c, o = u);
      }, n || !!e.post, e.type === "building" || a?.range > 2 || po(this, e),true), r;
    }
    strike(e, t, n, s = 0) {
      if(e.kind==="trebuchet"){
        if(huntVisible(this,e)&&this.friendly(0,t.team)&&(t.kind==="tower"||t.kind==="keep"))
          huntShots.set(e,{to:t.id,until:this.time+n.interval+.3})
        else huntShots.delete(e)
      }
      let r = this.teams[e.team], o = te[e.kind] || {}, a = t.type === "building", f = s === -1, c = n.arrows > 1 ? e.size * 0.39 : 0;
      f || (e.cd = n.interval * (r.age >= 3 && r.faction === "vale" && o.role === "Ranged" && (e.post || e.steady >= 8) ? 0.85 : 1));
      let { damage: d, stone: u, unblocked: l, shield: h } = ed(this, e, t, f?{...n,sbHeavy:true}:n, true), p = { id: ++this.shotId, team: e.team, from: e.id, to: t.id, damage: d, ...h ? { unblocked: l, block: h } : {}, splash: f ? n.splash || 0 : u ? 0 : o.splash || 0, stone: u, x: Ie(e.x + (u ? Math.sin(e.angle) * 0.35 : 0), 0.01, roadW - 0.01), z: Ie(e.z + (u ? Math.cos(e.angle) * 0.35 : 0), 0.01, this.height - 0.01), tx: t.x, tz: t.z, high: e.type === "building" ? mxDeck(e) || 2.5 : e.post ? mxDeck(this.get(e.post)) + (u ? 0.76 : 0.65) : 0.62, ty: a ? Math.min(1.75, t.size * 0.69) : 0.44, big: f || o.role === "Siege", power: n.damage * (o.role === "Siege" ? 0.8 : 1), volley: !!o.volley };
      if (c && (p.x += s % 2 ? c : -c, p.z += s < 2 ? -c : c, p.high += 0.3), f) {
        e.upgrade === "ballista" && (p.flight = "bolt"), e.upgrade === "bombard" && (p.volley = true);
        let A = e.kind === "keep" ? 0.63 : 0;
        p.high += e.kind === "keep" ? 1.46 : 1.14, p.x += Math.sin(e.aim) * 0.65 - Math.sin(e.rot * Math.PI / 2) * A, p.z += Math.cos(e.aim) * 0.65 - Math.cos(e.rot * Math.PI / 2) * A;
      }
      n.range > 2 ? (Zu(this, p, t, Wt), p.field && this.incoming.set(p.to, (this.incoming.get(p.to) || 0) + p.damage), s <= 0 && this.event(p.big || p.volley ? "siege" : "bow", e, "", r.id)) : (nd(this, e, t), this.impact(p, t), this.event("melee", e, "", r.id));
    }
    impact(e, t) {
      this.hurt(t, e.damage, e.team, e), this.event(e.big ? "blast" : "hit", t, "", e.team), e.splash && this.nearby(t, e.splash, (n) => {
        this.hostile(e.team, n.team) && this.hurt(n, e.power ? Xa(e.power * 0.55, this.stats(n).armor) : e.damage * 0.55, e.team, e);
      });
    }
    vet(v, d, s) {
      let a = s ? s.from != null ? this.get(s.from) : s.type === "unit" ? s : null : null;
      if (!a || a.type !== "unit" || a.hp <= 0 || a.team === v.team || !vEl(a.kind) || a.vrk >= 3 || !(d > 0)) return;
      let c = v.type === "unit" ? vCost(v.kind) * (v.kind === "villager" ? 0.5 : 1) : (v.kind === "hall" ? 480 : ai.reduce((e, t) => e + (Me[v.kind]?.cost?.[t] || 0), 0)) * 0.3;
      c*=lcExperience(this,a);a.xp = (a.xp || 0) + c * 0.5 * d / Math.max(1, v.max) + (v.hp <= 0 ? c * 0.5 : 0);
      for (; (a.vrk || 0) < 3 && a.xp >= vNext(a.kind, a.vrk || 0); ) {
        let f = a.hp / a.max;
        a.vrk = (a.vrk || 0) + 1, a.max = this.stats(a).hp, a.hp = Math.min(a.max, a.max * (f + 0.25)), this.version++, this.event("tech", a, "", a.team), a.team === 0 && this.log(troopLabel(this.teams[a.team].faction,a.kind) + " earned the rank of " + VR[a.vrk] + ".", "Swords", a.x, a.z);
      }
    }
    hurt(e, t, n, s) {
      if (e.team===vacantSide||e.hp <= 0 || this.friendly(e.team, n)) return;
      let r = e.hp;
      e.hp -= t, this.vet(e, Math.min(t, r), s), e.type === "building" && vg(this, e, r, s), e.hit = this.time;gwRun("hurt",this,e,Math.min(t,r),n,s);rlHit(this,e,s);if(t>0&&this.me.fob)fbSignal(this,e,n,this.get(s?.from));if(t>0&&e.type==="building")cgAlarm(this,e,n,s);if(!e.team&&t>0){if(e.type==="unit"&&e.hp>0&&this.me.orders.army)cgHit(this,e,this.get(s?.from));stKnownCivilianHit(this,e,n);beaconHit(this,e,s);}
      if(!e.team&&e.hp<=0&&t>0)stBlindFatal(this,e,n);
      let o = this.teams[e.team];
      o.lastFight = this.time, e.team === 0 && this.time - o.lastAlert > 19 && (o.lastAlert = this.time, this.attackPing={x:e.x,z:e.z,at:performance.now()}, this.event("alarm", e, e.type === "building" ? Me[e.kind].name + " under attack!" : "Our troops are under attack!")), e.hp <= 0 && (lcSpoils(this,n,e),this.destroy(e, n));
    }
    ruin(e) {
      e.progress < 0.25 || e.kind === "farm" || (this.ruins.push({ id: e.id, kind: e.kind, team: e.team, size: e.size, x: e.x, z: e.z, at: this.time }), this.ruins.length > bc && this.ruins.shift());
    }
    casualty(e, t = 0) {if(wrCart(e.kind))return;
      this.fallen.push({ id: e.id, kind: e.kind, team: e.team, x: e.x, z: e.z, angle: e.angle, variant: e.variant, rank: vLook(this, e), age: this.teams[e.team].age, at: this.time, above: t, ...e.kind === "trebuchet" ? { setup: e.setup || 0 } : {} }), this.fallen.length > Xu && this.fallen.shift(), this.teams[e.team].totals.lost++;
    }
    destroy(e, t = null) {gwRun("death",this,e,t);if(sbCarrier(e)&&e.seats?.length)for(const id of [...e.seats])sbOut(this,this.get(id),e,true);if(e.outpost!=null)opFall(this,e);if(e.kind==="guildCart")opEnd(this,e);
      if (e.hp = 0, e.type === "building") {
        lcLost(this,e),this.nav.mark(e, true), e.site && Au(this, e), e.invaders?.length && Eu(this, e), (t !== null || e.site) && this.ruin(e), this.version++;
        for (let n of [...e.seats]) {
          let s = this.get(n);
          s && (Jo(this, s, true), s.hp = Math.max(1, s.hp * 0.68));
        }
        this.event("collapse", e, t !== null ? Me[e.kind].name + " destroyed" : "", e.team);
      } else {
        let n = this.get(e.post);
        this.casualty(e, n ? mxDeck(n) : e.climb ? mxDeck(this.get(e.climb.fort)) * e.climb.rise : 0), e.climb && $o(this, e), n && Jo(this, e, true), this.teams[t] && this.teams[t].totals.kills++, this.event("fall", e, "", e.team);
      }
      this.objects.delete(e.id), this.dirty = true;
      if(!this.trial&&this.winner===null&&(e.kind==="hall"||e.kind==="villager"||svTrains(e.kind))){
        const team=this.teams[e.team]
        if(e.kind==="hall"&&!e.satellite){
          team.hall=0
          for(const camp of this.camps||[])if(camp.cart?.hall===e.id)camp.cart=null
        }
        if(!team.out&&!this.get(team.hall)?.done&&!(this.options.worldSize&&satHall(this,team)?.done)){
          if(!svAlive(team,this.units,this.buildings)){this.refresh();this.eliminate(team,t)}
          else if(e.kind==="hall"&&!team.id)this.event("build",e,"Hall lost! Keep a villager and a training building. H to rebuild.",0)
        }
      }
      if(e.type==="building"&&(duelCore(e)||duelFort(e))&&e.team>0)cvAfterBreach(this,e);
    }
    eliminate(e, t) {
      if (e.out || gwAsk("falls",this,e,t)) return;
      for(const s of this.camps||[]){const u=this.get(s.wagon);if(u?.team===e.id)this.destroy(u);if(s.owner===e.id)opFall(this,this.get(s.fort))}e.out = true, e.fallenAt = this.time, e.study = null, e.backlog = [], e.bank = Se(), e.income = Se(), this.teams[t] && this.teams[t].defeats++;
      let n = /* @__PURE__ */ new Map();
      for (let o of this.towns[e.id]) o.hp <= 0 || (this.ruin(o), o.seats.length && n.set(o.id, mxDeck(o)), o.hp = 0, this.nav.mark(o, true), o.site && Au(this, o), o.invaders?.length && Eu(this, o), this.objects.delete(o.id), o.size >= 3 && this.seen(o) && this.event("collapse", o, "", e.id));
      for (let o of this.folk[e.id]) o.hp <= 0 || (o.hp = 0, this.objects.delete(o.id), this.casualty(o, n.get(o.post) || (o.climb ? Me[this.get(o.climb.fort).kind].deck * o.climb.rise : 0)), o.climb && $o(this, o));
      this.version++, this.dirty = true;
      let s = new Set(this.teams.filter((o) => !o.out).map((o) => o.alliance)), r = e.id === 0 ? "Our realm fell. Watching the remaining armies." : $t(e) + " has fallen.";
      this.event("alarm", e.home, r), s.size === 1 && (this.winner = s.values().next().value, this.event(this.winner ? "defeat" : "victory", e.home));
    }
    prune() {
      this.units = this.units.filter((e) => e.hp > 0), this.buildings = this.buildings.filter((e) => e.hp > 0), this.nodes = this.nodes.filter((e) => e.amount > 0);
      for (let e of ai) this.byRes[e] = this.byRes[e].filter((t) => this.objects.has(t.id));
      this.refresh(), this.dirty = false;
    }
  };
// Every unit carries the same fields in the same order. Engines run twice as fast on one object shape; JSON drops the undefined ones.
function unitShape(e){const o={type:e.type,kind:e.kind,team:e.team,id:e.id,x:e.x,z:e.z,px:e.px,pz:e.pz,angle:e.angle,variant:e.variant,walk:e.walk,order:e.order,target:e.target,manual:e.manual,post:e.post,action:e.action,cd:e.cd,hit:e.hit,load:e.load,resource:e.resource,guard:e.guard,route:e.route,destination:e.destination,focus:e.focus,work:e.work,stuck:e.stuck,again:e.again,list:e.list,max:e.max,hp:e.hp,steady:e.steady,front:e.front,breach:e.breach,delay:e.delay,vx:e.vx,vz:e.vz,door:e.door,freeSince:e.freeSince,parked:e.parked,barrage:e.barrage,tactic:e.tactic,approach:e.approach,evade:e.evade,detour:e.detour,retryDetour:e.retryDetour,lastStep:e.lastStep,jam:e.jam,band:e.band,rank:e.rank,shape:e.shape,atSlot:e.atSlot,forming:e.forming,deploy:e.deploy,facing:e.facing,homeGuard:e.homeGuard,onWatch:e.onWatch,mission:e.mission,regroup:e.regroup,breakthrough:e.breakthrough,raidUntil:e.raidUntil,aidUntil:e.aidUntil,pace:e.pace,goalX:e.goalX,goalZ:e.goalZ,untilDetour:e.untilDetour,squad:e.squad,returning:e.returning,cargo:e.cargo,swing:e.swing,momentum:e.momentum,runAngle:e.runAngle,running:e.running,recover:e.recover,recoil:e.recoil,lastSwing:e.lastSwing,vrk:e.vrk,xp:e.xp,lcAcademy:e.lcAcademy,healedTick:e.healedTick,healer:e.healer,patient:e.patient,escort:e.escort,pursuit:e.pursuit,resumeUntil:e.resumeUntil,soScanned:e.soScanned,soTurn:e.soTurn,soNext:e.soNext,safeUntil:e.safeUntil,rxRest:e.rxRest,rxStep:e.rxStep,rxBurst:e.rxBurst,rxUntil:e.rxUntil,rxRider:e.rxRider,rxRelief:e.rxRelief,rxReady:e.rxReady,blocked:e.blocked,evadingShot:e.evadingShot,restStep:e.restStep,survey:e.survey,attackPlan:e.attackPlan,setup:e.setup,setting:e.setting,battery:e.battery,depart:e.depart,preferred:e.preferred,checkFort:e.checkFort,seats:e.seats,climb:e.climb,gallery:e.gallery,sentry:e.sentry,rd:e.rd,forward:e.forward,mxAt:e.mxAt,cvFlag:e.cvFlag,beaconFoe:e.beaconFoe,blessedUntil:e.blessedUntil,blessReady:e.blessReady,companyHire:e.companyHire,morale:e.morale,rout:e.rout,hungry:e.hungry,army:e.army,star:e.star,expedition:e.expedition,wagon:e.wagon,errand:e.errand,lg:e.lg};for(const k in e)if(!(k in o))o[k]=e[k];return o}
