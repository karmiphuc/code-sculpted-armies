  var I2 = 0, Ip = 1, P2 = 2;
  var ua = 1, B2 = 2, Bl = 3, Fo = 0, Jn = 1, pn = 2, pa = 0, Ll = 1, Pp = 2, Bp = 3, Lp = 4, L2 = 5;
  var ma = 100, D2 = 101, F2 = 102, N2 = 103, U2 = 104, z2 = 200, O2 = 201, G2 = 202, V2 = 203, Dp = 204, Fp = 205, H2 = 206, W2 = 207, q2 = 208, Z2 = 209, Y2 = 210, X2 = 211, j2 = 212, Q2 = 213, J2 = 214, Od = 0, Gd = 1, Vd = 2, xl = 3, Hd = 4, Wd = 5, qd = 6, Zd = 7, _c = 0, K2 = 1, _2 = 2, xr = 0, Np = 1, Up = 2, zp = 3, Op = 4, Gp = 5, Vp = 6, Hp = 7;
  var Wp = 300, Aa = 301, Dl = 302, uh = 303, ph = 304, Io = 1e3, pr = 1001, Yd = 1002, Tn = 1003, $2 = 1004;
  var $c = 1005;
  var Ji = 1006, mh = 1007;
  var Ss = 1008;
  var On = 1009, qp = 1010, Zp = 1011, Fl = 1012, Ah = 1013, rs = 1014, ss = 1015, Ts = 1016, gh = 1017, xh = 1018, ga = 1020, Yp = 35902, Xp = 35899, jp = 1021, Qp = 1022, vs = 1023, Yr = 1026, Kr = 1027, No = 1028, ef = 1029, Uo = 1030, bh = 1031;
  var yh = 1033, tf = 33776, nf = 33777, sf = 33778, rf = 33779, vh = 35840, Mh = 35841, wh = 35842, Sh = 35843, Th = 36196, Ch = 37492, Eh = 37496, kh = 37488, Rh = 37489, of = 37490, Ih = 37491, Ph = 37808, Bh = 37809, Lh = 37810, Dh = 37811, Fh = 37812, Nh = 37813, Uh = 37814, zh = 37815, Oh = 37816, Gh = 37817, Vh = 37818, Hh = 37819, Wh = 37820, qh = 37821, Zh = 36492, Yh = 36494, Xh = 36495, jh = 36283, Qh = 36284, af = 36285, Jh = 36286;
  var Ic = 2300, Xd = 2301, Ud = 2302, gp = 2303, xp = 2400, bp = 2401, yp = 2402;
  var ex = 3200;
  var Nl = 0, tx = 1, _r = "", Sn = "srgb", Pc = "srgb-linear", Bc = "linear", mi = "srgb";
  var zd = 7680;
  var ix = 519, nx = 512, sx = 513, rx = 514, Jp = 515, ox = 516, ax = 517, Kp = 518, _p = 519, lx = 35044;
  var $p = "300 es", Ds = 2e3, bl = 2001;
  function Fy(i) {
    for (let e = i.length - 1; e >= 0; --e) if (i[e] >= 65535) return true;
    return false;
  }
  function Ny(i) {
    return ArrayBuffer.isView(i) && !(i instanceof DataView);
  }
  function Lc(i) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", i);
  }
  function cx() {
    let i = Lc("canvas");
    return i.style.display = "block", i;
  }
  var Qg = {}, yl = null;
  function em(...i) {
    let e = "THREE." + i.shift();
    yl ? yl("log", e, ...i) : console.log(e, ...i);
  }
  function fx(i) {
    let e = i[0];
    if (typeof e == "string" && e.startsWith("TSL:")) {
      let t = i[1];
      t && t.isStackTrace ? i[0] += " " + t.getLocation() : i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
    }
    return i;
  }
  function vt(...i) {
    i = fx(i);
    let e = "THREE." + i.shift();
    if (yl) yl("warn", e, ...i);
    else {
      let t = i[0];
      t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i);
    }
  }
  function wt(...i) {
    i = fx(i);
    let e = "THREE." + i.shift();
    if (yl) yl("error", e, ...i);
    else {
      let t = i[0];
      t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...i);
    }
  }
  function Ec(...i) {
    let e = i.join(" ");
    e in Qg || (Qg[e] = true, vt(...i));
  }
  function dx(i, e, t) {
    return new Promise(function(n, s) {
      function r() {
        switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
          case i.WAIT_FAILED:
            s();
            break;
          case i.TIMEOUT_EXPIRED:
            setTimeout(r, t);
            break;
          default:
            n();
        }
      }
      setTimeout(r, t);
    });
  }
  var hx = { [Od]: Od, [Vd]: qd, [Hd]: Hd, [xl]: Wd, [Gd]: Gd, [qd]: Vd, [Zd]: Zd, [Wd]: xl }, mr = class {
    addEventListener(e, t) {
      this._listeners === void 0 && (this._listeners = {});
      let n = this._listeners;
      n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
    }
    hasEventListener(e, t) {
      let n = this._listeners;
      return n === void 0 ? false : n[e] !== void 0 && n[e].indexOf(t) !== -1;
    }
    removeEventListener(e, t) {
      let n = this._listeners;
      if (n === void 0) return;
      let s = n[e];
      if (s !== void 0) {
        let r = s.indexOf(t);
        r !== -1 && s.splice(r, 1);
      }
    }
    dispatchEvent(e) {
      let t = this._listeners;
      if (t === void 0) return;
      let n = t[e.type];
      if (n !== void 0) {
        e.target = this;
        let s = n.slice(0);
        for (let r = 0, o = s.length; r < o; r++) s[r].call(this, e);
        e.target = null;
      }
    }
  }, Fn = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], Jg = 1234567, kc = Math.PI / 180, vl = 180 / Math.PI;
  function Ul() {
    let i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
    return (Fn[i & 255] + Fn[i >> 8 & 255] + Fn[i >> 16 & 255] + Fn[i >> 24 & 255] + "-" + Fn[e & 255] + Fn[e >> 8 & 255] + "-" + Fn[e >> 16 & 15 | 64] + Fn[e >> 24 & 255] + "-" + Fn[t & 63 | 128] + Fn[t >> 8 & 255] + "-" + Fn[t >> 16 & 255] + Fn[t >> 24 & 255] + Fn[n & 255] + Fn[n >> 8 & 255] + Fn[n >> 16 & 255] + Fn[n >> 24 & 255]).toLowerCase();
  }
  function ei(i, e, t) {
    return Math.max(e, Math.min(t, i));
  }
  function tm(i, e) {
    return (i % e + e) % e;
  }
  function Uy(i, e, t, n, s) {
    return n + (i - e) * (s - n) / (t - e);
  }
  function zy(i, e, t) {
    return i !== e ? (t - i) / (e - i) : 0;
  }
  function Rc(i, e, t) {
    return (1 - t) * i + t * e;
  }
  function Oy(i, e, t, n) {
    return Rc(i, e, 1 - Math.exp(-t * n));
  }
  function Gy(i, e = 1) {
    return e - Math.abs(tm(i, e * 2) - e);
  }
  function Vy(i, e, t) {
    return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * (3 - 2 * i));
  }
  function Hy(i, e, t) {
    return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * i * (i * (i * 6 - 15) + 10));
  }
  function Wy(i, e) {
    return i + Math.floor(Math.random() * (e - i + 1));
  }
  function qy(i, e) {
    return i + Math.random() * (e - i);
  }
  function Zy(i) {
    return i * (0.5 - Math.random());
  }
  function Yy(i) {
    i !== void 0 && (Jg = i);
    let e = Jg += 1831565813;
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
  }
  function Xy(i) {
    return i * kc;
  }
  function jy(i) {
    return i * vl;
  }
  function Qy(i) {
    return i > 0 && Number.isInteger(i) && 2 ** Math.round(Math.log2(i)) === i;
  }
  function Jy(i) {
    return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
  }
  function im(i) {
    return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
  }
  function Ky(i, e, t, n, s) {
    let r = Math.cos, o = Math.sin, a = r(t / 2), f = o(t / 2), c = r((e + n) / 2), d = o((e + n) / 2), u = r((e - n) / 2), l = o((e - n) / 2), h = r((n - e) / 2), p = o((n - e) / 2);
    switch (s) {
      case "XYX":
        i.set(a * d, f * u, f * l, a * c);
        break;
      case "YZY":
        i.set(f * l, a * d, f * u, a * c);
        break;
      case "ZXZ":
        i.set(f * u, f * l, a * d, a * c);
        break;
      case "XZX":
        i.set(a * d, f * p, f * h, a * c);
        break;
      case "YXY":
        i.set(f * h, a * d, f * p, a * c);
        break;
      case "ZYZ":
        i.set(f * p, f * h, a * d, a * c);
        break;
      default:
        vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
    }
  }
  function nm(i) {
    switch (i.constructor) {
      case Uint32Array:
        return 4294967295;
      case Uint16Array:
        return 65535;
      case Uint8Array:
      case Uint8ClampedArray:
        return 255;
      case Int32Array:
        return 2147483647;
      case Int16Array:
        return 32767;
      case Int8Array:
        return 127;
      default:
        return;
    }
  }
  function ux(i, e) {
    if (e.constructor === Float32Array) return i;
    let t = nm(e);
    if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
    return Math.max(i / t, -1);
  }
  function px(i, e) {
    if (e.constructor === Float32Array) return i;
    let t = nm(e);
    if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
    return Math.round(i * t);
  }
  var zl = { DEG2RAD: kc, RAD2DEG: vl, generateUUID: Ul, clamp: ei, euclideanModulo: tm, mapLinear: Uy, inverseLerp: zy, lerp: Rc, damp: Oy, pingpong: Gy, smoothstep: Vy, smootherstep: Hy, randInt: Wy, randFloat: qy, randFloatSpread: Zy, seededRandom: Yy, degToRad: Xy, radToDeg: jy, isPowerOfTwo: Qy, ceilPowerOfTwo: Jy, floorPowerOfTwo: im, setQuaternionFromProperEuler: Ky, normalize: px, denormalize: ux }, Pt = class {
    static {
      this.prototype.isVector2 = true;
    }
    constructor(e = 0, t = 0) {
      this.x = e, this.y = t;
    }
    get width() {
      return this.x;
    }
    set width(e) {
      this.x = e;
    }
    get height() {
      return this.y;
    }
    set height(e) {
      this.y = e;
    }
    set(e, t) {
      return this.x = e, this.y = t, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        default:
          throw new Error("THREE.Vector2: index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("THREE.Vector2: index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this;
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    applyMatrix3(e) {
      let t = this.x, n = this.y, s = e.elements;
      return this.x = s[0] * t + s[3] * n + s[6], this.y = s[1] * t + s[4] * n + s[7], this;
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
    }
    clamp(e, t) {
      return this.x = ei(this.x, e.x, t.x), this.y = ei(this.y, e.y, t.y), this;
    }
    clampScalar(e, t) {
      return this.x = ei(this.x, e, t), this.y = ei(this.y, e, t), this;
    }
    clampLength(e, t) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(ei(n, e, t));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y;
    }
    cross(e) {
      return this.x * e.y - this.y * e.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(e) {
      let t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      let n = this.dot(e) / t;
      return Math.acos(ei(n, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let t = this.x - e.x, n = this.y - e.y;
      return t * t + n * n;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
    }
    lerpVectors(e, t, n) {
      return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e;
    }
    fromBufferAttribute(e, t) {
      return this.x = e.getX(t), this.y = e.getY(t), this;
    }
    rotateAround(e, t) {
      let n = Math.cos(t), s = Math.sin(t), r = this.x - e.x, o = this.y - e.y;
      return this.x = r * n - o * s + e.x, this.y = r * s + o * n + e.y, this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y;
    }
  }, Cn = class {
    constructor(e = 0, t = 0, n = 0, s = 1) {
      this.isQuaternion = true, this._x = e, this._y = t, this._z = n, this._w = s;
    }
    static slerpFlat(e, t, n, s, r, o, a) {
      let f = n[s + 0], c = n[s + 1], d = n[s + 2], u = n[s + 3], l = r[o + 0], h = r[o + 1], p = r[o + 2], A = r[o + 3];
      if (u !== A || f !== l || c !== h || d !== p) {
        let m = f * l + c * h + d * p + u * A;
        m < 0 && (l = -l, h = -h, p = -p, A = -A, m = -m);
        let x = 1 - a;
        if (m < 0.9995) {
          let b = Math.acos(m), w = Math.sin(b);
          x = Math.sin(x * b) / w, a = Math.sin(a * b) / w, f = f * x + l * a, c = c * x + h * a, d = d * x + p * a, u = u * x + A * a;
        } else {
          f = f * x + l * a, c = c * x + h * a, d = d * x + p * a, u = u * x + A * a;
          let b = 1 / Math.sqrt(f * f + c * c + d * d + u * u);
          f *= b, c *= b, d *= b, u *= b;
        }
      }
      e[t] = f, e[t + 1] = c, e[t + 2] = d, e[t + 3] = u;
    }
    static multiplyQuaternionsFlat(e, t, n, s, r, o) {
      let a = n[s], f = n[s + 1], c = n[s + 2], d = n[s + 3], u = r[o], l = r[o + 1], h = r[o + 2], p = r[o + 3];
      return e[t] = a * p + d * u + f * h - c * l, e[t + 1] = f * p + d * l + c * u - a * h, e[t + 2] = c * p + d * h + a * l - f * u, e[t + 3] = d * p - a * u - f * l - c * h, e;
    }
    get x() {
      return this._x;
    }
    set x(e) {
      this._x = e, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(e) {
      this._y = e, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(e) {
      this._z = e, this._onChangeCallback();
    }
    get w() {
      return this._w;
    }
    set w(e) {
      this._w = e, this._onChangeCallback();
    }
    set(e, t, n, s) {
      return this._x = e, this._y = t, this._z = n, this._w = s, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(e) {
      return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
    }
    setFromEuler(e, t = true) {
      let n = e._x, s = e._y, r = e._z, o = e._order, a = Math.cos, f = Math.sin, c = a(n / 2), d = a(s / 2), u = a(r / 2), l = f(n / 2), h = f(s / 2), p = f(r / 2);
      switch (o) {
        case "XYZ":
          this._x = l * d * u + c * h * p, this._y = c * h * u - l * d * p, this._z = c * d * p + l * h * u, this._w = c * d * u - l * h * p;
          break;
        case "YXZ":
          this._x = l * d * u + c * h * p, this._y = c * h * u - l * d * p, this._z = c * d * p - l * h * u, this._w = c * d * u + l * h * p;
          break;
        case "ZXY":
          this._x = l * d * u - c * h * p, this._y = c * h * u + l * d * p, this._z = c * d * p + l * h * u, this._w = c * d * u - l * h * p;
          break;
        case "ZYX":
          this._x = l * d * u - c * h * p, this._y = c * h * u + l * d * p, this._z = c * d * p - l * h * u, this._w = c * d * u + l * h * p;
          break;
        case "YZX":
          this._x = l * d * u + c * h * p, this._y = c * h * u + l * d * p, this._z = c * d * p - l * h * u, this._w = c * d * u - l * h * p;
          break;
        case "XZY":
          this._x = l * d * u - c * h * p, this._y = c * h * u - l * d * p, this._z = c * d * p + l * h * u, this._w = c * d * u + l * h * p;
          break;
        default:
          vt("Quaternion: .setFromEuler() encountered an unknown order: " + o);
      }
      return t === true && this._onChangeCallback(), this;
    }
    setFromAxisAngle(e, t) {
      let n = t / 2, s = Math.sin(n);
      return this._x = e.x * s, this._y = e.y * s, this._z = e.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
    }
    setFromRotationMatrix(e) {
      let t = e.elements, n = t[0], s = t[4], r = t[8], o = t[1], a = t[5], f = t[9], c = t[2], d = t[6], u = t[10], l = n + a + u;
      if (l > 0) {
        let h = 0.5 / Math.sqrt(l + 1);
        this._w = 0.25 / h, this._x = (d - f) * h, this._y = (r - c) * h, this._z = (o - s) * h;
      } else if (n > a && n > u) {
        let h = 2 * Math.sqrt(1 + n - a - u);
        this._w = (d - f) / h, this._x = 0.25 * h, this._y = (s + o) / h, this._z = (r + c) / h;
      } else if (a > u) {
        let h = 2 * Math.sqrt(1 + a - n - u);
        this._w = (r - c) / h, this._x = (s + o) / h, this._y = 0.25 * h, this._z = (f + d) / h;
      } else {
        let h = 2 * Math.sqrt(1 + u - n - a);
        this._w = (o - s) / h, this._x = (r + c) / h, this._y = (f + d) / h, this._z = 0.25 * h;
      }
      return this._onChangeCallback(), this;
    }
    setFromUnitVectors(e, t) {
      let n = e.dot(t) + 1;
      return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
    }
    angleTo(e) {
      return 2 * Math.acos(Math.abs(ei(this.dot(e), -1, 1)));
    }
    rotateTowards(e, t) {
      let n = this.angleTo(e);
      if (n === 0) return this;
      let s = Math.min(1, t / n);
      return this.slerp(e, s), this;
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
    }
    dot(e) {
      return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let e = this.length();
      return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
    }
    multiply(e) {
      return this.multiplyQuaternions(this, e);
    }
    premultiply(e) {
      return this.multiplyQuaternions(e, this);
    }
    multiplyQuaternions(e, t) {
      let n = e._x, s = e._y, r = e._z, o = e._w, a = t._x, f = t._y, c = t._z, d = t._w;
      return this._x = n * d + o * a + s * c - r * f, this._y = s * d + o * f + r * a - n * c, this._z = r * d + o * c + n * f - s * a, this._w = o * d - n * a - s * f - r * c, this._onChangeCallback(), this;
    }
    slerp(e, t) {
      let n = e._x, s = e._y, r = e._z, o = e._w, a = this.dot(e);
      a < 0 && (n = -n, s = -s, r = -r, o = -o, a = -a);
      let f = 1 - t;
      if (a < 0.9995) {
        let c = Math.acos(a), d = Math.sin(c);
        f = Math.sin(f * c) / d, t = Math.sin(t * c) / d, this._x = this._x * f + n * t, this._y = this._y * f + s * t, this._z = this._z * f + r * t, this._w = this._w * f + o * t, this._onChangeCallback();
      } else this._x = this._x * f + n * t, this._y = this._y * f + s * t, this._z = this._z * f + r * t, this._w = this._w * f + o * t, this.normalize();
      return this;
    }
    slerpQuaternions(e, t, n) {
      return this.copy(e).slerp(t, n);
    }
    random() {
      let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
      return this.set(s * Math.sin(e), s * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
    }
    fromArray(e, t = 0) {
      return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
    }
    fromBufferAttribute(e, t) {
      return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(e) {
      return this._onChangeCallback = e, this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._w;
    }
  }, ie = class {
    static {
      this.prototype.isVector3 = true;
    }
    constructor(e = 0, t = 0, n = 0) {
      this.x = e, this.y = t, this.z = n;
    }
    set(e, t, n) {
      return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this.z = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setZ(e) {
      return this.z = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        default:
          throw new Error("THREE.Vector3: index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("THREE.Vector3: index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this.z = e.z, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this.z += e.z, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this.z += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this.z -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this.z *= e, this;
    }
    multiplyVectors(e, t) {
      return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
    }
    applyEuler(e) {
      return this.applyQuaternion(Kg.setFromEuler(e));
    }
    applyAxisAngle(e, t) {
      return this.applyQuaternion(Kg.setFromAxisAngle(e, t));
    }
    applyMatrix3(e) {
      let t = this.x, n = this.y, s = this.z, r = e.elements;
      return this.x = r[0] * t + r[3] * n + r[6] * s, this.y = r[1] * t + r[4] * n + r[7] * s, this.z = r[2] * t + r[5] * n + r[8] * s, this;
    }
    applyNormalMatrix(e) {
      return this.applyMatrix3(e).normalize();
    }
    applyMatrix4(e) {
      let t = this.x, n = this.y, s = this.z, r = e.elements, o = 1 / (r[3] * t + r[7] * n + r[11] * s + r[15]);
      return this.x = (r[0] * t + r[4] * n + r[8] * s + r[12]) * o, this.y = (r[1] * t + r[5] * n + r[9] * s + r[13]) * o, this.z = (r[2] * t + r[6] * n + r[10] * s + r[14]) * o, this;
    }
    applyQuaternion(e) {
      let t = this.x, n = this.y, s = this.z, r = e.x, o = e.y, a = e.z, f = e.w, c = 2 * (o * s - a * n), d = 2 * (a * t - r * s), u = 2 * (r * n - o * t);
      return this.x = t + f * c + o * u - a * d, this.y = n + f * d + a * c - r * u, this.z = s + f * u + r * d - o * c, this;
    }
    project(e) {
      return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
    }
    unproject(e) {
      return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
    }
    transformDirection(e) {
      let t = this.x, n = this.y, s = this.z, r = e.elements;
      return this.x = r[0] * t + r[4] * n + r[8] * s, this.y = r[1] * t + r[5] * n + r[9] * s, this.z = r[2] * t + r[6] * n + r[10] * s, this.normalize();
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
    }
    clamp(e, t) {
      return this.x = ei(this.x, e.x, t.x), this.y = ei(this.y, e.y, t.y), this.z = ei(this.z, e.z, t.z), this;
    }
    clampScalar(e, t) {
      return this.x = ei(this.x, e, t), this.y = ei(this.y, e, t), this.z = ei(this.z, e, t), this;
    }
    clampLength(e, t) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(ei(n, e, t));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
    }
    lerpVectors(e, t, n) {
      return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
    }
    cross(e) {
      return this.crossVectors(this, e);
    }
    crossVectors(e, t) {
      let n = e.x, s = e.y, r = e.z, o = t.x, a = t.y, f = t.z;
      return this.x = s * f - r * a, this.y = r * o - n * f, this.z = n * a - s * o, this;
    }
    projectOnVector(e) {
      let t = e.lengthSq();
      if (t === 0) return this.set(0, 0, 0);
      let n = e.dot(this) / t;
      return this.copy(e).multiplyScalar(n);
    }
    projectOnPlane(e) {
      return ju.copy(this).projectOnVector(e), this.sub(ju);
    }
    reflect(e) {
      return this.sub(ju.copy(e).multiplyScalar(2 * this.dot(e)));
    }
    angleTo(e) {
      let t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      let n = this.dot(e) / t;
      return Math.acos(ei(n, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let t = this.x - e.x, n = this.y - e.y, s = this.z - e.z;
      return t * t + n * n + s * s;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
    }
    setFromSpherical(e) {
      return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
    }
    setFromSphericalCoords(e, t, n) {
      let s = Math.sin(t) * e;
      return this.x = s * Math.sin(n), this.y = Math.cos(t) * e, this.z = s * Math.cos(n), this;
    }
    setFromCylindrical(e) {
      return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
    }
    setFromCylindricalCoords(e, t, n) {
      return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
    }
    setFromMatrixPosition(e) {
      let t = e.elements;
      return this.x = t[12], this.y = t[13], this.z = t[14], this;
    }
    setFromMatrixScale(e) {
      let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), s = this.setFromMatrixColumn(e, 2).length();
      return this.x = t, this.y = n, this.z = s, this;
    }
    setFromMatrixColumn(e, t) {
      return this.fromArray(e.elements, t * 4);
    }
    setFromMatrix3Column(e, t) {
      return this.fromArray(e.elements, t * 3);
    }
    setFromEuler(e) {
      return this.x = e._x, this.y = e._y, this.z = e._z, this;
    }
    setFromColor(e) {
      return this.x = e.r, this.y = e.g, this.z = e.b, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
    }
    fromBufferAttribute(e, t) {
      return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
    }
    randomDirection() {
      let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
      return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z;
    }
  }, ju = new ie(), Kg = new Cn(), Rt = class {
    static {
      this.prototype.isMatrix3 = true;
    }
    constructor(e, t, n, s, r, o, a, f, c) {
      this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, s, r, o, a, f, c);
    }
    set(e, t, n, s, r, o, a, f, c) {
      let d = this.elements;
      return d[0] = e, d[1] = s, d[2] = a, d[3] = t, d[4] = r, d[5] = f, d[6] = n, d[7] = o, d[8] = c, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(e) {
      let t = this.elements, n = e.elements;
      return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
    }
    extractBasis(e, t, n) {
      return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
    }
    setFromMatrix4(e) {
      let t = e.elements;
      return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      let n = e.elements, s = t.elements, r = this.elements, o = n[0], a = n[3], f = n[6], c = n[1], d = n[4], u = n[7], l = n[2], h = n[5], p = n[8], A = s[0], m = s[3], x = s[6], b = s[1], w = s[4], y = s[7], g = s[2], T = s[5], v = s[8];
      return r[0] = o * A + a * b + f * g, r[3] = o * m + a * w + f * T, r[6] = o * x + a * y + f * v, r[1] = c * A + d * b + u * g, r[4] = c * m + d * w + u * T, r[7] = c * x + d * y + u * v, r[2] = l * A + h * b + p * g, r[5] = l * m + h * w + p * T, r[8] = l * x + h * y + p * v, this;
    }
    multiplyScalar(e) {
      let t = this.elements;
      return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
    }
    determinant() {
      let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], o = e[4], a = e[5], f = e[6], c = e[7], d = e[8];
      return t * o * d - t * a * c - n * r * d + n * a * f + s * r * c - s * o * f;
    }
    invert() {
      let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], o = e[4], a = e[5], f = e[6], c = e[7], d = e[8], u = d * o - a * c, l = a * f - d * r, h = c * r - o * f, p = t * u + n * l + s * h;
      if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let A = 1 / p;
      return e[0] = u * A, e[1] = (s * c - d * n) * A, e[2] = (a * n - s * o) * A, e[3] = l * A, e[4] = (d * t - s * f) * A, e[5] = (s * r - a * t) * A, e[6] = h * A, e[7] = (n * f - c * t) * A, e[8] = (o * t - n * r) * A, this;
    }
    transpose() {
      let e, t = this.elements;
      return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
    }
    getNormalMatrix(e) {
      return this.setFromMatrix4(e).invert().transpose();
    }
    transposeIntoArray(e) {
      let t = this.elements;
      return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
    }
    setUvTransform(e, t, n, s, r, o, a) {
      let f = Math.cos(r), c = Math.sin(r);
      return this.set(n * f, n * c, -n * (f * o + c * a) + o + e, -s * c, s * f, -s * (-c * o + f * a) + a + t, 0, 0, 1), this;
    }
    scale(e, t) {
      return Ec("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Qu.makeScale(e, t)), this;
    }
    rotate(e) {
      return Ec("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Qu.makeRotation(-e)), this;
    }
    translate(e, t) {
      return Ec("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Qu.makeTranslation(e, t)), this;
    }
    makeTranslation(e, t) {
      return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
    }
    makeRotation(e) {
      let t = Math.cos(e), n = Math.sin(e);
      return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
    }
    makeScale(e, t) {
      return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
    }
    equals(e) {
      let t = this.elements, n = e.elements;
      for (let s = 0; s < 9; s++) if (t[s] !== n[s]) return false;
      return true;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      let n = this.elements;
      return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  }, Qu = new Rt(), _g = new Rt().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), $g = new Rt().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
  function _y() {
    let i = { enabled: true, workingColorSpace: Pc, spaces: {}, convert: function(s, r, o) {
      return this.enabled === false || r === o || !r || !o || (this.spaces[r].transfer === mi && (s.r = Zr(s.r), s.g = Zr(s.g), s.b = Zr(s.b)), this.spaces[r].primaries !== this.spaces[o].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === mi && (s.r = gl(s.r), s.g = gl(s.g), s.b = gl(s.b))), s;
    }, workingToColorSpace: function(s, r) {
      return this.convert(s, this.workingColorSpace, r);
    }, colorSpaceToWorking: function(s, r) {
      return this.convert(s, r, this.workingColorSpace);
    }, getPrimaries: function(s) {
      return this.spaces[s].primaries;
    }, getTransfer: function(s) {
      return s === _r ? Bc : this.spaces[s].transfer;
    }, getToneMappingMode: function(s) {
      return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
    }, getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
      return s.fromArray(this.spaces[r].luminanceCoefficients);
    }, define: function(s) {
      Object.assign(this.spaces, s);
    }, _getMatrix: function(s, r, o) {
      return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ);
    }, _getDrawingBufferColorSpace: function(s) {
      return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
    }, _getUnpackColorSpace: function(s = this.workingColorSpace) {
      return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
    } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
    return i.define({ [Pc]: { primaries: e, whitePoint: n, transfer: Bc, toXYZ: _g, fromXYZ: $g, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: Sn }, outputColorSpaceConfig: { drawingBufferColorSpace: Sn } }, [Sn]: { primaries: e, whitePoint: n, transfer: mi, toXYZ: _g, fromXYZ: $g, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: Sn } } }), i;
  }
  var Kt = _y();
  function Zr(i) {
    return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
  }
  function gl(i) {
    return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
  }
  var nl, jd = class {
    static getDataURL(e, t = "image/png") {
      if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
      let n;
      if (e instanceof HTMLCanvasElement) n = e;
      else {
        nl === void 0 && (nl = Lc("canvas")), nl.width = e.width, nl.height = e.height;
        let s = nl.getContext("2d");
        e instanceof ImageData ? s.putImageData(e, 0, 0) : s.drawImage(e, 0, 0, e.width, e.height), n = nl;
      }
      return n.toDataURL(t);
    }
    static sRGBToLinear(e) {
      if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
        let t = Lc("canvas");
        t.width = e.width, t.height = e.height;
        let n = t.getContext("2d");
        n.drawImage(e, 0, 0, e.width, e.height);
        let s = n.getImageData(0, 0, e.width, e.height), r = s.data;
        for (let o = 0; o < r.length; o++) r[o] = Zr(r[o] / 255) * 255;
        return n.putImageData(s, 0, 0), t;
      } else if (e.data) {
        let t = e.data.slice(0);
        for (let n = 0; n < t.length; n++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(Zr(t[n] / 255) * 255) : t[n] = Zr(t[n]);
        return { data: t, width: e.width, height: e.height };
      } else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
    }
  }, $y = 0, Ml = class {
    constructor(e = null) {
      this.isTextureSource = true, Object.defineProperty(this, "id", { value: $y++ }), this.uuid = Ul(), this.data = e, this.dataReady = true, this.version = 0;
    }
    getSize(e) {
      let t = this.data;
      return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width || 0, t.height || 0, t.depth || 0) : e.set(0, 0, 0), e;
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string";
      if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
      let n = { uuid: this.uuid, url: "" }, s = this.data;
      if (s !== null) {
        let r;
        if (Array.isArray(s)) {
          r = [];
          for (let o = 0, a = s.length; o < a; o++) s[o].isDataTexture ? r.push(Ju(s[o].image)) : r.push(Ju(s[o]));
        } else r = Ju(s);
        n.url = r;
      }
      return t || (e.images[this.uuid] = n), n;
    }
  };
  function Ju(i) {
    return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? jd.getDataURL(i) : i.data ? { data: Array.from(i.data), width: i.width, height: i.height, type: i.data.constructor.name } : (vt("Texture: Unable to serialize Texture."), {});
  }
  var ev = 0, Ku = new ie(), Xn = class i extends mr {
    constructor(e = i.DEFAULT_IMAGE, t = i.DEFAULT_MAPPING, n = pr, s = pr, r = Ji, o = Ss, a = vs, f = On, c = i.DEFAULT_ANISOTROPY, d = _r) {
      super(), this.isTexture = true, Object.defineProperty(this, "id", { value: ev++ }), this.uuid = Ul(), this.name = "", this.source = new Ml(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = f, this.offset = new Pt(0, 0), this.repeat = new Pt(1, 1), this.center = new Pt(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Rt(), this.generateMipmaps = true, this.mipmapsAutoUpdate = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = d, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = false, this.normalized = false;
    }
    get width() {
      return this.source.getSize(Ku).x;
    }
    get height() {
      return this.source.getSize(Ku).y;
    }
    get depth() {
      return this.source.getSize(Ku).z;
    }
    get image() {
      return this.source.data;
    }
    set image(e) {
      this.source.data = e;
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = true, this;
    }
    setValues(e) {
      for (let t in e) {
        let n = e[t];
        if (n === void 0) {
          vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);
          continue;
        }
        let s = this[t];
        if (s === void 0) {
          vt(`Texture.setValues(): property '${t}' does not exist.`);
          continue;
        }
        s && n && s.isVector2 && n.isVector2 || s && n && s.isVector3 && n.isVector3 || s && n && s.isMatrix3 && n.isMatrix3 ? s.copy(n) : this[t] = n;
      }
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string";
      if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
      let n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, normalized: this.normalized, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, mipmapsAutoUpdate: this.mipmapsAutoUpdate, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
      return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    transformUv(e) {
      if (this.mapping !== Wp) return e;
      if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
        case Io:
          e.x = e.x - Math.floor(e.x);
          break;
        case pr:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case Yd:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
      if (e.y < 0 || e.y > 1) switch (this.wrapT) {
        case Io:
          e.y = e.y - Math.floor(e.y);
          break;
        case pr:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case Yd:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
      return this.flipY && (e.y = 1 - e.y), e;
    }
    set needsUpdate(e) {
      e === true && (this.version++, this.source.needsUpdate = true);
    }
    set needsPMREMUpdate(e) {
      e === true && this.pmremVersion++;
    }
  };
  Xn.DEFAULT_IMAGE = null;
  Xn.DEFAULT_MAPPING = Wp;
  Xn.DEFAULT_ANISOTROPY = 1;
  var Oi = class {
    static {
      this.prototype.isVector4 = true;
    }
    constructor(e = 0, t = 0, n = 0, s = 1) {
      this.x = e, this.y = t, this.z = n, this.w = s;
    }
    get width() {
      return this.z;
    }
    set width(e) {
      this.z = e;
    }
    get height() {
      return this.w;
    }
    set height(e) {
      this.w = e;
    }
    set(e, t, n, s) {
      return this.x = e, this.y = t, this.z = n, this.w = s, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this.z = e, this.w = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setZ(e) {
      return this.z = e, this;
    }
    setW(e) {
      return this.w = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        case 3:
          this.w = t;
          break;
        default:
          throw new Error("THREE.Vector4: index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("THREE.Vector4: index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this.z += e, this.w += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
    }
    applyMatrix4(e) {
      let t = this.x, n = this.y, s = this.z, r = this.w, o = e.elements;
      return this.x = o[0] * t + o[4] * n + o[8] * s + o[12] * r, this.y = o[1] * t + o[5] * n + o[9] * s + o[13] * r, this.z = o[2] * t + o[6] * n + o[10] * s + o[14] * r, this.w = o[3] * t + o[7] * n + o[11] * s + o[15] * r, this;
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    setAxisAngleFromQuaternion(e) {
      this.w = 2 * Math.acos(e.w);
      let t = Math.sqrt(1 - e.w * e.w);
      return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
    }
    setAxisAngleFromRotationMatrix(e) {
      let t, n, s, r, f = e.elements, c = f[0], d = f[4], u = f[8], l = f[1], h = f[5], p = f[9], A = f[2], m = f[6], x = f[10];
      if (Math.abs(d - l) < 0.01 && Math.abs(u - A) < 0.01 && Math.abs(p - m) < 0.01) {
        if (Math.abs(d + l) < 0.1 && Math.abs(u + A) < 0.1 && Math.abs(p + m) < 0.1 && Math.abs(c + h + x - 3) < 0.1) return this.set(1, 0, 0, 0), this;
        t = Math.PI;
        let w = (c + 1) / 2, y = (h + 1) / 2, g = (x + 1) / 2, T = (d + l) / 4, v = (u + A) / 4, S = (p + m) / 4;
        return w > y && w > g ? w < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(w), s = T / n, r = v / n) : y > g ? y < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(y), n = T / s, r = S / s) : g < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(g), n = v / r, s = S / r), this.set(n, s, r, t), this;
      }
      let b = Math.sqrt((m - p) * (m - p) + (u - A) * (u - A) + (l - d) * (l - d));
      return Math.abs(b) < 1e-3 && (b = 1), this.x = (m - p) / b, this.y = (u - A) / b, this.z = (l - d) / b, this.w = Math.acos((c + h + x - 1) / 2), this;
    }
    setFromMatrixPosition(e) {
      let t = e.elements;
      return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
    }
    clamp(e, t) {
      return this.x = ei(this.x, e.x, t.x), this.y = ei(this.y, e.y, t.y), this.z = ei(this.z, e.z, t.z), this.w = ei(this.w, e.w, t.w), this;
    }
    clampScalar(e, t) {
      return this.x = ei(this.x, e, t), this.y = ei(this.y, e, t), this.z = ei(this.z, e, t), this.w = ei(this.w, e, t), this;
    }
    clampLength(e, t) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(ei(n, e, t));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
    }
    lerpVectors(e, t, n) {
      return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
    }
    fromBufferAttribute(e, t) {
      return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z, yield this.w;
    }
  }, Qd = class extends mr {
    constructor(e = 1, t = 1, n = {}) {
      super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: Ji, depthBuffer: true, stencilBuffer: false, resolveColorBuffer: true, resolveDepthBuffer: true, resolveStencilBuffer: true, storeMultisampledColorBuffer: true, storeMultisampledDepthBuffer: true, storeMultisampledStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false, useArrayDepthTexture: false }, n), this.isRenderTarget = true, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new Oi(0, 0, e, t), this.scissorTest = false, this.viewport = new Oi(0, 0, e, t), this.textures = [];
      let s = n.count;
      for (let r = 0; r < s; r++) this.textures[r] = new Xn({ width: e, height: t, depth: n.depth }), this.textures[r].isRenderTargetTexture = true, this.textures[r].renderTarget = this;
      this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveColorBuffer = n.resolveColorBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.storeMultisampledColorBuffer = n.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = n.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = n.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview, this.useArrayDepthTexture = n.useArrayDepthTexture;
    }
    _setTextureOptions(e = {}) {
      let t = { minFilter: Ji, generateMipmaps: false, flipY: false, internalFormat: null };
      e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
      for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(t);
    }
    get texture() {
      return this.textures[0];
    }
    set texture(e) {
      this.textures[0] = e;
    }
    set depthTexture(e) {
      this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e !== null && e.renderTarget === null && (e.renderTarget = this), this._depthTexture = e;
    }
    get depthTexture() {
      return this._depthTexture;
    }
    setSize(e, t, n = 1) {
      if (this.width !== e || this.height !== t || this.depth !== n) {
        this.width = e, this.height = t, this.depth = n;
        for (let s = 0, r = this.textures.length; s < r; s++) this.textures[s].image.width = e, this.textures[s].image.height = t, this.textures[s].image.depth = n, this.textures[s].isData3DTexture !== true && (this.textures[s].isArrayTexture = this.textures[s].image.depth > 1);
        this.dispose();
      }
      this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
      for (let t = 0, n = e.textures.length; t < n; t++) {
        this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = true, this.textures[t].renderTarget = this;
        let s = Object.assign({}, e.textures[t].image);
        this.textures[t].source = new Ml(s);
      }
      if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, e.depthTexture !== null) if (e.depthTexture.renderTarget === e) {
        let t = e.depthTexture.clone();
        t.renderTarget = null, this.depthTexture = t;
      } else this.depthTexture = e.depthTexture;
      else this.depthTexture = null;
      return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  }, Rn = class extends Qd {
    constructor(e = 1, t = 1, n = {}) {
      super(e, t, n), this.isWebGLRenderTarget = true;
    }
  }, Dc = class extends Xn {
    constructor(e = null, t = 1, n = 1, s = 1) {
      super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = Tn, this.minFilter = Tn, this.wrapR = pr, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
    }
    copy(e) {
      return super.copy(e), this.wrapR = e.wrapR, this;
    }
    addLayerUpdate(e) {
      this.layerUpdates.add(e);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  };
  var Jd = class extends Xn {
    constructor(e = null, t = 1, n = 1, s = 1) {
      super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = Tn, this.minFilter = Tn, this.wrapR = pr, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
    }
    copy(e) {
      return super.copy(e), this.wrapR = e.wrapR, this;
    }
  };
  var St = class i {
    static {
      this.prototype.isMatrix4 = true;
    }
    constructor(e, t, n, s, r, o, a, f, c, d, u, l, h, p, A, m) {
      this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, s, r, o, a, f, c, d, u, l, h, p, A, m);
    }
    set(e, t, n, s, r, o, a, f, c, d, u, l, h, p, A, m) {
      let x = this.elements;
      return x[0] = e, x[4] = t, x[8] = n, x[12] = s, x[1] = r, x[5] = o, x[9] = a, x[13] = f, x[2] = c, x[6] = d, x[10] = u, x[14] = l, x[3] = h, x[7] = p, x[11] = A, x[15] = m, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    clone() {
      return new i().fromArray(this.elements);
    }
    copy(e) {
      let t = this.elements, n = e.elements;
      return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
    }
    copyPosition(e) {
      let t = this.elements, n = e.elements;
      return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
    }
    setFromMatrix3(e) {
      let t = e.elements;
      return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
    }
    extractBasis(e, t, n) {
      return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), n.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
    }
    makeBasis(e, t, n) {
      return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
    }
    extractRotation(e) {
      if (e.determinantAffine() === 0) return this.identity();
      let t = this.elements, n = e.elements, s = 1 / sl.setFromMatrixColumn(e, 0).length(), r = 1 / sl.setFromMatrixColumn(e, 1).length(), o = 1 / sl.setFromMatrixColumn(e, 2).length();
      return t[0] = n[0] * s, t[1] = n[1] * s, t[2] = n[2] * s, t[3] = 0, t[4] = n[4] * r, t[5] = n[5] * r, t[6] = n[6] * r, t[7] = 0, t[8] = n[8] * o, t[9] = n[9] * o, t[10] = n[10] * o, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
    }
    makeRotationFromEuler(e) {
      let t = this.elements, n = e.x, s = e.y, r = e.z, o = Math.cos(n), a = Math.sin(n), f = Math.cos(s), c = Math.sin(s), d = Math.cos(r), u = Math.sin(r);
      if (e.order === "XYZ") {
        let l = o * d, h = o * u, p = a * d, A = a * u;
        t[0] = f * d, t[4] = -f * u, t[8] = c, t[1] = h + p * c, t[5] = l - A * c, t[9] = -a * f, t[2] = A - l * c, t[6] = p + h * c, t[10] = o * f;
      } else if (e.order === "YXZ") {
        let l = f * d, h = f * u, p = c * d, A = c * u;
        t[0] = l + A * a, t[4] = p * a - h, t[8] = o * c, t[1] = o * u, t[5] = o * d, t[9] = -a, t[2] = h * a - p, t[6] = A + l * a, t[10] = o * f;
      } else if (e.order === "ZXY") {
        let l = f * d, h = f * u, p = c * d, A = c * u;
        t[0] = l - A * a, t[4] = -o * u, t[8] = p + h * a, t[1] = h + p * a, t[5] = o * d, t[9] = A - l * a, t[2] = -o * c, t[6] = a, t[10] = o * f;
      } else if (e.order === "ZYX") {
        let l = o * d, h = o * u, p = a * d, A = a * u;
        t[0] = f * d, t[4] = p * c - h, t[8] = l * c + A, t[1] = f * u, t[5] = A * c + l, t[9] = h * c - p, t[2] = -c, t[6] = a * f, t[10] = o * f;
      } else if (e.order === "YZX") {
        let l = o * f, h = o * c, p = a * f, A = a * c;
        t[0] = f * d, t[4] = A - l * u, t[8] = p * u + h, t[1] = u, t[5] = o * d, t[9] = -a * d, t[2] = -c * d, t[6] = h * u + p, t[10] = l - A * u;
      } else if (e.order === "XZY") {
        let l = o * f, h = o * c, p = a * f, A = a * c;
        t[0] = f * d, t[4] = -u, t[8] = c * d, t[1] = l * u + A, t[5] = o * d, t[9] = h * u - p, t[2] = p * u - h, t[6] = a * d, t[10] = A * u + l;
      }
      return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
    }
    makeRotationFromQuaternion(e) {
      return this.compose(tv, e, iv);
    }
    lookAt(e, t, n) {
      let s = this.elements;
      return gs.subVectors(e, t), gs.lengthSq() === 0 && (gs.z = 1), gs.normalize(), So.crossVectors(n, gs), So.lengthSq() === 0 && (Math.abs(n.z) === 1 ? gs.x += 1e-4 : gs.z += 1e-4, gs.normalize(), So.crossVectors(n, gs)), So.normalize(), fd.crossVectors(gs, So), s[0] = So.x, s[4] = fd.x, s[8] = gs.x, s[1] = So.y, s[5] = fd.y, s[9] = gs.y, s[2] = So.z, s[6] = fd.z, s[10] = gs.z, this;
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      let n = e.elements, s = t.elements, r = this.elements, o = n[0], a = n[4], f = n[8], c = n[12], d = n[1], u = n[5], l = n[9], h = n[13], p = n[2], A = n[6], m = n[10], x = n[14], b = n[3], w = n[7], y = n[11], g = n[15], T = s[0], v = s[4], S = s[8], I = s[12], P = s[1], k = s[5], L = s[9], F = s[13], D = s[2], U = s[6], H = s[10], q = s[14], Y = s[3], X = s[7], se = s[11], le = s[15];
      return r[0] = o * T + a * P + f * D + c * Y, r[4] = o * v + a * k + f * U + c * X, r[8] = o * S + a * L + f * H + c * se, r[12] = o * I + a * F + f * q + c * le, r[1] = d * T + u * P + l * D + h * Y, r[5] = d * v + u * k + l * U + h * X, r[9] = d * S + u * L + l * H + h * se, r[13] = d * I + u * F + l * q + h * le, r[2] = p * T + A * P + m * D + x * Y, r[6] = p * v + A * k + m * U + x * X, r[10] = p * S + A * L + m * H + x * se, r[14] = p * I + A * F + m * q + x * le, r[3] = b * T + w * P + y * D + g * Y, r[7] = b * v + w * k + y * U + g * X, r[11] = b * S + w * L + y * H + g * se, r[15] = b * I + w * F + y * q + g * le, this;
    }
    multiplyScalar(e) {
      let t = this.elements;
      return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
    }
    determinant() {
      let e = this.elements, t = e[0], n = e[4], s = e[8], r = e[12], o = e[1], a = e[5], f = e[9], c = e[13], d = e[2], u = e[6], l = e[10], h = e[14], p = e[3], A = e[7], m = e[11], x = e[15], b = f * h - c * l, w = a * h - c * u, y = a * l - f * u, g = o * h - c * d, T = o * l - f * d, v = o * u - a * d;
      return t * (A * b - m * w + x * y) - n * (p * b - m * g + x * T) + s * (p * w - A * g + x * v) - r * (p * y - A * T + m * v);
    }
    determinantAffine() {
      let e = this.elements, t = e[0], n = e[4], s = e[8], r = e[1], o = e[5], a = e[9], f = e[2], c = e[6], d = e[10];
      return t * (o * d - a * c) - n * (r * d - a * f) + s * (r * c - o * f);
    }
    transpose() {
      let e = this.elements, t;
      return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
    }
    setPosition(e, t, n) {
      let s = this.elements;
      return e.isVector3 ? (s[12] = e.x, s[13] = e.y, s[14] = e.z) : (s[12] = e, s[13] = t, s[14] = n), this;
    }
    invert() {
      let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], o = e[4], a = e[5], f = e[6], c = e[7], d = e[8], u = e[9], l = e[10], h = e[11], p = e[12], A = e[13], m = e[14], x = e[15], b = t * a - n * o, w = t * f - s * o, y = t * c - r * o, g = n * f - s * a, T = n * c - r * a, v = s * c - r * f, S = d * A - u * p, I = d * m - l * p, P = d * x - h * p, k = u * m - l * A, L = u * x - h * A, F = l * x - h * m, D = b * F - w * L + y * k + g * P - T * I + v * S;
      if (D === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      let U = 1 / D;
      return e[0] = (a * F - f * L + c * k) * U, e[1] = (s * L - n * F - r * k) * U, e[2] = (A * v - m * T + x * g) * U, e[3] = (l * T - u * v - h * g) * U, e[4] = (f * P - o * F - c * I) * U, e[5] = (t * F - s * P + r * I) * U, e[6] = (m * y - p * v - x * w) * U, e[7] = (d * v - l * y + h * w) * U, e[8] = (o * L - a * P + c * S) * U, e[9] = (n * P - t * L - r * S) * U, e[10] = (p * T - A * y + x * b) * U, e[11] = (u * y - d * T - h * b) * U, e[12] = (a * I - o * k - f * S) * U, e[13] = (t * k - n * I + s * S) * U, e[14] = (A * w - p * g - m * b) * U, e[15] = (d * g - u * w + l * b) * U, this;
    }
    scale(e) {
      let t = this.elements, n = e.x, s = e.y, r = e.z;
      return t[0] *= n, t[4] *= s, t[8] *= r, t[1] *= n, t[5] *= s, t[9] *= r, t[2] *= n, t[6] *= s, t[10] *= r, t[3] *= n, t[7] *= s, t[11] *= r, this;
    }
    getMaxScaleOnAxis() {
      let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
      return Math.sqrt(Math.max(t, n, s));
    }
    makeTranslation(e, t, n) {
      return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
    }
    makeRotationX(e) {
      let t = Math.cos(e), n = Math.sin(e);
      return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
    }
    makeRotationY(e) {
      let t = Math.cos(e), n = Math.sin(e);
      return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
    }
    makeRotationZ(e) {
      let t = Math.cos(e), n = Math.sin(e);
      return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    makeRotationAxis(e, t) {
      let n = Math.cos(t), s = Math.sin(t), r = 1 - n, o = e.x, a = e.y, f = e.z, c = r * o, d = r * a;
      return this.set(c * o + n, c * a - s * f, c * f + s * a, 0, c * a + s * f, d * a + n, d * f - s * o, 0, c * f - s * a, d * f + s * o, r * f * f + n, 0, 0, 0, 0, 1), this;
    }
    makeScale(e, t, n) {
      return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
    }
    makeShear(e, t, n, s, r, o) {
      return this.set(1, n, r, 0, e, 1, o, 0, t, s, 1, 0, 0, 0, 0, 1), this;
    }
    compose(e, t, n) {
      let s = this.elements, r = t._x, o = t._y, a = t._z, f = t._w, c = r + r, d = o + o, u = a + a, l = r * c, h = r * d, p = r * u, A = o * d, m = o * u, x = a * u, b = f * c, w = f * d, y = f * u, g = n.x, T = n.y, v = n.z;
      return s[0] = (1 - (A + x)) * g, s[1] = (h + y) * g, s[2] = (p - w) * g, s[3] = 0, s[4] = (h - y) * T, s[5] = (1 - (l + x)) * T, s[6] = (m + b) * T, s[7] = 0, s[8] = (p + w) * v, s[9] = (m - b) * v, s[10] = (1 - (l + A)) * v, s[11] = 0, s[12] = e.x, s[13] = e.y, s[14] = e.z, s[15] = 1, this;
    }
    decompose(e, t, n) {
      let s = this.elements;
      e.x = s[12], e.y = s[13], e.z = s[14];
      let r = this.determinantAffine();
      if (r === 0) return n.set(1, 1, 1), t.identity(), this;
      let o = sl.set(s[0], s[1], s[2]).length(), a = sl.set(s[4], s[5], s[6]).length(), f = sl.set(s[8], s[9], s[10]).length();
      r < 0 && (o = -o), qs.copy(this);
      let c = 1 / o, d = 1 / a, u = 1 / f;
      return qs.elements[0] *= c, qs.elements[1] *= c, qs.elements[2] *= c, qs.elements[4] *= d, qs.elements[5] *= d, qs.elements[6] *= d, qs.elements[8] *= u, qs.elements[9] *= u, qs.elements[10] *= u, t.setFromRotationMatrix(qs), n.x = o, n.y = a, n.z = f, this;
    }
    makePerspective(e, t, n, s, r, o, a = Ds, f = false) {
      let c = this.elements, d = 2 * r / (t - e), u = 2 * r / (n - s), l = (t + e) / (t - e), h = (n + s) / (n - s), p, A;
      if (f) p = r / (o - r), A = o * r / (o - r);
      else if (a === Ds) p = -(o + r) / (o - r), A = -2 * o * r / (o - r);
      else if (a === bl) p = -o / (o - r), A = -o * r / (o - r);
      else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
      return c[0] = d, c[4] = 0, c[8] = l, c[12] = 0, c[1] = 0, c[5] = u, c[9] = h, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = p, c[14] = A, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
    }
    makeOrthographic(e, t, n, s, r, o, a = Ds, f = false) {
      let c = this.elements, d = 2 / (t - e), u = 2 / (n - s), l = -(t + e) / (t - e), h = -(n + s) / (n - s), p, A;
      if (f) p = 1 / (o - r), A = o / (o - r);
      else if (a === Ds) p = -2 / (o - r), A = -(o + r) / (o - r);
      else if (a === bl) p = -1 / (o - r), A = -r / (o - r);
      else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
      return c[0] = d, c[4] = 0, c[8] = 0, c[12] = l, c[1] = 0, c[5] = u, c[9] = 0, c[13] = h, c[2] = 0, c[6] = 0, c[10] = p, c[14] = A, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
    }
    equals(e) {
      let t = this.elements, n = e.elements;
      for (let s = 0; s < 16; s++) if (t[s] !== n[s]) return false;
      return true;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      let n = this.elements;
      return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
    }
  }, sl = new ie(), qs = new St(), tv = new ie(0, 0, 0), iv = new ie(1, 1, 1), So = new ie(), fd = new ie(), gs = new ie(), e2 = new St(), t2 = new Cn(), Ei = class i {
    constructor(e = 0, t = 0, n = 0, s = i.DEFAULT_ORDER) {
      this.isEuler = true, this._x = e, this._y = t, this._z = n, this._order = s;
    }
    get x() {
      return this._x;
    }
    set x(e) {
      this._x = e, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(e) {
      this._y = e, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(e) {
      this._z = e, this._onChangeCallback();
    }
    get order() {
      return this._order;
    }
    set order(e) {
      this._order = e, this._onChangeCallback();
    }
    set(e, t, n, s = this._order) {
      return this._x = e, this._y = t, this._z = n, this._order = s, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(e) {
      return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
    }
    setFromRotationMatrix(e, t = this._order, n = true) {
      let s = e.elements, r = s[0], o = s[4], a = s[8], f = s[1], c = s[5], d = s[9], u = s[2], l = s[6], h = s[10];
      switch (t) {
        case "XYZ":
          this._y = Math.asin(ei(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-d, h), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(l, c), this._z = 0);
          break;
        case "YXZ":
          this._x = Math.asin(-ei(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(a, h), this._z = Math.atan2(f, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
          break;
        case "ZXY":
          this._x = Math.asin(ei(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._y = Math.atan2(-u, h), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(f, r));
          break;
        case "ZYX":
          this._y = Math.asin(-ei(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(l, h), this._z = Math.atan2(f, r)) : (this._x = 0, this._z = Math.atan2(-o, c));
          break;
        case "YZX":
          this._z = Math.asin(ei(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._x = Math.atan2(-d, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(a, h));
          break;
        case "XZY":
          this._z = Math.asin(-ei(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(l, c), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-d, h), this._y = 0);
          break;
        default:
          vt("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
      }
      return this._order = t, n === true && this._onChangeCallback(), this;
    }
    setFromQuaternion(e, t, n) {
      return e2.makeRotationFromQuaternion(e), this.setFromRotationMatrix(e2, t, n);
    }
    setFromVector3(e, t = this._order) {
      return this.set(e.x, e.y, e.z, t);
    }
    reorder(e) {
      return t2.setFromEuler(this), this.setFromQuaternion(t2, e);
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
    }
    fromArray(e) {
      return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
    }
    _onChange(e) {
      return this._onChangeCallback = e, this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._order;
    }
  };
  Ei.DEFAULT_ORDER = "XYZ";
  var wl = class {
    constructor() {
      this.mask = 1;
    }
    set(e) {
      this.mask = (1 << e | 0) >>> 0;
    }
    enable(e) {
      this.mask |= 1 << e | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(e) {
      this.mask ^= 1 << e | 0;
    }
    disable(e) {
      this.mask &= ~(1 << e | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(e) {
      return (this.mask & e.mask) !== 0;
    }
    isEnabled(e) {
      return (this.mask & (1 << e | 0)) !== 0;
    }
  }, nv = 0, i2 = new ie(), rl = new Cn(), Gr = new St(), dd = new ie(), yc = new ie(), sv = new ie(), rv = new Cn(), n2 = new ie(1, 0, 0), s2 = new ie(0, 1, 0), r2 = new ie(0, 0, 1), o2 = { type: "added" }, ov = { type: "removed" }, ol = { type: "childadded", child: null }, _u = { type: "childremoved", child: null }, In = class i extends mr {
    constructor() {
      super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: nv++ }), this.uuid = Ul(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = i.DEFAULT_UP.clone();
      let e = new ie(), t = new Ei(), n = new Cn(), s = new ie(1, 1, 1);
      function r() {
        n.setFromEuler(t, false);
      }
      function o() {
        t.setFromQuaternion(n, void 0, false);
      }
      t._onChange(r), n._onChange(o), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: { configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true, enumerable: true, value: s }, modelViewMatrix: { value: new St() }, normalMatrix: { value: new Rt() } }), this.matrix = new St(), this.matrixWorld = new St(), this.matrixAutoUpdate = i.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new wl(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = false, this.userData = {}, this.pivot = null;
    }
    onBeforeShadow() {
    }
    onAfterShadow() {
    }
    onBeforeRender() {
    }
    onAfterRender() {
    }
    applyMatrix4(e) {
      this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
    }
    applyQuaternion(e) {
      return this.quaternion.premultiply(e), this;
    }
    setRotationFromAxisAngle(e, t) {
      this.quaternion.setFromAxisAngle(e, t);
    }
    setRotationFromEuler(e) {
      this.quaternion.setFromEuler(e, true);
    }
    setRotationFromMatrix(e) {
      this.quaternion.setFromRotationMatrix(e);
    }
    setRotationFromQuaternion(e) {
      this.quaternion.copy(e);
    }
    rotateOnAxis(e, t) {
      return rl.setFromAxisAngle(e, t), this.quaternion.multiply(rl), this;
    }
    rotateOnWorldAxis(e, t) {
      return rl.setFromAxisAngle(e, t), this.quaternion.premultiply(rl), this;
    }
    rotateX(e) {
      return this.rotateOnAxis(n2, e);
    }
    rotateY(e) {
      return this.rotateOnAxis(s2, e);
    }
    rotateZ(e) {
      return this.rotateOnAxis(r2, e);
    }
    translateOnAxis(e, t) {
      return i2.copy(e).applyQuaternion(this.quaternion), this.position.add(i2.multiplyScalar(t)), this;
    }
    translateX(e) {
      return this.translateOnAxis(n2, e);
    }
    translateY(e) {
      return this.translateOnAxis(s2, e);
    }
    translateZ(e) {
      return this.translateOnAxis(r2, e);
    }
    localToWorld(e) {
      return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(e) {
      return this.updateWorldMatrix(true, false), e.applyMatrix4(Gr.copy(this.matrixWorld).invert());
    }
    lookAt(e, t, n) {
      e.isVector3 ? dd.copy(e) : dd.set(e, t, n);
      let s = this.parent;
      this.updateWorldMatrix(true, false), yc.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Gr.lookAt(yc, dd, this.up) : Gr.lookAt(dd, yc, this.up), this.quaternion.setFromRotationMatrix(Gr), s && (Gr.extractRotation(s.matrixWorld), rl.setFromRotationMatrix(Gr), this.quaternion.premultiply(rl.invert()));
    }
    add(e) {
      if (arguments.length > 1) {
        for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
        return this;
      }
      return e === this ? (wt("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(o2), ol.child = e, this.dispatchEvent(ol), ol.child = null) : wt("Object3D.add: object not an instance of THREE.Object3D.", e), this);
    }
    remove(e) {
      if (arguments.length > 1) {
        for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
        return this;
      }
      let t = this.children.indexOf(e);
      return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(ov), _u.child = e, this.dispatchEvent(_u), _u.child = null), this;
    }
    removeFromParent() {
      let e = this.parent;
      return e !== null && e.remove(this), this;
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(e) {
      return this.updateWorldMatrix(true, false), Gr.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false), Gr.multiply(e.parent.matrixWorld)), e.applyMatrix4(Gr), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false, true), e.dispatchEvent(o2), ol.child = e, this.dispatchEvent(ol), ol.child = null, this;
    }
    getObjectById(e) {
      return this.getObjectByProperty("id", e);
    }
    getObjectByName(e) {
      return this.getObjectByProperty("name", e);
    }
    getObjectByProperty(e, t) {
      if (this[e] === t) return this;
      for (let n = 0, s = this.children.length; n < s; n++) {
        let o = this.children[n].getObjectByProperty(e, t);
        if (o !== void 0) return o;
      }
    }
    getObjectsByProperty(e, t, n = []) {
      this[e] === t && n.push(this);
      let s = this.children;
      for (let r = 0, o = s.length; r < o; r++) s[r].getObjectsByProperty(e, t, n);
      return n;
    }
    getWorldPosition(e) {
      return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
    }
    getWorldQuaternion(e) {
      return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(yc, e, sv), e;
    }
    getWorldScale(e) {
      return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(yc, rv, e), e;
    }
    getWorldDirection(e) {
      this.updateWorldMatrix(true, false);
      let t = this.matrixWorld.elements;
      return e.set(t[8], t[9], t[10]).normalize();
    }
    raycast() {
    }
    intersectsFrustum() {
      return true;
    }
    traverse(e) {
      e(this);
      let t = this.children;
      for (let n = 0, s = t.length; n < s; n++) t[n].traverse(e);
    }
    traverseVisible(e) {
      if (this.visible === false) return;
      e(this);
      let t = this.children;
      for (let n = 0, s = t.length; n < s; n++) t[n].traverseVisible(e);
    }
    traverseAncestors(e) {
      let t = this.parent;
      t !== null && (e(t), t.traverseAncestors(e));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale);
      let e = this.pivot;
      if (e !== null) {
        let t = e.x, n = e.y, s = e.z, r = this.matrix.elements;
        r[12] += t - r[0] * t - r[4] * n - r[8] * s, r[13] += n - r[1] * t - r[5] * n - r[9] * s, r[14] += s - r[2] * t - r[6] * n - r[10] * s;
      }
      this.matrixWorldNeedsUpdate = true;
    }
    updateMatrixWorld(e) {
      this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, e = true);
      let t = this.children;
      for (let n = 0, s = t.length; n < s; n++) t[n].updateMatrixWorld(e);
    }
    updateWorldMatrix(e, t, n = false) {
      let s = this.parent;
      if (e === true && s !== null && s.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || n) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, n = true), t === true) {
        let r = this.children;
        for (let o = 0, a = r.length; o < a; o++) r[o].updateWorldMatrix(false, true, n);
      }
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string", n = {};
      t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
      let s = {};
      s.uuid = this.uuid, s.type = this.type, s.name = this.name, s.castShadow = this.castShadow, s.receiveShadow = this.receiveShadow, s.visible = this.visible, s.frustumCulled = this.frustumCulled, s.renderOrder = this.renderOrder, s.static = this.static, s.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.pivot !== null && (s.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (s.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (s.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map((a) => ({ ...a, boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0, boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0 })), s.instanceInfo = this._instanceInfo.map((a) => ({ ...a })), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(), s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(e), s.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
      function r(a, f) {
        return a[f.uuid] === void 0 && (a[f.uuid] = f.toJSON(e)), f.uuid;
      }
      if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(e).uuid);
      else if (this.isMesh || this.isLine || this.isPoints) {
        s.geometry = r(e.geometries, this.geometry);
        let a = this.geometry.parameters;
        if (a !== void 0 && a.shapes !== void 0) {
          let f = a.shapes;
          if (Array.isArray(f)) for (let c = 0, d = f.length; c < d; c++) {
            let u = f[c];
            r(e.shapes, u);
          }
          else r(e.shapes, f);
        }
      }
      if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
        let a = [];
        for (let f = 0, c = this.material.length; f < c; f++) a.push(r(e.materials, this.material[f]));
        s.material = a;
      } else s.material = r(e.materials, this.material);
      if (this.children.length > 0) {
        s.children = [];
        for (let a = 0; a < this.children.length; a++) s.children.push(this.children[a].toJSON(e).object);
      }
      if (this.animations.length > 0) {
        s.animations = [];
        for (let a = 0; a < this.animations.length; a++) {
          let f = this.animations[a];
          s.animations.push(r(e.animations, f));
        }
      }
      if (t) {
        let a = o(e.geometries), f = o(e.materials), c = o(e.textures), d = o(e.images), u = o(e.shapes), l = o(e.skeletons), h = o(e.animations), p = o(e.nodes);
        a.length > 0 && (n.geometries = a), f.length > 0 && (n.materials = f), c.length > 0 && (n.textures = c), d.length > 0 && (n.images = d), u.length > 0 && (n.shapes = u), l.length > 0 && (n.skeletons = l), h.length > 0 && (n.animations = h), p.length > 0 && (n.nodes = p);
      }
      return n.object = s, n;
      function o(a) {
        let f = [];
        for (let c in a) {
          let d = a[c];
          delete d.metadata, f.push(d);
        }
        return f;
      }
    }
    clone(e) {
      return new this.constructor().copy(this, e);
    }
    copy(e, t = true) {
      if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === true) for (let n = 0; n < e.children.length; n++) {
        let s = e.children[n];
        this.add(s.clone());
      }
      return this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
  In.DEFAULT_UP = new ie(0, 1, 0);
  In.DEFAULT_MATRIX_AUTO_UPDATE = true;
  In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
  var zn = class extends In {
    constructor() {
      super(), this.isGroup = true, this.type = "Group";
    }
  }, av = { type: "move" }, Sl = class {
    constructor() {
      this._targetRay = null, this._grip = null, this._hand = null;
    }
    getHandSpace() {
      return this._hand === null && (this._hand = new zn(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
    }
    getTargetRaySpace() {
      return this._targetRay === null && (this._targetRay = new zn(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new ie(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new ie()), this._targetRay;
    }
    getGripSpace() {
      return this._grip === null && (this._grip = new zn(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new ie(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new ie(), this._grip.eventsEnabled = false), this._grip;
    }
    dispatchEvent(e) {
      return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
    }
    connect(e) {
      if (e && e.hand) {
        let t = this._hand;
        if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
      }
      return this.dispatchEvent({ type: "connected", data: e }), this;
    }
    disconnect(e) {
      return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
    }
    update(e, t, n) {
      let s = null, r = null, o = null, a = this._targetRay, f = this._grip, c = this._hand;
      if (e && t.session.visibilityState !== "visible-blurred") {
        if (c && e.hand) {
          o = true;
          for (let A of e.hand.values()) {
            let m = t.getJointPose(A, n), x = this._getHandJoint(c, A);
            m !== null && (x.matrix.fromArray(m.transform.matrix), x.matrix.decompose(x.position, x.quaternion, x.scale), x.matrixWorldNeedsUpdate = true, x.jointRadius = m.radius), x.visible = m !== null;
          }
          let d = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], l = d.position.distanceTo(u.position), h = 0.02, p = 5e-3;
          c.inputState.pinching && l > h + p ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !c.inputState.pinching && l <= h - p && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
        } else f !== null && e.gripSpace && (r = t.getPose(e.gripSpace, n), r !== null && (f.matrix.fromArray(r.transform.matrix), f.matrix.decompose(f.position, f.quaternion, f.scale), f.matrixWorldNeedsUpdate = true, r.linearVelocity ? (f.hasLinearVelocity = true, f.linearVelocity.copy(r.linearVelocity)) : f.hasLinearVelocity = false, r.angularVelocity ? (f.hasAngularVelocity = true, f.angularVelocity.copy(r.angularVelocity)) : f.hasAngularVelocity = false, f.eventsEnabled && f.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
        a !== null && (s = t.getPose(e.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (a.matrix.fromArray(s.transform.matrix), a.matrix.decompose(a.position, a.quaternion, a.scale), a.matrixWorldNeedsUpdate = true, s.linearVelocity ? (a.hasLinearVelocity = true, a.linearVelocity.copy(s.linearVelocity)) : a.hasLinearVelocity = false, s.angularVelocity ? (a.hasAngularVelocity = true, a.angularVelocity.copy(s.angularVelocity)) : a.hasAngularVelocity = false, this.dispatchEvent(av)));
      }
      return a !== null && (a.visible = s !== null), f !== null && (f.visible = r !== null), c !== null && (c.visible = o !== null), this;
    }
    _getHandJoint(e, t) {
      if (e.joints[t.jointName] === void 0) {
        let n = new zn();
        n.matrixAutoUpdate = false, n.visible = false, e.joints[t.jointName] = n, e.add(n);
      }
      return e.joints[t.jointName];
    }
  }, mx = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, To = { h: 0, s: 0, l: 0 }, hd = { h: 0, s: 0, l: 0 };
  function $u(i, e, t) {
    return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
  }
  var et = class {
    constructor(e, t, n) {
      return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
    }
    set(e, t, n) {
      if (t === void 0 && n === void 0) {
        let s = e;
        s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
      } else this.setRGB(e, t, n);
      return this;
    }
    setScalar(e) {
      return this.r = e, this.g = e, this.b = e, this;
    }
    setHex(e, t = Sn) {
      return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Kt.colorSpaceToWorking(this, t), this;
    }
    setRGB(e, t, n, s = Kt.workingColorSpace) {
      return this.r = e, this.g = t, this.b = n, Kt.colorSpaceToWorking(this, s), this;
    }
    setHSL(e, t, n, s = Kt.workingColorSpace) {
      if (e = tm(e, 1), t = ei(t, 0, 1), n = ei(n, 0, 1), t === 0) this.r = this.g = this.b = n;
      else {
        let r = n <= 0.5 ? n * (1 + t) : n + t - n * t, o = 2 * n - r;
        this.r = $u(o, r, e + 1 / 3), this.g = $u(o, r, e), this.b = $u(o, r, e - 1 / 3);
      }
      return Kt.colorSpaceToWorking(this, s), this;
    }
    setStyle(e, t = Sn) {
      function n(r) {
        r !== void 0 && parseFloat(r) < 1 && vt("Color: Alpha component of " + e + " will be ignored.");
      }
      let s;
      if (s = /^(\w+)\(([^\)]*)\)/.exec(e)) {
        let r, o = s[1], a = s[2];
        switch (o) {
          case "rgb":
          case "rgba":
            if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, t);
            if (r = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(100, parseFloat(r[1])) / 100, Math.min(100, parseFloat(r[2])) / 100, Math.min(100, parseFloat(r[3])) / 100, t);
            break;
          case "hsl":
          case "hsla":
            if (r = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t);
            break;
          default:
            vt("Color: Unknown color model " + e);
        }
      } else if (s = /^\#([A-Fa-f\d]+)$/.exec(e)) {
        let r = s[1], o = r.length;
        if (o === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
        if (o === 6) return this.setHex(parseInt(r, 16), t);
        vt("Color: Invalid hex color " + e);
      } else if (e && e.length > 0) return this.setColorName(e, t);
      return this;
    }
    setColorName(e, t = Sn) {
      let n = mx[e.toLowerCase()];
      return n !== void 0 ? this.setHex(n, t) : vt("Color: Unknown color " + e), this;
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(e) {
      return this.r = e.r, this.g = e.g, this.b = e.b, this;
    }
    copySRGBToLinear(e) {
      return this.r = Zr(e.r), this.g = Zr(e.g), this.b = Zr(e.b), this;
    }
    copyLinearToSRGB(e) {
      return this.r = gl(e.r), this.g = gl(e.g), this.b = gl(e.b), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(e = Sn) {
      return Kt.workingToColorSpace(Nn.copy(this), e), Math.round(ei(Nn.r * 255, 0, 255)) * 65536 + Math.round(ei(Nn.g * 255, 0, 255)) * 256 + Math.round(ei(Nn.b * 255, 0, 255));
    }
    getHexString(e = Sn) {
      return ("000000" + this.getHex(e).toString(16)).slice(-6);
    }
    getHSL(e, t = Kt.workingColorSpace) {
      Kt.workingToColorSpace(Nn.copy(this), t);
      let n = Nn.r, s = Nn.g, r = Nn.b, o = Math.max(n, s, r), a = Math.min(n, s, r), f, c, d = (a + o) / 2;
      if (a === o) f = 0, c = 0;
      else {
        let u = o - a;
        switch (c = d <= 0.5 ? u / (o + a) : u / (2 - o - a), o) {
          case n:
            f = (s - r) / u + (s < r ? 6 : 0);
            break;
          case s:
            f = (r - n) / u + 2;
            break;
          case r:
            f = (n - s) / u + 4;
            break;
        }
        f /= 6;
      }
      return e.h = f, e.s = c, e.l = d, e;
    }
    getRGB(e, t = Kt.workingColorSpace) {
      return Kt.workingToColorSpace(Nn.copy(this), t), e.r = Nn.r, e.g = Nn.g, e.b = Nn.b, e;
    }
    getStyle(e = Sn) {
      Kt.workingToColorSpace(Nn.copy(this), e);
      let t = Nn.r, n = Nn.g, s = Nn.b;
      return e !== Sn ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
    }
    offsetHSL(e, t, n) {
      return this.getHSL(To), this.setHSL(To.h + e, To.s + t, To.l + n);
    }
    add(e) {
      return this.r += e.r, this.g += e.g, this.b += e.b, this;
    }
    addColors(e, t) {
      return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
    }
    addScalar(e) {
      return this.r += e, this.g += e, this.b += e, this;
    }
    sub(e) {
      return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
    }
    multiply(e) {
      return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
    }
    multiplyScalar(e) {
      return this.r *= e, this.g *= e, this.b *= e, this;
    }
    lerp(e, t) {
      return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
    }
    lerpColors(e, t, n) {
      return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
    }
    lerpHSL(e, t) {
      this.getHSL(To), e.getHSL(hd);
      let n = Rc(To.h, hd.h, t), s = Rc(To.s, hd.s, t), r = Rc(To.l, hd.l, t);
      return this.setHSL(n, s, r), this;
    }
    setFromVector3(e) {
      return this.r = e.x, this.g = e.y, this.b = e.z, this;
    }
    applyMatrix3(e) {
      let t = this.r, n = this.g, s = this.b, r = e.elements;
      return this.r = r[0] * t + r[3] * n + r[6] * s, this.g = r[1] * t + r[4] * n + r[7] * s, this.b = r[2] * t + r[5] * n + r[8] * s, this;
    }
    equals(e) {
      return e.r === this.r && e.g === this.g && e.b === this.b;
    }
    fromArray(e, t = 0) {
      return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
    }
    fromBufferAttribute(e, t) {
      return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b;
    }
  }, Nn = new et();
  et.NAMES = mx;
  var Po = class extends In {
    constructor() {
      super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Ei(), this.environmentIntensity = 1, this.environmentRotation = new Ei(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
    }
    copy(e, t) {
      return super.copy(e, t), this.background = e.background !== null ? e.background.clone() : null, this.environment = e.environment !== null ? e.environment.clone() : null, this.fog = e.fog !== null ? e.fog.clone() : null, this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), this.overrideMaterial = e.overrideMaterial !== null ? e.overrideMaterial.clone() : null, this.matrixAutoUpdate = e.matrixAutoUpdate, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return this.fog !== null && (t.object.fog = this.fog.toJSON()), t.object.backgroundBlurriness = this.backgroundBlurriness, t.object.backgroundIntensity = this.backgroundIntensity, t.object.backgroundRotation = this.backgroundRotation.toArray(), t.object.environmentIntensity = this.environmentIntensity, t.object.environmentRotation = this.environmentRotation.toArray(), t;
    }
  }, Zs = new ie(), Vr = new ie(), ep = new ie(), Hr = new ie(), al = new ie(), ll = new ie(), a2 = new ie(), tp = new ie(), ip = new ie(), np = new ie(), sp = new Oi(), rp = new Oi(), op = new Oi(), Ro = class i {
    constructor(e = new ie(), t = new ie(), n = new ie()) {
      this.a = e, this.b = t, this.c = n;
    }
    static getNormal(e, t, n, s) {
      s.subVectors(n, t), Zs.subVectors(e, t), s.cross(Zs);
      let r = s.lengthSq();
      return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
    }
    static getBarycoord(e, t, n, s, r) {
      Zs.subVectors(s, t), Vr.subVectors(n, t), ep.subVectors(e, t);
      let o = Zs.dot(Zs), a = Zs.dot(Vr), f = Zs.dot(ep), c = Vr.dot(Vr), d = Vr.dot(ep), u = o * c - a * a;
      if (u === 0) return r.set(0, 0, 0), null;
      let l = 1 / u, h = (c * f - a * d) * l, p = (o * d - a * f) * l;
      return r.set(1 - h - p, p, h);
    }
    static containsPoint(e, t, n, s) {
      return this.getBarycoord(e, t, n, s, Hr) === null ? false : Hr.x >= 0 && Hr.y >= 0 && Hr.x + Hr.y <= 1;
    }
    static getInterpolation(e, t, n, s, r, o, a, f) {
      return this.getBarycoord(e, t, n, s, Hr) === null ? (f.x = 0, f.y = 0, "z" in f && (f.z = 0), "w" in f && (f.w = 0), null) : (f.setScalar(0), f.addScaledVector(r, Hr.x), f.addScaledVector(o, Hr.y), f.addScaledVector(a, Hr.z), f);
    }
    static getInterpolatedAttribute(e, t, n, s, r, o) {
      return sp.setScalar(0), rp.setScalar(0), op.setScalar(0), sp.fromBufferAttribute(e, t), rp.fromBufferAttribute(e, n), op.fromBufferAttribute(e, s), o.setScalar(0), o.addScaledVector(sp, r.x), o.addScaledVector(rp, r.y), o.addScaledVector(op, r.z), o;
    }
    static isFrontFacing(e, t, n, s) {
      return Zs.subVectors(n, t), Vr.subVectors(e, t), Zs.cross(Vr).dot(s) < 0;
    }
    set(e, t, n) {
      return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
    }
    setFromPointsAndIndices(e, t, n, s) {
      return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[s]), this;
    }
    setFromAttributeAndIndices(e, t, n, s) {
      return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, s), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
    }
    getArea() {
      return Zs.subVectors(this.c, this.b), Vr.subVectors(this.a, this.b), Zs.cross(Vr).length() * 0.5;
    }
    getMidpoint(e) {
      return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
    }
    getNormal(e) {
      return i.getNormal(this.a, this.b, this.c, e);
    }
    getPlane(e) {
      return e.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(e, t) {
      return i.getBarycoord(e, this.a, this.b, this.c, t);
    }
    getInterpolation(e, t, n, s, r) {
      return i.getInterpolation(e, this.a, this.b, this.c, t, n, s, r);
    }
    containsPoint(e) {
      return i.containsPoint(e, this.a, this.b, this.c);
    }
    isFrontFacing(e) {
      return i.isFrontFacing(this.a, this.b, this.c, e);
    }
    intersectsBox(e) {
      return e.intersectsTriangle(this);
    }
    closestPointToPoint(e, t) {
      let n = this.a, s = this.b, r = this.c, o, a;
      al.subVectors(s, n), ll.subVectors(r, n), tp.subVectors(e, n);
      let f = al.dot(tp), c = ll.dot(tp);
      if (f <= 0 && c <= 0) return t.copy(n);
      ip.subVectors(e, s);
      let d = al.dot(ip), u = ll.dot(ip);
      if (d >= 0 && u <= d) return t.copy(s);
      let l = f * u - d * c;
      if (l <= 0 && f >= 0 && d <= 0 && f - d > 0) return o = f / (f - d), t.copy(n).addScaledVector(al, o);
      np.subVectors(e, r);
      let h = al.dot(np), p = ll.dot(np);
      if (p >= 0 && h <= p) return t.copy(r);
      let A = h * c - f * p;
      if (A <= 0 && c >= 0 && p <= 0) return a = c / (c - p), t.copy(n).addScaledVector(ll, a);
      let m = d * p - h * u;
      if (m <= 0 && u - d >= 0 && h - p >= 0) return a2.subVectors(r, s), a = (u - d) / (u - d + (h - p)), t.copy(s).addScaledVector(a2, a);
      let x = 1 / (m + A + l);
      return o = A * x, a = l * x, t.copy(n).addScaledVector(al, o).addScaledVector(ll, a);
    }
    equals(e) {
      return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
    }
  }, an = class {
    constructor(e = new ie(1 / 0, 1 / 0, 1 / 0), t = new ie(-1 / 0, -1 / 0, -1 / 0)) {
      this.isBox3 = true, this.min = e, this.max = t;
    }
    set(e, t) {
      return this.min.copy(e), this.max.copy(t), this;
    }
    setFromArray(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(Ys.fromArray(e, t));
      return this;
    }
    setFromBufferAttribute(e) {
      this.makeEmpty();
      for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(Ys.fromBufferAttribute(e, t));
      return this;
    }
    setFromPoints(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
      return this;
    }
    setFromCenterAndSize(e, t) {
      let n = Ys.copy(t).multiplyScalar(0.5);
      return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
    }
    setFromObject(e, t = false) {
      return this.makeEmpty(), this.expandByObject(e, t);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.min.copy(e.min), this.max.copy(e.max), this;
    }
    makeEmpty() {
      return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(e) {
      return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(e) {
      return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
    }
    expandByPoint(e) {
      return this.min.min(e), this.max.max(e), this;
    }
    expandByVector(e) {
      return this.min.sub(e), this.max.add(e), this;
    }
    expandByScalar(e) {
      return this.min.addScalar(-e), this.max.addScalar(e), this;
    }
    expandByObject(e, t = false) {
      e.updateWorldMatrix(false, false);
      let n = e.geometry;
      if (n !== void 0) {
        let r = n.getAttribute("position");
        if (t === true && r !== void 0 && e.isInstancedMesh !== true && e.isBatchedMesh !== true) for (let o = 0, a = r.count; o < a; o++) e.isMesh === true ? e.getVertexPosition(o, Ys) : Ys.fromBufferAttribute(r, o), Ys.applyMatrix4(e.matrixWorld), this.expandByPoint(Ys);
        else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), ud.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), ud.copy(n.boundingBox)), ud.applyMatrix4(e.matrixWorld), this.union(ud);
      }
      let s = e.children;
      for (let r = 0, o = s.length; r < o; r++) this.expandByObject(s[r], t);
      return this;
    }
    containsPoint(e) {
      return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
    }
    containsBox(e) {
      return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
    }
    getParameter(e, t) {
      return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
    }
    intersectsBox(e) {
      return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
    }
    intersectsSphere(e) {
      return this.clampPoint(e.center, Ys), Ys.distanceToSquared(e.center) <= e.radius * e.radius;
    }
    intersectsPlane(e) {
      let t, n;
      return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
    }
    intersectsTriangle(e) {
      if (this.isEmpty()) return false;
      this.getCenter(vc), pd.subVectors(this.max, vc), cl.subVectors(e.a, vc), fl.subVectors(e.b, vc), dl.subVectors(e.c, vc), Co.subVectors(fl, cl), Eo.subVectors(dl, fl), na.subVectors(cl, dl);
      let t = [0, -Co.z, Co.y, 0, -Eo.z, Eo.y, 0, -na.z, na.y, Co.z, 0, -Co.x, Eo.z, 0, -Eo.x, na.z, 0, -na.x, -Co.y, Co.x, 0, -Eo.y, Eo.x, 0, -na.y, na.x, 0];
      return !ap(t, cl, fl, dl, pd) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !ap(t, cl, fl, dl, pd)) ? false : (md.crossVectors(Co, Eo), t = [md.x, md.y, md.z], ap(t, cl, fl, dl, pd));
    }
    clampPoint(e, t) {
      return t.copy(e).clamp(this.min, this.max);
    }
    distanceToPoint(e) {
      return this.clampPoint(e, Ys).distanceTo(e);
    }
    getBoundingSphere(e) {
      return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(Ys).length() * 0.5), e;
    }
    intersect(e) {
      return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
    }
    union(e) {
      return this.min.min(e.min), this.max.max(e.max), this;
    }
    applyMatrix4(e) {
      return this.isEmpty() ? this : (Wr[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Wr[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Wr[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Wr[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Wr[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Wr[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Wr[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Wr[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Wr), this);
    }
    translate(e) {
      return this.min.add(e), this.max.add(e), this;
    }
    equals(e) {
      return e.min.equals(this.min) && e.max.equals(this.max);
    }
    toJSON() {
      return { min: this.min.toArray(), max: this.max.toArray() };
    }
    fromJSON(e) {
      return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
    }
  }, Wr = [new ie(), new ie(), new ie(), new ie(), new ie(), new ie(), new ie(), new ie()], Ys = new ie(), ud = new an(), cl = new ie(), fl = new ie(), dl = new ie(), Co = new ie(), Eo = new ie(), na = new ie(), vc = new ie(), pd = new ie(), md = new ie(), sa = new ie();
  function ap(i, e, t, n, s) {
    for (let r = 0, o = i.length - 3; r <= o; r += 3) {
      sa.fromArray(i, r);
      let a = s.x * Math.abs(sa.x) + s.y * Math.abs(sa.y) + s.z * Math.abs(sa.z), f = e.dot(sa), c = t.dot(sa), d = n.dot(sa);
      if (Math.max(-Math.max(f, c, d), Math.min(f, c, d)) > a) return false;
    }
    return true;
  }
  var on = new ie(), Ad = new Pt(), lv = 0, un = class extends mr {
    constructor(e, t, n = false) {
      if (super(), Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: lv++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = lx, this.updateRanges = [], this.gpuType = ss, this.version = 0, this._normalizationScale = e !== void 0 ? nm(e) : void 0;
    }
    onUploadCallback() {
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    setUsage(e) {
      return this.usage = e, this;
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(e) {
      return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this._normalizationScale = e._normalizationScale, this;
    }
    copyAt(e, t, n) {
      e *= this.itemSize, n *= t.itemSize;
      for (let s = 0, r = this.itemSize; s < r; s++) this.array[e + s] = t.array[n + s];
      return this;
    }
    copyArray(e) {
      return this.array.set(e), this;
    }
    applyMatrix3(e) {
      if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) Ad.fromBufferAttribute(this, t), Ad.applyMatrix3(e), this.setXY(t, Ad.x, Ad.y);
      else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) on.fromBufferAttribute(this, t), on.applyMatrix3(e), this.setXYZ(t, on.x, on.y, on.z);
      return this;
    }
    applyMatrix4(e) {
      for (let t = 0, n = this.count; t < n; t++) on.fromBufferAttribute(this, t), on.applyMatrix4(e), this.setXYZ(t, on.x, on.y, on.z);
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, n = this.count; t < n; t++) on.fromBufferAttribute(this, t), on.applyNormalMatrix(e), this.setXYZ(t, on.x, on.y, on.z);
      return this;
    }
    transformDirection(e) {
      for (let t = 0, n = this.count; t < n; t++) on.fromBufferAttribute(this, t), on.transformDirection(e), this.setXYZ(t, on.x, on.y, on.z);
      return this;
    }
    set(e, t = 0) {
      return this.array.set(e, t), this;
    }
    getComponent(e, t) {
      let n = this.array[e * this.itemSize + t];
      return this.normalized && (n = this._denormalize(n)), n;
    }
    setComponent(e, t, n) {
      return this.normalized && (n = this._normalize(n)), this.array[e * this.itemSize + t] = n, this;
    }
    getX(e) {
      let t = this.array[e * this.itemSize];
      return this.normalized && (t = this._denormalize(t)), t;
    }
    setX(e, t) {
      return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize] = t, this;
    }
    getY(e) {
      let t = this.array[e * this.itemSize + 1];
      return this.normalized && (t = this._denormalize(t)), t;
    }
    setY(e, t) {
      return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 1] = t, this;
    }
    getZ(e) {
      let t = this.array[e * this.itemSize + 2];
      return this.normalized && (t = this._denormalize(t)), t;
    }
    setZ(e, t) {
      return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 2] = t, this;
    }
    getW(e) {
      let t = this.array[e * this.itemSize + 3];
      return this.normalized && (t = this._denormalize(t)), t;
    }
    setW(e, t) {
      return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 3] = t, this;
    }
    setXY(e, t, n) {
      return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n)), this.array[e + 0] = t, this.array[e + 1] = n, this;
    }
    setXYZ(e, t, n, s) {
      return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n), s = this._normalize(s)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = s, this;
    }
    setXYZW(e, t, n, s, r) {
      return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n), s = this._normalize(s), r = this._normalize(r)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = s, this.array[e + 3] = r, this;
    }
    onUpload(e) {
      return this.onUploadCallback = e, this;
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      let e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
      return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    _denormalize(e) {
      let t = this._normalizationScale;
      return t !== void 0 ? Math.max(e / t, -1) : ux(e, this.array);
    }
    _normalize(e) {
      let t = this._normalizationScale;
      return t !== void 0 ? Math.round(e * t) : px(e, this.array);
    }
  }, Ar = class extends un {
    constructor(e, t, n) {
      super(new Int8Array(e), t, n);
    }
  }, Xr = class extends un {
    constructor(e, t, n) {
      super(new Uint8Array(e), t, n);
    }
  };
  var Fc = class extends un {
    constructor(e, t, n) {
      super(new Uint16Array(e), t, n);
    }
  };
  var Nc = class extends un {
    constructor(e, t, n) {
      super(new Uint32Array(e), t, n);
    }
  };
  var qt = class extends un {
    constructor(e, t, n) {
      super(new Float32Array(e), t, n);
    }
  }, cv = new an(), Mc = new ie(), lp = new ie(), ys = class {
    constructor(e = new ie(), t = -1) {
      this.isSphere = true, this.center = e, this.radius = t;
    }
    set(e, t) {
      return this.center.copy(e), this.radius = t, this;
    }
    setFromPoints(e, t) {
      let n = this.center;
      t !== void 0 ? n.copy(t) : cv.setFromPoints(e).getCenter(n);
      let s = 0;
      for (let r = 0, o = e.length; r < o; r++) s = Math.max(s, n.distanceToSquared(e[r]));
      return this.radius = Math.sqrt(s), this;
    }
    copy(e) {
      return this.center.copy(e.center), this.radius = e.radius, this;
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), this.radius = -1, this;
    }
    containsPoint(e) {
      return e.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(e) {
      return e.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(e) {
      let t = this.radius + e.radius;
      return e.center.distanceToSquared(this.center) <= t * t;
    }
    intersectsBox(e) {
      return e.intersectsSphere(this);
    }
    intersectsPlane(e) {
      return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(e, t) {
      let n = this.center.distanceToSquared(e);
      return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
    }
    getBoundingBox(e) {
      return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
    }
    applyMatrix4(e) {
      return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
    }
    translate(e) {
      return this.center.add(e), this;
    }
    expandByPoint(e) {
      if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
      Mc.subVectors(e, this.center);
      let t = Mc.lengthSq();
      if (t > this.radius * this.radius) {
        let n = Math.sqrt(t), s = (n - this.radius) * 0.5;
        this.center.addScaledVector(Mc, s / n), this.radius += s;
      }
      return this;
    }
    union(e) {
      return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius, e.radius) : (lp.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Mc.copy(e.center).add(lp)), this.expandByPoint(Mc.copy(e.center).sub(lp))), this);
    }
    equals(e) {
      return e.center.equals(this.center) && e.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { radius: this.radius, center: this.center.toArray() };
    }
    fromJSON(e) {
      return this.radius = e.radius, this.center.fromArray(e.center), this;
    }
  }, fv = 0, Ls = new St(), cp = new In(), hl = new ie(), xs = new an(), wc = new an(), wn = new ie(), li = class i extends mr {
    constructor() {
      super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: fv++ }), this.uuid = Ul(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = false;
    }
    getIndex() {
      return this.index;
    }
    setIndex(e) {
      return Array.isArray(e) ? this.index = new (Fy(e) ? Nc : Fc)(e, 1) : this.index = e, this;
    }
    setIndirect(e, t = 0) {
      return this.indirect = e, this.indirectOffset = t, this;
    }
    getIndirect() {
      return this.indirect;
    }
    getAttribute(e) {
      return this.attributes[e];
    }
    setAttribute(e, t) {
      return this.attributes[e] = t, this;
    }
    deleteAttribute(e) {
      return delete this.attributes[e], this;
    }
    hasAttribute(e) {
      return this.attributes[e] !== void 0;
    }
    addGroup(e, t, n = 0) {
      this.groups.push({ start: e, count: t, materialIndex: n });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(e, t) {
      this.drawRange.start = e, this.drawRange.count = t;
    }
    applyMatrix4(e) {
      let t = this.attributes.position;
      t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
      let n = this.attributes.normal;
      if (n !== void 0) {
        let r = new Rt().getNormalMatrix(e);
        n.applyNormalMatrix(r), n.needsUpdate = true;
      }
      let s = this.attributes.tangent;
      return s !== void 0 && (s.transformDirection(e), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = true, this;
    }
    applyQuaternion(e) {
      return Ls.makeRotationFromQuaternion(e), this.applyMatrix4(Ls), this;
    }
    rotateX(e) {
      return Ls.makeRotationX(e), this.applyMatrix4(Ls), this;
    }
    rotateY(e) {
      return Ls.makeRotationY(e), this.applyMatrix4(Ls), this;
    }
    rotateZ(e) {
      return Ls.makeRotationZ(e), this.applyMatrix4(Ls), this;
    }
    translate(e, t, n) {
      return Ls.makeTranslation(e, t, n), this.applyMatrix4(Ls), this;
    }
    scale(e, t, n) {
      return Ls.makeScale(e, t, n), this.applyMatrix4(Ls), this;
    }
    lookAt(e) {
      return cp.lookAt(e), cp.updateMatrix(), this.applyMatrix4(cp.matrix), this;
    }
    center() {
      return this.computeBoundingBox(), this.boundingBox.getCenter(hl).negate(), this.translate(hl.x, hl.y, hl.z), this;
    }
    setFromPoints(e) {
      let t = this.getAttribute("position");
      if (t === void 0) {
        let n = [];
        for (let s = 0, r = e.length; s < r; s++) {
          let o = e[s];
          n.push(o.x, o.y, o.z || 0);
        }
        this.setAttribute("position", new qt(n, 3));
      } else {
        let n = Math.min(e.length, t.count);
        for (let s = 0; s < n; s++) {
          let r = e[s];
          t.setXYZ(s, r.x, r.y, r.z || 0);
        }
        e.length > t.count && vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = true;
      }
      return this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new an());
      let e = this.attributes.position, t = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new ie(-1 / 0, -1 / 0, -1 / 0), new ie(1 / 0, 1 / 0, 1 / 0));
        return;
      }
      if (e !== void 0) {
        if (this.boundingBox.setFromBufferAttribute(e), t) for (let n = 0, s = t.length; n < s; n++) {
          let r = t[n];
          xs.setFromBufferAttribute(r), this.morphTargetsRelative ? (wn.addVectors(this.boundingBox.min, xs.min), this.boundingBox.expandByPoint(wn), wn.addVectors(this.boundingBox.max, xs.max), this.boundingBox.expandByPoint(wn)) : (this.boundingBox.expandByPoint(xs.min), this.boundingBox.expandByPoint(xs.max));
        }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new ys());
      let e = this.attributes.position, t = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new ie(), 1 / 0);
        return;
      }
      if (e) {
        let n = this.boundingSphere.center;
        if (xs.setFromBufferAttribute(e), t) for (let r = 0, o = t.length; r < o; r++) {
          let a = t[r];
          wc.setFromBufferAttribute(a), this.morphTargetsRelative ? (wn.addVectors(xs.min, wc.min), xs.expandByPoint(wn), wn.addVectors(xs.max, wc.max), xs.expandByPoint(wn)) : (xs.expandByPoint(wc.min), xs.expandByPoint(wc.max));
        }
        xs.getCenter(n);
        let s = 0;
        for (let r = 0, o = e.count; r < o; r++) wn.fromBufferAttribute(e, r), s = Math.max(s, n.distanceToSquared(wn));
        if (t) for (let r = 0, o = t.length; r < o; r++) {
          let a = t[r], f = this.morphTargetsRelative;
          for (let c = 0, d = a.count; c < d; c++) wn.fromBufferAttribute(a, c), f && (hl.fromBufferAttribute(e, c), wn.add(hl)), s = Math.max(s, n.distanceToSquared(wn));
        }
        this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
      }
    }
    computeTangents() {
      let e = this.index, t = this.attributes;
      if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
        wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
        return;
      }
      let n = t.position, s = t.normal, r = t.uv, o = this.getAttribute("tangent");
      (o === void 0 || o.count !== n.count) && (o = new un(new Float32Array(4 * n.count), 4), this.setAttribute("tangent", o));
      let a = [], f = [], c = new Uint8Array(n.count);
      for (let I = 0; I < n.count; I++) a[I] = new ie(), f[I] = new ie();
      let d = new ie(), u = new ie(), l = new ie(), h = new Pt(), p = new Pt(), A = new Pt(), m = new ie(), x = new ie();
      function b(I, P, k) {
        c[I] = c[P] = c[k] = 1, d.fromBufferAttribute(n, I), u.fromBufferAttribute(n, P), l.fromBufferAttribute(n, k), h.fromBufferAttribute(r, I), p.fromBufferAttribute(r, P), A.fromBufferAttribute(r, k), u.sub(d), l.sub(d), p.sub(h), A.sub(h);
        let L = 1 / (p.x * A.y - A.x * p.y);
        isFinite(L) && (m.copy(u).multiplyScalar(A.y).addScaledVector(l, -p.y).multiplyScalar(L), x.copy(l).multiplyScalar(p.x).addScaledVector(u, -A.x).multiplyScalar(L), a[I].add(m), a[P].add(m), a[k].add(m), f[I].add(x), f[P].add(x), f[k].add(x));
      }
      let w = this.groups;
      w.length === 0 && (w = [{ start: 0, count: e.count }]);
      for (let I = 0, P = w.length; I < P; ++I) {
        let k = w[I], L = k.start, F = k.count;
        for (let D = L, U = L + F; D < U; D += 3) b(e.getX(D + 0), e.getX(D + 1), e.getX(D + 2));
      }
      let y = new ie(), g = new ie(), T = new ie(), v = new ie();
      function S(I) {
        T.fromBufferAttribute(s, I), v.copy(T);
        let P = a[I];
        y.copy(P), y.sub(T.multiplyScalar(T.dot(P))).normalize(), g.crossVectors(v, P);
        let L = g.dot(f[I]) < 0 ? -1 : 1;
        o.setXYZW(I, y.x, y.y, y.z, L);
      }
      for (let I = 0, P = n.count; I < P; ++I) c[I] && S(I);
      this._transformed = true;
    }
    computeVertexNormals() {
      let e = this.index, t = this.getAttribute("position");
      if (t !== void 0) {
        let n = this.getAttribute("normal");
        if (n === void 0 || n.count !== t.count) n = new un(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
        else for (let l = 0, h = n.count; l < h; l++) n.setXYZ(l, 0, 0, 0);
        let s = new ie(), r = new ie(), o = new ie(), a = new ie(), f = new ie(), c = new ie(), d = new ie(), u = new ie();
        if (e) for (let l = 0, h = e.count; l < h; l += 3) {
          let p = e.getX(l + 0), A = e.getX(l + 1), m = e.getX(l + 2);
          s.fromBufferAttribute(t, p), r.fromBufferAttribute(t, A), o.fromBufferAttribute(t, m), d.subVectors(o, r), u.subVectors(s, r), d.cross(u), a.fromBufferAttribute(n, p), f.fromBufferAttribute(n, A), c.fromBufferAttribute(n, m), a.add(d), f.add(d), c.add(d), n.setXYZ(p, a.x, a.y, a.z), n.setXYZ(A, f.x, f.y, f.z), n.setXYZ(m, c.x, c.y, c.z);
        }
        else for (let l = 0, h = t.count; l < h; l += 3) s.fromBufferAttribute(t, l + 0), r.fromBufferAttribute(t, l + 1), o.fromBufferAttribute(t, l + 2), d.subVectors(o, r), u.subVectors(s, r), d.cross(u), n.setXYZ(l + 0, d.x, d.y, d.z), n.setXYZ(l + 1, d.x, d.y, d.z), n.setXYZ(l + 2, d.x, d.y, d.z);
        this.normalizeNormals(), n.needsUpdate = true;
      }
    }
    normalizeNormals() {
      let e = this.attributes.normal;
      for (let t = 0, n = e.count; t < n; t++) wn.fromBufferAttribute(e, t), wn.normalize(), e.setXYZ(t, wn.x, wn.y, wn.z);
    }
    toNonIndexed() {
      function e(a, f) {
        let c = a.array, d = a.itemSize, u = a.normalized, l = new c.constructor(f.length * d), h = 0, p = 0;
        for (let A = 0, m = f.length; A < m; A++) {
          a.isInterleavedBufferAttribute ? h = f[A] * a.data.stride + a.offset : h = f[A] * d;
          for (let x = 0; x < d; x++) l[p++] = c[h++];
        }
        return new un(l, d, u);
      }
      if (this.index === null) return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
      let t = new i(), n = this.index.array, s = this.attributes;
      for (let a in s) {
        let f = s[a], c = e(f, n);
        t.setAttribute(a, c);
      }
      let r = this.morphAttributes;
      for (let a in r) {
        let f = [], c = r[a];
        for (let d = 0, u = c.length; d < u; d++) {
          let l = c[d], h = e(l, n);
          f.push(h);
        }
        t.morphAttributes[a] = f;
      }
      t.morphTargetsRelative = this.morphTargetsRelative;
      let o = this.groups;
      for (let a = 0, f = o.length; a < f; a++) {
        let c = o[a];
        t.addGroup(c.start, c.count, c.materialIndex);
      }
      return t;
    }
    toJSON() {
      let e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
      if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === true ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== true) {
        let f = this.parameters;
        for (let c in f) f[c] !== void 0 && (e[c] = f[c]);
        return e;
      }
      e.data = { attributes: {} };
      let t = this.index;
      t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
      let n = this.attributes;
      for (let f in n) {
        let c = n[f];
        e.data.attributes[f] = c.toJSON(e.data);
      }
      let s = {}, r = false;
      for (let f in this.morphAttributes) {
        let c = this.morphAttributes[f], d = [];
        for (let u = 0, l = c.length; u < l; u++) {
          let h = c[u];
          d.push(h.toJSON(e.data));
        }
        d.length > 0 && (s[f] = d, r = true);
      }
      r && (e.data.morphAttributes = s, e.data.morphTargetsRelative = this.morphTargetsRelative);
      let o = this.groups;
      o.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(o)));
      let a = this.boundingSphere;
      return a !== null && (e.data.boundingSphere = a.toJSON()), e;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
      let t = {};
      this.name = e.name;
      let n = e.index;
      n !== null && this.setIndex(n.clone());
      let s = e.attributes;
      for (let c in s) {
        let d = s[c];
        this.setAttribute(c, d.clone(t));
      }
      let r = e.morphAttributes;
      for (let c in r) {
        let d = [], u = r[c];
        for (let l = 0, h = u.length; l < h; l++) d.push(u[l].clone(t));
        this.morphAttributes[c] = d;
      }
      this.morphTargetsRelative = e.morphTargetsRelative;
      let o = e.groups;
      for (let c = 0, d = o.length; c < d; c++) {
        let u = o[c];
        this.addGroup(u.start, u.count, u.materialIndex);
      }
      let a = e.boundingBox;
      a !== null && (this.boundingBox = a.clone());
      let f = e.boundingSphere;
      return f !== null && (this.boundingSphere = f.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
  var fp = new ie(), dv = new ie(), hv = new Rt(), Xs = class {
    constructor(e = new ie(1, 0, 0), t = 0) {
      this.isPlane = true, this.normal = e, this.constant = t;
    }
    set(e, t) {
      return this.normal.copy(e), this.constant = t, this;
    }
    setComponents(e, t, n, s) {
      return this.normal.set(e, t, n), this.constant = s, this;
    }
    setFromNormalAndCoplanarPoint(e, t) {
      return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
    }
    setFromCoplanarPoints(e, t, n) {
      let s = fp.subVectors(n, t).cross(dv.subVectors(e, t)).normalize();
      return this.setFromNormalAndCoplanarPoint(s, e), this;
    }
    copy(e) {
      return this.normal.copy(e.normal), this.constant = e.constant, this;
    }
    normalize() {
      let e = 1 / this.normal.length();
      return this.normal.multiplyScalar(e), this.constant *= e, this;
    }
    negate() {
      return this.constant *= -1, this.normal.negate(), this;
    }
    distanceToPoint(e) {
      return this.normal.dot(e) + this.constant;
    }
    distanceToSphere(e) {
      return this.distanceToPoint(e.center) - e.radius;
    }
    projectPoint(e, t) {
      return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
    }
    intersectLine(e, t, n = true) {
      let s = e.delta(fp), r = this.normal.dot(s);
      if (r === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
      let o = -(e.start.dot(this.normal) + this.constant) / r;
      return n === true && (o < 0 || o > 1) ? null : t.copy(e.start).addScaledVector(s, o);
    }
    intersectsLine(e) {
      let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
      return t < 0 && n > 0 || n < 0 && t > 0;
    }
    intersectsBox(e) {
      return e.intersectsPlane(this);
    }
    intersectsSphere(e) {
      return e.intersectsPlane(this);
    }
    coplanarPoint(e) {
      return e.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(e, t) {
      let n = t || hv.getNormalMatrix(e), s = this.coplanarPoint(fp).applyMatrix4(e), r = this.normal.applyMatrix3(n).normalize();
      return this.constant = -s.dot(r), this;
    }
    translate(e) {
      return this.constant -= e.dot(this.normal), this;
    }
    equals(e) {
      return e.normal.equals(this.normal) && e.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { normal: this.normal.toArray(), constant: this.constant };
    }
    fromJSON(e) {
      return this.normal.fromArray(e.normal), this.constant = e.constant, this;
    }
  }, uv = 0, js = class extends mr {
    constructor() {
      super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: uv++ }), this.uuid = Ul(), this.name = "", this.type = "Material", this.blending = Ll, this.side = Fo, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Dp, this.blendDst = Fp, this.blendEquation = ma, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new et(0, 0, 0), this.blendAlpha = 0, this.depthFunc = xl, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = ix, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = zd, this.stencilZFail = zd, this.stencilZPass = zd, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(e) {
      this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
    }
    onBeforeRender() {
    }
    onBeforeCompile() {
    }
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(e) {
      if (e !== void 0) for (let t in e) {
        let n = e[t];
        if (n === void 0) {
          vt(`Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        let s = this[t];
        if (s === void 0) {
          vt(`Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(n) : s && s.isVector2 && n && n.isVector2 || s && s.isEuler && n && n.isEuler || s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[t] = n;
      }
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string";
      t && (e = { textures: {}, images: {} });
      let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
      n.uuid = this.uuid, n.type = this.type, n.blending = this.blending, n.side = this.side, n.shadowSide = this.shadowSide, n.vertexColors = this.vertexColors, n.opacity = this.opacity, n.transparent = this.transparent, n.blendSrc = this.blendSrc, n.blendDst = this.blendDst, n.blendEquation = this.blendEquation, n.blendSrcAlpha = this.blendSrcAlpha, n.blendDstAlpha = this.blendDstAlpha, n.blendEquationAlpha = this.blendEquationAlpha, n.blendColor = this.blendColor.getHex(), n.blendAlpha = this.blendAlpha, n.depthFunc = this.depthFunc, n.depthTest = this.depthTest, n.depthWrite = this.depthWrite, n.colorWrite = this.colorWrite, n.clipIntersection = this.clipIntersection, n.clipShadows = this.clipShadows, n.stencilWriteMask = this.stencilWriteMask, n.stencilFunc = this.stencilFunc, n.stencilRef = this.stencilRef, n.stencilFuncMask = this.stencilFuncMask, n.stencilFail = this.stencilFail, n.stencilZFail = this.stencilZFail, n.stencilZPass = this.stencilZPass, n.stencilWrite = this.stencilWrite, n.polygonOffset = this.polygonOffset, n.polygonOffsetFactor = this.polygonOffsetFactor, n.polygonOffsetUnits = this.polygonOffsetUnits, n.dithering = this.dithering, n.alphaTest = this.alphaTest, n.alphaHash = this.alphaHash, n.alphaToCoverage = this.alphaToCoverage, n.premultipliedAlpha = this.premultipliedAlpha, n.forceSinglePass = this.forceSinglePass, n.allowOverride = this.allowOverride, n.visible = this.visible, n.toneMapped = this.toneMapped, n.name = this.name, this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (n.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (n.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (n.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (n.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (n.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (n.clippingPlanes = this.clippingPlanes.map((r) => r.toJSON())), this.rotation !== void 0 && (n.rotation = this.rotation), this.depthPacking !== void 0 && (n.depthPacking = this.depthPacking), this.linewidth !== void 0 && (n.linewidth = this.linewidth), this.linecap !== void 0 && (n.linecap = this.linecap), this.linejoin !== void 0 && (n.linejoin = this.linejoin), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.wireframe !== void 0 && (n.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (n.flatShading = this.flatShading), this.fog !== void 0 && (n.fog = this.fog), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
      function s(r) {
        let o = [];
        for (let a in r) {
          let f = r[a];
          delete f.metadata, o.push(f);
        }
        return o;
      }
      if (t) {
        let r = s(e.textures), o = s(e.images);
        r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o);
      }
      return n;
    }
    fromJSON(e, t) {
      if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new et().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((n) => new Xs().fromJSON(n))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
        let n = e.normalScale;
        Array.isArray(n) === false && (n = [n, n]), this.normalScale = new Pt().fromArray(n);
      }
      return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new Pt().fromArray(e.clearcoatNormalScale)), e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
      let t = e.clippingPlanes, n = null;
      if (t !== null) {
        let s = t.length;
        n = new Array(s);
        for (let r = 0; r !== s; ++r) n[r] = t[r].clone();
      }
      return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
  };
  var qr = new ie(), dp = new ie(), gd = new ie(), xd = new ie(), Tl = class {
    constructor(e = new ie(), t = new ie(0, 0, -1)) {
      this.origin = e, this.direction = t;
    }
    set(e, t) {
      return this.origin.copy(e), this.direction.copy(t), this;
    }
    copy(e) {
      return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
    }
    at(e, t) {
      return t.copy(this.origin).addScaledVector(this.direction, e);
    }
    lookAt(e) {
      return this.direction.copy(e).sub(this.origin).normalize(), this;
    }
    recast(e) {
      return this.origin.copy(this.at(e, qr)), this;
    }
    closestPointToPoint(e, t) {
      t.subVectors(e, this.origin);
      let n = t.dot(this.direction);
      return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
    }
    distanceToPoint(e) {
      return Math.sqrt(this.distanceSqToPoint(e));
    }
    distanceSqToPoint(e) {
      let t = qr.subVectors(e, this.origin).dot(this.direction);
      return t < 0 ? this.origin.distanceToSquared(e) : (qr.copy(this.origin).addScaledVector(this.direction, t), qr.distanceToSquared(e));
    }
    distanceSqToSegment(e, t, n, s) {
      dp.copy(e).add(t).multiplyScalar(0.5), gd.copy(t).sub(e).normalize(), xd.copy(this.origin).sub(dp);
      let r = e.distanceTo(t) * 0.5, o = -this.direction.dot(gd), a = xd.dot(this.direction), f = -xd.dot(gd), c = xd.lengthSq(), d = Math.abs(1 - o * o), u, l, h, p;
      if (d > 0) if (u = o * f - a, l = o * a - f, p = r * d, u >= 0) if (l >= -p) if (l <= p) {
        let A = 1 / d;
        u *= A, l *= A, h = u * (u + o * l + 2 * a) + l * (o * u + l + 2 * f) + c;
      } else l = r, u = Math.max(0, -(o * l + a)), h = -u * u + l * (l + 2 * f) + c;
      else l = -r, u = Math.max(0, -(o * l + a)), h = -u * u + l * (l + 2 * f) + c;
      else l <= -p ? (u = Math.max(0, -(-o * r + a)), l = u > 0 ? -r : Math.min(Math.max(-r, -f), r), h = -u * u + l * (l + 2 * f) + c) : l <= p ? (u = 0, l = Math.min(Math.max(-r, -f), r), h = l * (l + 2 * f) + c) : (u = Math.max(0, -(o * r + a)), l = u > 0 ? r : Math.min(Math.max(-r, -f), r), h = -u * u + l * (l + 2 * f) + c);
      else l = o > 0 ? -r : r, u = Math.max(0, -(o * l + a)), h = -u * u + l * (l + 2 * f) + c;
      return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(dp).addScaledVector(gd, l), h;
    }
    intersectSphere(e, t) {
      if (e.radius < 0) return null;
      qr.subVectors(e.center, this.origin);
      let n = qr.dot(this.direction), s = qr.dot(qr) - n * n, r = e.radius * e.radius;
      if (s > r) return null;
      let o = Math.sqrt(r - s), a = n - o, f = n + o;
      return f < 0 ? null : a < 0 ? this.at(f, t) : this.at(a, t);
    }
    intersectsSphere(e) {
      return e.radius < 0 ? false : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
    }
    distanceToPlane(e) {
      let t = e.normal.dot(this.direction);
      if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
      let n = -(this.origin.dot(e.normal) + e.constant) / t;
      return n >= 0 ? n : null;
    }
    intersectPlane(e, t) {
      let n = this.distanceToPlane(e);
      return n === null ? null : this.at(n, t);
    }
    intersectsPlane(e) {
      let t = e.distanceToPoint(this.origin);
      return t === 0 || e.normal.dot(this.direction) * t < 0;
    }
    intersectBox(e, t) {
      let n, s, r, o, a, f, c = 1 / this.direction.x, d = 1 / this.direction.y, u = 1 / this.direction.z, l = this.origin;
      return c >= 0 ? (n = (e.min.x - l.x) * c, s = (e.max.x - l.x) * c) : (n = (e.max.x - l.x) * c, s = (e.min.x - l.x) * c), d >= 0 ? (r = (e.min.y - l.y) * d, o = (e.max.y - l.y) * d) : (r = (e.max.y - l.y) * d, o = (e.min.y - l.y) * d), n > o || r > s || ((r > n || isNaN(n)) && (n = r), (o < s || isNaN(s)) && (s = o), u >= 0 ? (a = (e.min.z - l.z) * u, f = (e.max.z - l.z) * u) : (a = (e.max.z - l.z) * u, f = (e.min.z - l.z) * u), n > f || a > s) || ((a > n || n !== n) && (n = a), (f < s || s !== s) && (s = f), s < 0) ? null : this.at(n >= 0 ? n : s, t);
    }
    intersectsBox(e) {
      return this.intersectBox(e, qr) !== null;
    }
    intersectTriangle(e, t, n, s, r) {
      let o = this.origin, a = this.direction, f = a.x, c = a.y, d = a.z, u = e.x - o.x, l = e.y - o.y, h = e.z - o.z, p = t.x - o.x, A = t.y - o.y, m = t.z - o.z, x = n.x - o.x, b = n.y - o.y, w = n.z - o.z, y = Math.abs(f), g = Math.abs(c), T = Math.abs(d), v, S, I, P, k, L, F, D, U, H, q, Y;
      if (y >= g && y >= T ? (I = f, L = u, U = p, Y = x, f >= 0 ? (v = c, S = d, P = l, k = h, F = A, D = m, H = b, q = w) : (v = d, S = c, P = h, k = l, F = m, D = A, H = w, q = b)) : g >= T ? (I = c, L = l, U = A, Y = b, c >= 0 ? (v = d, S = f, P = h, k = u, F = m, D = p, H = w, q = x) : (v = f, S = d, P = u, k = h, F = p, D = m, H = x, q = w)) : (I = d, L = h, U = m, Y = w, d >= 0 ? (v = f, S = c, P = u, k = l, F = p, D = A, H = x, q = b) : (v = c, S = f, P = l, k = u, F = A, D = p, H = b, q = x)), I === 0) return null;
      let X = v / I, se = S / I, le = 1 / I, ye = P - X * L, Pe = k - se * L, _ = F - X * U, re = D - se * U, Ce = H - X * Y, me = q - se * Y, Ae = Ce * re - me * _, ne = ye * me - Pe * Ce, Oe = _ * Pe - re * ye;
      if (s) {
        if (Ae < 0 || ne < 0 || Oe < 0) return null;
      } else if ((Ae < 0 || ne < 0 || Oe < 0) && (Ae > 0 || ne > 0 || Oe > 0)) return null;
      let pe = Ae + ne + Oe;
      if (pe === 0) return null;
      let pt = le * (Ae * L + ne * U + Oe * Y);
      return (pe > 0 ? pt < 0 : pt > 0) ? null : this.at(pt / pe, r);
    }
    applyMatrix4(e) {
      return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
    }
    equals(e) {
      return e.origin.equals(this.origin) && e.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }, ln = class extends js {
    constructor(e) {
      super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new et(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ei(), this.combine = _c, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
    }
  }, l2 = new St(), ra = new Tl(), bd = new ys(), c2 = new ie(), yd = new ie(), vd = new ie(), Md = new ie(), hp = new ie(), wd = new ie(), f2 = new ie(), Sd = new ie(), ci = class extends In {
    constructor(e = new li(), t = new ln()) {
      super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
    }
    copy(e, t) {
      return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
    }
    updateMorphTargets() {
      let t = this.geometry.morphAttributes, n = Object.keys(t);
      if (n.length > 0) {
        let s = t[n[0]];
        if (s !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let r = 0, o = s.length; r < o; r++) {
            let a = s[r].name || String(r);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
          }
        }
      }
    }
    getVertexPosition(e, t) {
      let n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative;
      t.fromBufferAttribute(s, e);
      let a = this.morphTargetInfluences;
      if (r && a) {
        wd.set(0, 0, 0);
        for (let f = 0, c = r.length; f < c; f++) {
          let d = a[f], u = r[f];
          d !== 0 && (hp.fromBufferAttribute(u, e), o ? wd.addScaledVector(hp, d) : wd.addScaledVector(hp.sub(t), d));
        }
        t.add(wd);
      }
      return t;
    }
    intersectsFrustum(e) {
      return e.intersectsObject(this);
    }
    raycast(e, t) {
      let n = this.geometry, s = this.material, r = this.matrixWorld;
      s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), bd.copy(n.boundingSphere), bd.applyMatrix4(r), ra.copy(e.ray).recast(e.near), !(bd.containsPoint(ra.origin) === false && (ra.intersectSphere(bd, c2) === null || ra.origin.distanceToSquared(c2) > (e.far - e.near) ** 2)) && (l2.copy(r).invert(), ra.copy(e.ray).applyMatrix4(l2), !(n.boundingBox !== null && ra.intersectsBox(n.boundingBox) === false) && this._computeIntersections(e, t, ra)));
    }
    _computeIntersections(e, t, n) {
      let s, r = this.geometry, o = this.material, a = r.index, f = r.attributes.position, c = r.attributes.uv, d = r.attributes.uv1, u = r.attributes.normal, l = r.groups, h = r.drawRange;
      if (a !== null) if (Array.isArray(o)) for (let p = 0, A = l.length; p < A; p++) {
        let m = l[p], x = o[m.materialIndex], b = Math.max(m.start, h.start), w = Math.min(a.count, Math.min(m.start + m.count, h.start + h.count));
        for (let y = b, g = w; y < g; y += 3) {
          let T = a.getX(y), v = a.getX(y + 1), S = a.getX(y + 2);
          s = Td(this, x, e, n, c, d, u, T, v, S), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = m.materialIndex, t.push(s));
        }
      }
      else {
        let p = Math.max(0, h.start), A = Math.min(a.count, h.start + h.count);
        for (let m = p, x = A; m < x; m += 3) {
          let b = a.getX(m), w = a.getX(m + 1), y = a.getX(m + 2);
          s = Td(this, o, e, n, c, d, u, b, w, y), s && (s.faceIndex = Math.floor(m / 3), t.push(s));
        }
      }
      else if (f !== void 0) if (Array.isArray(o)) for (let p = 0, A = l.length; p < A; p++) {
        let m = l[p], x = o[m.materialIndex], b = Math.max(m.start, h.start), w = Math.min(f.count, Math.min(m.start + m.count, h.start + h.count));
        for (let y = b, g = w; y < g; y += 3) {
          let T = y, v = y + 1, S = y + 2;
          s = Td(this, x, e, n, c, d, u, T, v, S), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = m.materialIndex, t.push(s));
        }
      }
      else {
        let p = Math.max(0, h.start), A = Math.min(f.count, h.start + h.count);
        for (let m = p, x = A; m < x; m += 3) {
          let b = m, w = m + 1, y = m + 2;
          s = Td(this, o, e, n, c, d, u, b, w, y), s && (s.faceIndex = Math.floor(m / 3), t.push(s));
        }
      }
    }
  };
  function pv(i, e, t, n, s, r, o, a) {
    let f;
    if (e.side === Jn ? f = n.intersectTriangle(o, r, s, true, a) : f = n.intersectTriangle(s, r, o, e.side === Fo, a), f === null) return null;
    Sd.copy(a), Sd.applyMatrix4(i.matrixWorld);
    let c = t.ray.origin.distanceTo(Sd);
    return c < t.near || c > t.far ? null : { distance: c, point: Sd.clone(), object: i };
  }
  function Td(i, e, t, n, s, r, o, a, f, c) {
    i.getVertexPosition(a, yd), i.getVertexPosition(f, vd), i.getVertexPosition(c, Md);
    let d = pv(i, e, t, n, yd, vd, Md, f2);
    if (d) {
      let u = new ie();
      Ro.getBarycoord(f2, yd, vd, Md, u), s && (d.uv = Ro.getInterpolatedAttribute(s, a, f, c, u, new Pt())), r && (d.uv1 = Ro.getInterpolatedAttribute(r, a, f, c, u, new Pt())), o && (d.normal = Ro.getInterpolatedAttribute(o, a, f, c, u, new ie()), d.normal.dot(n.direction) > 0 && d.normal.multiplyScalar(-1));
      let l = { a, b: f, c, normal: new ie(), materialIndex: 0 };
      Ro.getNormal(yd, vd, Md, l.normal), d.face = l, d.barycoord = u;
    }
    return d;
  }
  var ns = class extends Xn {
    constructor(e = null, t = 1, n = 1, s, r, o, a, f, c = Tn, d = Tn, u, l) {
      super(null, o, a, f, c, d, s, r, u, l), this.isDataTexture = true, this.image = { data: e, width: t, height: n }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
    }
  };
  var Cl = class extends un {
    constructor(e, t, n, s = 1) {
      super(e, t, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = s;
    }
    copy(e) {
      return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
    }
  }, ul = new St(), d2 = new St(), Cd = [], h2 = new an(), mv = new St(), Sc = new ci(), Tc = new ys(), Ki = class extends ci {
    constructor(e, t, n) {
      super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new Cl(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
      for (let s = 0; s < n; s++) this.setMatrixAt(s, mv);
    }
    computeBoundingBox() {
      let e = this.geometry, t = this.count;
      this.boundingBox === null && (this.boundingBox = new an()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
      for (let n = 0; n < t; n++) this.getMatrixAt(n, ul), h2.copy(e.boundingBox).applyMatrix4(ul), this.boundingBox.union(h2);
    }
    computeBoundingSphere() {
      let e = this.geometry, t = this.count;
      this.boundingSphere === null && (this.boundingSphere = new ys()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
      for (let n = 0; n < t; n++) this.getMatrixAt(n, ul), Tc.copy(e.boundingSphere).applyMatrix4(ul), this.boundingSphere.union(Tc);
    }
    copy(e, t) {
      return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), this.morphTexture = e.morphTexture !== null ? e.morphTexture.clone() : null, this.instanceColor = e.instanceColor !== null ? e.instanceColor.clone() : null, this.count = e.count, this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null, this;
    }
    getColorAt(e, t) {
      return this.instanceColor === null ? t.setRGB(1, 1, 1) : t.fromArray(this.instanceColor.array, e * 3);
    }
    getMatrixAt(e, t) {
      return t.fromArray(this.instanceMatrix.array, e * 16);
    }
    getMorphAt(e, t) {
      let n = t.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, o = e * r + 1;
      for (let a = 0; a < n.length; a++) n[a] = s[o + a];
    }
    raycast(e, t) {
      let n = this.matrixWorld, s = this.count;
      if (Sc.geometry = this.geometry, Sc.material = this.material, Sc.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Tc.copy(this.boundingSphere), Tc.applyMatrix4(n), e.ray.intersectsSphere(Tc) !== false)) for (let r = 0; r < s; r++) {
        this.getMatrixAt(r, ul), d2.multiplyMatrices(n, ul), Sc.matrixWorld = d2, Sc.raycast(e, Cd);
        for (let o = 0, a = Cd.length; o < a; o++) {
          let f = Cd[o];
          f.instanceId = r, f.object = this, t.push(f);
        }
        Cd.length = 0;
      }
    }
    setColorAt(e, t) {
      return this.instanceColor === null && (this.instanceColor = new Cl(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array, e * 3), this;
    }
    setMatrixAt(e, t) {
      return t.toArray(this.instanceMatrix.array, e * 16), this;
    }
    setMorphAt(e, t) {
      let n = t.morphTargetInfluences, s = n.length + 1;
      this.morphTexture === null && (this.morphTexture = new ns(new Float32Array(s * this.count), s, this.count, No, ss));
      let r = this.morphTexture.source.data.data, o = 0;
      for (let c = 0; c < n.length; c++) o += n[c];
      let a = this.geometry.morphTargetsRelative ? 1 : 1 - o, f = s * e;
      return r[f] = a, r.set(n, f + 1), this;
    }
    updateMorphTargets() {
    }
    dispose() {
      super.dispose(), this.instanceMatrix.dispose(), this.instanceColor !== null && this.instanceColor.dispose(), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
    }
  }, oa = new ys(), Av = new Pt(0.5, 0.5), Ed = new ie(), jr = class {
    constructor(e = new Xs(), t = new Xs(), n = new Xs(), s = new Xs(), r = new Xs(), o = new Xs()) {
      this.planes = [e, t, n, s, r, o];
    }
    set(e, t, n, s, r, o) {
      let a = this.planes;
      return a[0].copy(e), a[1].copy(t), a[2].copy(n), a[3].copy(s), a[4].copy(r), a[5].copy(o), this;
    }
    copy(e) {
      let t = this.planes;
      for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
      return this;
    }
    setFromProjectionMatrix(e, t = Ds, n = false) {
      let s = this.planes, r = e.elements, o = r[0], a = r[1], f = r[2], c = r[3], d = r[4], u = r[5], l = r[6], h = r[7], p = r[8], A = r[9], m = r[10], x = r[11], b = r[12], w = r[13], y = r[14], g = r[15];
      if (s[0].setComponents(c - o, h - d, x - p, g - b).normalize(), s[1].setComponents(c + o, h + d, x + p, g + b).normalize(), s[2].setComponents(c + a, h + u, x + A, g + w).normalize(), s[3].setComponents(c - a, h - u, x - A, g - w).normalize(), n) s[4].setComponents(f, l, m, y).normalize(), s[5].setComponents(c - f, h - l, x - m, g - y).normalize();
      else if (s[4].setComponents(c - f, h - l, x - m, g - y).normalize(), t === Ds) s[5].setComponents(c + f, h + l, x + m, g + y).normalize();
      else if (t === bl) s[5].setComponents(f, l, m, y).normalize();
      else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
      return this;
    }
    intersectsObject(e) {
      if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), oa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
      else {
        let t = e.geometry;
        t.boundingSphere === null && t.computeBoundingSphere(), oa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
      }
      return this.intersectsSphere(oa);
    }
    intersectsSprite(e) {
      oa.center.set(0, 0, 0);
      let t = Av.distanceTo(e.center);
      return oa.radius = 0.7071067811865476 + t, oa.applyMatrix4(e.matrixWorld), this.intersectsSphere(oa);
    }
    intersectsSphere(e) {
      let t = this.planes, n = e.center, s = -e.radius;
      for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(n) < s) return false;
      return true;
    }
    intersectsBox(e) {
      let t = this.planes;
      for (let n = 0; n < 6; n++) {
        let s = t[n];
        if (Ed.x = s.normal.x > 0 ? e.max.x : e.min.x, Ed.y = s.normal.y > 0 ? e.max.y : e.min.y, Ed.z = s.normal.z > 0 ? e.max.z : e.min.z, s.distanceToPoint(Ed) < 0) return false;
      }
      return true;
    }
    containsPoint(e) {
      let t = this.planes;
      for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return false;
      return true;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }, u2 = new St(), Uc = class i {
    constructor() {
      this.coordinateSystem = Ds, this._frustums = [], this._count = 0;
    }
    setFromArrayCamera(e) {
      let t = e.cameras, n = this._frustums;
      for (let s = 0; s < t.length; s++) {
        let r = t[s];
        u2.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse), n[s] === void 0 && (n[s] = new jr()), n[s].setFromProjectionMatrix(u2, r.coordinateSystem, r.reversedDepth);
      }
      return this._count = t.length, this;
    }
    getFrustum(e) {
      return this._frustums[e];
    }
    intersectsObject(e) {
      let t = this._frustums;
      for (let n = 0; n < this._count; n++) if (t[n].intersectsObject(e)) return true;
      return false;
    }
    intersectsSprite(e) {
      let t = this._frustums;
      for (let n = 0; n < this._count; n++) if (t[n].intersectsSprite(e)) return true;
      return false;
    }
    intersectsSphere(e) {
      let t = this._frustums;
      for (let n = 0; n < this._count; n++) if (t[n].intersectsSphere(e)) return true;
      return false;
    }
    intersectsBox(e) {
      let t = this._frustums;
      for (let n = 0; n < this._count; n++) if (t[n].intersectsBox(e)) return true;
      return false;
    }
    containsPoint(e) {
      let t = this._frustums;
      for (let n = 0; n < this._count; n++) if (t[n].containsPoint(e)) return true;
      return false;
    }
    copy(e) {
      this.coordinateSystem = e.coordinateSystem;
      let t = this._frustums, n = e._frustums;
      for (let s = 0; s < e._count; s++) t[s] === void 0 && (t[s] = new jr()), t[s].copy(n[s]);
      return this._count = e._count, this;
    }
    clone() {
      return new i().copy(this);
    }
  };
  function up(i, e) {
    return i - e;
  }
  function gv(i, e) {
    return i.z - e.z;
  }
  function xv(i, e) {
    return e.z - i.z;
  }
  var vp = class {
    constructor() {
      this.index = 0, this.pool = [], this.list = [];
    }
    push(e, t, n, s) {
      let r = this.pool, o = this.list;
      this.index >= r.length && r.push({ start: -1, count: -1, z: -1, index: -1 });
      let a = r[this.index];
      o.push(a), this.index++, a.start = e, a.count = t, a.z = n, a.index = s;
    }
    reset() {
      this.list.length = 0, this.index = 0;
    }
  }, is = new St(), bv = new et(1, 1, 1), yv = new jr(), vv = new Uc(), kd = new an(), aa = new ys(), pp = new ie(), p2 = new ie(), m2 = new ie(), Mv = new ie(), mp = new vp(), Un = new ci(), Rd = [];
  function wv(i, e, t = 0) {
    let n = e.itemSize;
    if (i.isInterleavedBufferAttribute || i.array.constructor !== e.array.constructor) {
      let s = i.count;
      for (let r = 0; r < s; r++) for (let o = 0; o < n; o++) e.setComponent(r + t, o, i.getComponent(r, o));
    } else e.array.set(i.array, t * n);
    e.needsUpdate = true;
  }
  function hr(i, e) {
    if (i.constructor !== e.constructor) {
      let t = Math.min(i.length, e.length);
      for (let n = 0; n < t; n++) e[n] = i[n];
    } else {
      let t = Math.min(i.length, e.length);
      e.set(new i.constructor(i.buffer, 0, t));
    }
  }
  var zc = class extends ci {
    constructor(e, t, n = t * 2, s) {
      super(new li(), s), this.isBatchedMesh = true, this.perObjectFrustumCulled = true, this.sortObjects = true, this.boundingBox = null, this.boundingSphere = null, this.customSort = null, this._instanceInfo = [], this._geometryInfo = [], this._availableInstanceIds = [], this._availableGeometryIds = [], this._nextIndexStart = 0, this._nextVertexStart = 0, this._geometryCount = 0, this._visibilityChanged = true, this._geometryInitialized = false, this._maxInstanceCount = e, this._maxVertexCount = t, this._maxIndexCount = n, this._multiDrawCounts = new Int32Array(e), this._multiDrawStarts = new Int32Array(e), this._multiDrawCount = 0, this._multiDrawBytesPerElement = 1, this._mergedDrawCounts = new Int32Array(e), this._mergedDrawStarts = new Int32Array(e), this._mergedDrawInstanceCounts = new Int32Array(e), this._mergedDrawCount = 0, this._matricesTexture = null, this._indirectTexture = null, this._colorsTexture = null, this._previousMatricesTexture = null, this._initMatricesTexture(), this._initIndirectTexture();
    }
    get maxInstanceCount() {
      return this._maxInstanceCount;
    }
    get instanceCount() {
      return this._instanceInfo.length - this._availableInstanceIds.length;
    }
    get unusedVertexCount() {
      return this._maxVertexCount - this._nextVertexStart;
    }
    get unusedIndexCount() {
      return this._maxIndexCount - this._nextIndexStart;
    }
    _initMatricesTexture() {
      let e = Math.sqrt(this._maxInstanceCount * 4);
      e = Math.ceil(e / 4) * 4, e = Math.max(e, 4);
      let t = new Float32Array(e * e * 4), n = new ns(t, e, e, vs, ss);
      this._matricesTexture = n;
    }
    _initIndirectTexture() {
      let e = Math.sqrt(this._maxInstanceCount);
      e = Math.ceil(e);
      let t = new Uint32Array(e * e), n = new ns(t, e, e, ef, rs);
      this._indirectTexture = n;
    }
    _initColorsTexture() {
      let e = Math.sqrt(this._maxInstanceCount);
      e = Math.ceil(e);
      let t = new Float32Array(e * e * 4).fill(1), n = new ns(t, e, e, vs, ss);
      n.colorSpace = Kt.workingColorSpace, this._colorsTexture = n;
    }
    _initializeGeometry(e) {
      let t = this.geometry, n = this._maxVertexCount, s = this._maxIndexCount;
      if (this._geometryInitialized === false) {
        for (let r in e.attributes) {
          let o = e.getAttribute(r), { array: a, itemSize: f, normalized: c } = o, d = new a.constructor(n * f), u = new un(d, f, c);
          t.setAttribute(r, u);
        }
        if (e.getIndex() !== null) {
          let r = n > 65535 ? new Uint32Array(s) : new Uint16Array(s);
          t.setIndex(new un(r, 1));
        }
        this._geometryInitialized = true;
      }
    }
    _validateGeometry(e) {
      let t = this.geometry;
      if (!!e.getIndex() != !!t.getIndex()) throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');
      for (let n in t.attributes) {
        if (!e.hasAttribute(n)) throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);
        let s = e.getAttribute(n), r = t.getAttribute(n);
        if (s.itemSize !== r.itemSize || s.normalized !== r.normalized) throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`);
      }
    }
    validateInstanceId(e) {
      let t = this._instanceInfo;
      if (e < 0 || e >= t.length || t[e].active === false) throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`);
    }
    validateGeometryId(e) {
      let t = this._geometryInfo;
      if (e < 0 || e >= t.length || t[e].active === false) throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`);
    }
    setCustomSort(e) {
      return this.customSort = e, this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new an());
      let e = this.boundingBox, t = this._instanceInfo;
      e.makeEmpty();
      for (let n = 0, s = t.length; n < s; n++) {
        if (t[n].active === false) continue;
        let r = t[n].geometryIndex;
        this.getMatrixAt(n, is), this.getBoundingBoxAt(r, kd).applyMatrix4(is), e.union(kd);
      }
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new ys());
      let e = this.boundingSphere, t = this._instanceInfo;
      e.makeEmpty();
      for (let n = 0, s = t.length; n < s; n++) {
        if (t[n].active === false) continue;
        let r = t[n].geometryIndex;
        this.getMatrixAt(n, is), this.getBoundingSphereAt(r, aa).applyMatrix4(is), e.union(aa);
      }
    }
    addInstance(e) {
      if (this._instanceInfo.length >= this.maxInstanceCount && this._availableInstanceIds.length === 0) throw new Error("THREE.BatchedMesh: Maximum item count reached.");
      let n = { visible: true, active: true, geometryIndex: e }, s = null;
      this._availableInstanceIds.length > 0 ? (this._availableInstanceIds.sort(up), s = this._availableInstanceIds.shift(), this._instanceInfo[s] = n) : (s = this._instanceInfo.length, this._instanceInfo.push(n));
      let r = this._matricesTexture;
      is.identity().toArray(r.image.data, s * 16), r.needsUpdate = true;
      let o = this._colorsTexture;
      return o && (bv.toArray(o.image.data, s * 4), o.needsUpdate = true), this._visibilityChanged = true, s;
    }
    addGeometry(e, t = -1, n = -1) {
      this._initializeGeometry(e), this._validateGeometry(e);
      let s = { vertexStart: -1, vertexCount: -1, reservedVertexCount: -1, indexStart: -1, indexCount: -1, reservedIndexCount: -1, start: -1, count: -1, boundingBox: null, boundingSphere: null, active: true }, r = this._geometryInfo;
      s.vertexStart = this._nextVertexStart, s.reservedVertexCount = t === -1 ? e.getAttribute("position").count : t;
      let o = e.getIndex();
      if (o !== null && (s.indexStart = this._nextIndexStart, s.reservedIndexCount = n === -1 ? o.count : n), s.indexStart !== -1 && s.indexStart + s.reservedIndexCount > this._maxIndexCount || s.vertexStart + s.reservedVertexCount > this._maxVertexCount) throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");
      let f;
      return this._availableGeometryIds.length > 0 ? (this._availableGeometryIds.sort(up), f = this._availableGeometryIds.shift(), r[f] = s) : (f = this._geometryCount, this._geometryCount++, r.push(s)), this.setGeometryAt(f, e), this._nextIndexStart = s.indexStart + s.reservedIndexCount, this._nextVertexStart = s.vertexStart + s.reservedVertexCount, f;
    }
    setGeometryAt(e, t) {
      if (e >= this._geometryCount) throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");
      this._validateGeometry(t);
      let n = this.geometry, s = n.getIndex() !== null, r = n.getIndex(), o = t.getIndex(), a = this._geometryInfo[e];
      if (s && o.count > a.reservedIndexCount || t.attributes.position.count > a.reservedVertexCount) throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");
      let f = a.vertexStart, c = a.reservedVertexCount;
      a.vertexCount = t.getAttribute("position").count;
      for (let d in n.attributes) {
        let u = t.getAttribute(d), l = n.getAttribute(d);
        wv(u, l, f);
        let h = u.itemSize;
        for (let p = u.count, A = c; p < A; p++) {
          let m = f + p;
          for (let x = 0; x < h; x++) l.setComponent(m, x, 0);
        }
        l.needsUpdate = true, l.addUpdateRange(f * h, c * h);
      }
      if (s) {
        let d = a.indexStart, u = a.reservedIndexCount;
        a.indexCount = t.getIndex().count;
        for (let l = 0; l < o.count; l++) r.setX(d + l, f + o.getX(l));
        for (let l = o.count, h = u; l < h; l++) r.setX(d + l, f);
        r.needsUpdate = true, r.addUpdateRange(d, a.reservedIndexCount);
      }
      return a.start = s ? a.indexStart : a.vertexStart, a.count = s ? a.indexCount : a.vertexCount, a.boundingBox = null, t.boundingBox !== null && (a.boundingBox = t.boundingBox.clone()), a.boundingSphere = null, t.boundingSphere !== null && (a.boundingSphere = t.boundingSphere.clone()), this._visibilityChanged = true, e;
    }
    deleteGeometry(e) {
      let t = this._geometryInfo;
      if (e >= t.length || t[e].active === false) return this;
      let n = this._instanceInfo;
      for (let s = 0, r = n.length; s < r; s++) n[s].active && n[s].geometryIndex === e && this.deleteInstance(s);
      return t[e].active = false, this._availableGeometryIds.push(e), this._visibilityChanged = true, this;
    }
    deleteInstance(e) {
      return this.validateInstanceId(e), this._instanceInfo[e].active = false, this._availableInstanceIds.push(e), this._visibilityChanged = true, this;
    }
    optimize() {
      let e = 0, t = 0, n = this._geometryInfo, s = n.map((o, a) => a).sort((o, a) => n[o].vertexStart - n[a].vertexStart), r = this.geometry;
      for (let o = 0, a = n.length; o < a; o++) {
        let f = s[o], c = n[f];
        if (c.active !== false) {
          if (r.index !== null) {
            if (c.indexStart !== t) {
              let { indexStart: d, vertexStart: u, reservedIndexCount: l } = c, h = r.index, p = h.array, A = e - u;
              for (let m = d; m < d + l; m++) p[m] = p[m] + A;
              h.array.copyWithin(t, d, d + l), h.addUpdateRange(t, l), h.needsUpdate = true, c.indexStart = t;
            }
            t += c.reservedIndexCount;
          }
          if (c.vertexStart !== e) {
            let { vertexStart: d, reservedVertexCount: u } = c, l = r.attributes;
            for (let h in l) {
              let p = l[h], { array: A, itemSize: m } = p;
              A.copyWithin(e * m, d * m, (d + u) * m), p.addUpdateRange(e * m, u * m), p.needsUpdate = true;
            }
            c.vertexStart = e;
          }
          e += c.reservedVertexCount, c.start = r.index ? c.indexStart : c.vertexStart;
        }
      }
      return this._nextIndexStart = t, this._nextVertexStart = e, this._visibilityChanged = true, this;
    }
    getBoundingBoxAt(e, t) {
      if (e >= this._geometryCount) return null;
      let n = this.geometry, s = this._geometryInfo[e];
      if (s.boundingBox === null) {
        let r = new an(), o = n.index, a = n.attributes.position;
        for (let f = s.start, c = s.start + s.count; f < c; f++) {
          let d = f;
          o && (d = o.getX(d)), r.expandByPoint(pp.fromBufferAttribute(a, d));
        }
        s.boundingBox = r;
      }
      return t.copy(s.boundingBox), t;
    }
    getBoundingSphereAt(e, t) {
      if (e >= this._geometryCount) return null;
      let n = this.geometry, s = this._geometryInfo[e];
      if (s.boundingSphere === null) {
        let r = new ys();
        this.getBoundingBoxAt(e, kd), kd.getCenter(r.center);
        let o = n.index, a = n.attributes.position, f = 0;
        for (let c = s.start, d = s.start + s.count; c < d; c++) {
          let u = c;
          o && (u = o.getX(u)), pp.fromBufferAttribute(a, u), f = Math.max(f, r.center.distanceToSquared(pp));
        }
        r.radius = Math.sqrt(f), s.boundingSphere = r;
      }
      return t.copy(s.boundingSphere), t;
    }
    setMatrixAt(e, t) {
      this.validateInstanceId(e);
      let n = this._matricesTexture, s = this._matricesTexture.image.data;
      return t.toArray(s, e * 16), n.needsUpdate = true, this;
    }
    getMatrixAt(e, t) {
      return this.validateInstanceId(e), t.fromArray(this._matricesTexture.image.data, e * 16);
    }
    setColorAt(e, t) {
      return this.validateInstanceId(e), this._colorsTexture === null && this._initColorsTexture(), t.toArray(this._colorsTexture.image.data, e * 4), this._colorsTexture.needsUpdate = true, this;
    }
    getColorAt(e, t) {
      return this.validateInstanceId(e), this._colorsTexture === null ? t.isVector4 ? t.set(1, 1, 1, 1) : t.setRGB(1, 1, 1) : t.fromArray(this._colorsTexture.image.data, e * 4);
    }
    setVisibleAt(e, t) {
      return this.validateInstanceId(e), this._instanceInfo[e].visible === t ? this : (this._instanceInfo[e].visible = t, this._visibilityChanged = true, this);
    }
    getVisibleAt(e) {
      return this.validateInstanceId(e), this._instanceInfo[e].visible;
    }
    setGeometryIdAt(e, t) {
      return this.validateInstanceId(e), this.validateGeometryId(t), this._instanceInfo[e].geometryIndex = t, this._visibilityChanged = true, this;
    }
    getGeometryIdAt(e) {
      return this.validateInstanceId(e), this._instanceInfo[e].geometryIndex;
    }
    getGeometryRangeAt(e, t = {}) {
      this.validateGeometryId(e);
      let n = this._geometryInfo[e];
      return t.vertexStart = n.vertexStart, t.vertexCount = n.vertexCount, t.reservedVertexCount = n.reservedVertexCount, t.indexStart = n.indexStart, t.indexCount = n.indexCount, t.reservedIndexCount = n.reservedIndexCount, t.start = n.start, t.count = n.count, t;
    }
    setInstanceCount(e) {
      let t = this._availableInstanceIds, n = this._instanceInfo;
      for (t.sort(up); t[t.length - 1] === n.length - 1; ) n.pop(), t.pop();
      if (e < n.length) throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);
      let s = new Int32Array(e), r = new Int32Array(e);
      hr(this._multiDrawCounts, s), hr(this._multiDrawStarts, r), this._multiDrawCounts = s, this._multiDrawStarts = r;
      let o = new Int32Array(e), a = new Int32Array(e), f = new Int32Array(e);
      hr(this._mergedDrawCounts, o), hr(this._mergedDrawStarts, a), hr(this._mergedDrawInstanceCounts, f), this._mergedDrawCounts = o, this._mergedDrawStarts = a, this._mergedDrawInstanceCounts = f, this._maxInstanceCount = e;
      let c = this._indirectTexture, d = this._matricesTexture, u = this._colorsTexture;
      c.dispose(), this._initIndirectTexture(), hr(c.image.data, this._indirectTexture.image.data), d.dispose(), this._initMatricesTexture(), hr(d.image.data, this._matricesTexture.image.data), u && (u.dispose(), this._initColorsTexture(), hr(u.image.data, this._colorsTexture.image.data)), this._previousMatricesTexture !== null && (this._previousMatricesTexture.dispose(), this._previousMatricesTexture = null);
    }
    setGeometrySize(e, t) {
      let n = [...this._geometryInfo].filter((a) => a.active);
      if (Math.max(...n.map((a) => a.vertexStart + a.reservedVertexCount)) > e) throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);
      if (this.geometry.index && Math.max(...n.map((f) => f.indexStart + f.reservedIndexCount)) > t) throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);
      let r = this.geometry;
      r.dispose(), this._maxVertexCount = e, this._maxIndexCount = t, this._geometryInitialized && (this._geometryInitialized = false, this.geometry = new li(), this._initializeGeometry(r));
      let o = this.geometry;
      r.index && hr(r.index.array, o.index.array);
      for (let a in r.attributes) hr(r.attributes[a].array, o.attributes[a].array);
      this._visibilityChanged = true;
    }
    raycast(e, t) {
      let n = this._instanceInfo, s = this._geometryInfo, r = this.matrixWorld, o = this.geometry;
      Un.material = this.material, Un.geometry.index = o.index, Un.geometry.attributes = o.attributes, Un.geometry.boundingBox === null && (Un.geometry.boundingBox = new an()), Un.geometry.boundingSphere === null && (Un.geometry.boundingSphere = new ys());
      for (let a = 0, f = n.length; a < f; a++) {
        if (!n[a].visible || !n[a].active) continue;
        let c = n[a].geometryIndex, d = s[c];
        Un.geometry.setDrawRange(d.start, d.count), this.getMatrixAt(a, Un.matrixWorld).premultiply(r), this.getBoundingBoxAt(c, Un.geometry.boundingBox), this.getBoundingSphereAt(c, Un.geometry.boundingSphere), Un.raycast(e, Rd);
        for (let u = 0, l = Rd.length; u < l; u++) {
          let h = Rd[u];
          h.object = this, h.batchId = a, t.push(h);
        }
        Rd.length = 0;
      }
      Un.material = null, Un.geometry.index = null, Un.geometry.attributes = {}, Un.geometry.setDrawRange(0, 1 / 0);
    }
    copy(e) {
      return super.copy(e), this.geometry = e.geometry.clone(), this.perObjectFrustumCulled = e.perObjectFrustumCulled, this.sortObjects = e.sortObjects, this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null, this._geometryInfo = e._geometryInfo.map((t) => ({ ...t, boundingBox: t.boundingBox !== null ? t.boundingBox.clone() : null, boundingSphere: t.boundingSphere !== null ? t.boundingSphere.clone() : null })), this._instanceInfo = e._instanceInfo.map((t) => ({ ...t })), this._availableInstanceIds = e._availableInstanceIds.slice(), this._availableGeometryIds = e._availableGeometryIds.slice(), this._nextIndexStart = e._nextIndexStart, this._nextVertexStart = e._nextVertexStart, this._geometryCount = e._geometryCount, this._maxInstanceCount = e._maxInstanceCount, this._maxVertexCount = e._maxVertexCount, this._maxIndexCount = e._maxIndexCount, this._geometryInitialized = e._geometryInitialized, this._multiDrawCounts = e._multiDrawCounts.slice(), this._multiDrawStarts = e._multiDrawStarts.slice(), this._multiDrawBytesPerElement = e._multiDrawBytesPerElement, this._mergedDrawCounts = e._mergedDrawCounts.slice(), this._mergedDrawStarts = e._mergedDrawStarts.slice(), this._mergedDrawInstanceCounts = e._mergedDrawInstanceCounts.slice(), this._indirectTexture = e._indirectTexture.clone(), this._indirectTexture.image.data = this._indirectTexture.image.data.slice(), this._matricesTexture = e._matricesTexture.clone(), this._matricesTexture.image.data = this._matricesTexture.image.data.slice(), e._colorsTexture !== null ? (this._colorsTexture = e._colorsTexture.clone(), this._colorsTexture.image.data = this._colorsTexture.image.data.slice()) : this._colorsTexture = null, this;
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this._matricesTexture.dispose(), this._matricesTexture = null, this._indirectTexture.dispose(), this._indirectTexture = null, this._colorsTexture !== null && (this._colorsTexture.dispose(), this._colorsTexture = null), this._previousMatricesTexture !== null && (this._previousMatricesTexture.dispose(), this._previousMatricesTexture = null);
    }
    _updateDrawParameters(e, t, n, s = "multiDraw") {
      if (!this._visibilityChanged && !this.perObjectFrustumCulled && !this.sortObjects) return;
      let r = t.getIndex(), o = r === null ? 1 : r.array.BYTES_PER_ELEMENT, a = 1;
      n.wireframe && (a = 2, o = t.attributes.position.count > 65535 ? 4 : 2);
      let f = this._instanceInfo, c = this._multiDrawStarts, d = this._multiDrawCounts, u = this._mergedDrawStarts, l = this._mergedDrawCounts, h = this._mergedDrawInstanceCounts, p = this._geometryInfo, A = this.perObjectFrustumCulled, m = this._indirectTexture, x = m.image.data, b = e.isArrayCamera ? vv : yv;
      A && (e.isArrayCamera ? b.setFromArrayCamera(e) : (is.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse).multiply(this.matrixWorld), b.setFromProjectionMatrix(is, e.coordinateSystem, e.reversedDepth)));
      let w = 0, y = 0;
      if (this.sortObjects) {
        is.copy(this.matrixWorld).invert(), p2.setFromMatrixPosition(e.matrixWorld).applyMatrix4(is), m2.set(0, 0, -1).transformDirection(e.matrixWorld).transformDirection(is);
        for (let v = 0, S = f.length; v < S; v++) if (f[v].visible && f[v].active) {
          let I = f[v].geometryIndex;
          this.getMatrixAt(v, is), this.getBoundingSphereAt(I, aa).applyMatrix4(is);
          let P = false;
          if (A && (P = !b.intersectsSphere(aa)), !P) {
            let k = p[I], L = Mv.subVectors(aa.center, p2).dot(m2);
            mp.push(k.start, k.count, L, v);
          }
        }
        let g = mp.list, T = this.customSort;
        T === null ? g.sort(n.transparent ? xv : gv) : T.call(this, g, e);
        for (let v = 0, S = g.length; v < S; v++) {
          let I = g[v], P = I.start * o * a, k = I.count * a;
          s === "merged" ? y > 0 && u[y - 1] === P && l[y - 1] === k ? h[y - 1]++ : (u[y] = P, l[y] = k, h[y] = 1, y++) : (c[w] = P, d[w] = k), x[w] = I.index, w++;
        }
        mp.reset();
      } else for (let g = 0, T = f.length; g < T; g++) if (f[g].visible && f[g].active) {
        let v = f[g].geometryIndex, S = false;
        if (A && (this.getMatrixAt(g, is), this.getBoundingSphereAt(v, aa).applyMatrix4(is), S = !b.intersectsSphere(aa)), !S) {
          let I = p[v], P = I.start * o * a, k = I.count * a;
          s === "merged" ? y > 0 && u[y - 1] === P && l[y - 1] === k ? h[y - 1]++ : (u[y] = P, l[y] = k, h[y] = 1, y++) : (c[w] = P, d[w] = k), x[w] = g, w++;
        }
      }
      m.needsUpdate = true, this._multiDrawCount = w, this._mergedDrawCount = y, this._multiDrawBytesPerElement = o, this._visibilityChanged = false;
    }
    onBeforeRender(e, t, n, s, r) {
      e.isWebGPURenderer === true ? (this._visibilityChanged || this.perObjectFrustumCulled || this.sortObjects) && (this._indirectTexture.needsUpdate = true) : this._updateDrawParameters(n, s, r);
    }
    onBeforeShadow(e, t, n, s, r, o) {
      e.isWebGPURenderer !== true && this._updateDrawParameters(s, r, o);
    }
  };
  var Kd = class extends js {
    constructor(e) {
      super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new et(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
    }
  }, A2 = new St(), Mp = new Tl(), Id = new ys(), Pd = new ie(), Oc = class extends In {
    constructor(e = new li(), t = new Kd()) {
      super(), this.isPoints = true, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
    }
    copy(e, t) {
      return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
    }
    intersectsFrustum(e) {
      return e.intersectsObject(this);
    }
    raycast(e, t) {
      let n = this.geometry, s = this.matrixWorld, r = e.params.Points.threshold, o = n.drawRange;
      if (n.boundingSphere === null && n.computeBoundingSphere(), Id.copy(n.boundingSphere), Id.applyMatrix4(s), Id.radius += r, e.ray.intersectsSphere(Id) === false) return;
      A2.copy(s).invert(), Mp.copy(e.ray).applyMatrix4(A2);
      let a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), f = a * a, c = n.index, u = n.attributes.position;
      if (c !== null) {
        let l = Math.max(0, o.start), h = Math.min(c.count, o.start + o.count);
        for (let p = l, A = h; p < A; p++) {
          let m = c.getX(p);
          Pd.fromBufferAttribute(u, m), g2(Pd, m, f, s, e, t, this);
        }
      } else {
        let l = Math.max(0, o.start), h = Math.min(u.count, o.start + o.count);
        for (let p = l, A = h; p < A; p++) Pd.fromBufferAttribute(u, p), g2(Pd, p, f, s, e, t, this);
      }
    }
    updateMorphTargets() {
      let t = this.geometry.morphAttributes, n = Object.keys(t);
      if (n.length > 0) {
        let s = t[n[0]];
        if (s !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let r = 0, o = s.length; r < o; r++) {
            let a = s[r].name || String(r);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
          }
        }
      }
    }
  };
  function g2(i, e, t, n, s, r, o) {
    let a = Mp.distanceSqToPoint(i);
    if (a < t) {
      let f = new ie();
      Mp.closestPointToPoint(i, f), f.applyMatrix4(n);
      let c = s.ray.origin.distanceTo(f);
      if (c < s.near || c > s.far) return;
      r.push({ distance: c, distanceToRay: Math.sqrt(a), point: f, index: e, face: null, faceIndex: null, barycoord: null, object: o });
    }
  }
  var Gc = class extends Xn {
    constructor(e = [], t = Aa, n, s, r, o, a, f, c, d) {
      super(e, t, n, s, r, o, a, f, c, d), this.isCubeTexture = true, this.flipY = false;
    }
    get images() {
      return this.image;
    }
    set images(e) {
      this.image = e;
    }
  }, la = class extends Xn {
    constructor(e, t, n, s, r, o, a, f, c) {
      super(e, t, n, s, r, o, a, f, c), this.isCanvasTexture = true, this.needsUpdate = true;
    }
  };
  var Qs = class extends Xn {
    constructor(e, t, n = rs, s, r, o, a = Tn, f = Tn, c, d = Yr, u = 1) {
      if (d !== Yr && d !== Kr) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
      let l = { width: e, height: t, depth: u };
      super(l, s, r, o, a, f, d, n, c), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
    }
    copy(e) {
      return super.copy(e), this.source = new Ml(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.compareFunction = this.compareFunction, t;
    }
  }, Vc = class extends Qs {
    constructor(e, t = rs, n = Aa, s, r, o = Tn, a = Tn, f, c = Yr) {
      let d = { width: e, height: e, depth: 1 }, u = [d, d, d, d, d, d];
      super(e, e, t, n, s, r, o, a, f, c), this.image = u, this.isCubeDepthTexture = true, this.isCubeTexture = true;
    }
    get images() {
      return this.image;
    }
    set images(e) {
      this.image = e;
    }
  }, Hc = class extends Xn {
    constructor(e = null) {
      super(), this.sourceTexture = e, this.isExternalTexture = true;
    }
    copy(e) {
      return super.copy(e), this.sourceTexture = e.sourceTexture, this;
    }
  }, Js = class i extends li {
    constructor(e = 1, t = 1, n = 1, s = 1, r = 1, o = 1) {
      super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: n, widthSegments: s, heightSegments: r, depthSegments: o };
      let a = this;
      s = Math.floor(s), r = Math.floor(r), o = Math.floor(o);
      let f = [], c = [], d = [], u = [], l = 0, h = 0;
      p("z", "y", "x", -1, -1, n, t, e, o, r, 0), p("z", "y", "x", 1, -1, n, t, -e, o, r, 1), p("x", "z", "y", 1, 1, e, n, t, s, o, 2), p("x", "z", "y", 1, -1, e, n, -t, s, o, 3), p("x", "y", "z", 1, -1, e, t, n, s, r, 4), p("x", "y", "z", -1, -1, e, t, -n, s, r, 5), this.setIndex(f), this.setAttribute("position", new qt(c, 3)), this.setAttribute("normal", new qt(d, 3)), this.setAttribute("uv", new qt(u, 2));
      function p(A, m, x, b, w, y, g, T, v, S, I) {
        let P = y / v, k = g / S, L = y / 2, F = g / 2, D = T / 2, U = v + 1, H = S + 1, q = 0, Y = 0, X = new ie();
        for (let se = 0; se < H; se++) {
          let le = se * k - F;
          for (let ye = 0; ye < U; ye++) {
            let Pe = ye * P - L;
            X[A] = Pe * b, X[m] = le * w, X[x] = D, c.push(X.x, X.y, X.z), X[A] = 0, X[m] = 0, X[x] = T > 0 ? 1 : -1, d.push(X.x, X.y, X.z), u.push(ye / v), u.push(1 - se / S), q += 1;
          }
        }
        for (let se = 0; se < S; se++) for (let le = 0; le < v; le++) {
          let ye = l + le + U * se, Pe = l + le + U * (se + 1), _ = l + (le + 1) + U * (se + 1), re = l + (le + 1) + U * se;
          f.push(ye, Pe, re), f.push(Pe, _, re), Y += 6;
        }
        a.addGroup(h, Y, I), h += Y, l += q;
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new i(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
    }
  };
  var Qr = class i extends li {
    constructor(e = 1, t = 1, n = 1, s = 32, r = 1, o = false, a = 0, f = Math.PI * 2) {
      super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: e, radiusBottom: t, height: n, radialSegments: s, heightSegments: r, openEnded: o, thetaStart: a, thetaLength: f };
      let c = this;
      s = Math.floor(s), r = Math.floor(r);
      let d = [], u = [], l = [], h = [], p = 0, A = [], m = n / 2, x = 0;
      b(), o === false && (e > 0 && w(true), t > 0 && w(false)), this.setIndex(d), this.setAttribute("position", new qt(u, 3)), this.setAttribute("normal", new qt(l, 3)), this.setAttribute("uv", new qt(h, 2));
      function b() {
        let y = new ie(), g = new ie(), T = 0, v = (t - e) / n;
        for (let S = 0; S <= r; S++) {
          let I = [], P = S / r, k = P * (t - e) + e;
          for (let L = 0; L <= s; L++) {
            let F = L / s, D = F * f + a, U = Math.sin(D), H = Math.cos(D);
            g.x = k * U, g.y = -P * n + m, g.z = k * H, u.push(g.x, g.y, g.z), y.set(U, v, H).normalize(), l.push(y.x, y.y, y.z), h.push(F, 1 - P), I.push(p++);
          }
          A.push(I);
        }
        for (let S = 0; S < s; S++) for (let I = 0; I < r; I++) {
          let P = A[I][S], k = A[I + 1][S], L = A[I + 1][S + 1], F = A[I][S + 1];
          (e > 0 || I !== 0) && (d.push(P, k, F), T += 3), (t > 0 || I !== r - 1) && (d.push(k, L, F), T += 3);
        }
        c.addGroup(x, T, 0), x += T;
      }
      function w(y) {
        let g = p, T = new Pt(), v = new ie(), S = 0, I = y === true ? e : t, P = y === true ? 1 : -1;
        for (let L = 1; L <= s; L++) u.push(0, m * P, 0), l.push(0, P, 0), h.push(0.5, 0.5), p++;
        let k = p;
        for (let L = 0; L <= s; L++) {
          let D = L / s * f + a, U = Math.cos(D), H = Math.sin(D);
          v.x = I * H, v.y = m * P, v.z = I * U, u.push(v.x, v.y, v.z), l.push(0, P, 0), T.x = U * 0.5 + 0.5, T.y = H * 0.5 * P + 0.5, h.push(T.x, T.y), p++;
        }
        for (let L = 0; L < s; L++) {
          let F = g + L, D = k + L;
          y === true ? d.push(D, D + 1, F) : d.push(D + 1, D, F), S += 3;
        }
        c.addGroup(x, S, y === true ? 1 : 2), x += S;
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new i(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
    }
  }, Wc = class i extends Qr {
    constructor(e = 1, t = 1, n = 32, s = 1, r = false, o = 0, a = Math.PI * 2) {
      super(0, e, t, n, s, r, o, a), this.type = "ConeGeometry", this.parameters = { radius: e, height: t, radialSegments: n, heightSegments: s, openEnded: r, thetaStart: o, thetaLength: a };
    }
    static fromJSON(e) {
      return new i(e.radius, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
    }
  }, El = class i extends li {
    constructor(e = [], t = [], n = 1, s = 0) {
      super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: e, indices: t, radius: n, detail: s };
      let r = [], o = [];
      a(s), c(n), d(), this.setAttribute("position", new qt(r, 3)), this.setAttribute("normal", new qt(r.slice(), 3)), this.setAttribute("uv", new qt(o, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
      function a(b) {
        let w = new ie(), y = new ie(), g = new ie();
        for (let T = 0; T < t.length; T += 3) h(t[T + 0], w), h(t[T + 1], y), h(t[T + 2], g), f(w, y, g, b);
      }
      function f(b, w, y, g) {
        let T = g + 1, v = [];
        for (let S = 0; S <= T; S++) {
          v[S] = [];
          let I = b.clone().lerp(y, S / T), P = w.clone().lerp(y, S / T), k = T - S;
          for (let L = 0; L <= k; L++) L === 0 && S === T ? v[S][L] = I : v[S][L] = I.clone().lerp(P, L / k);
        }
        for (let S = 0; S < T; S++) for (let I = 0; I < 2 * (T - S) - 1; I++) {
          let P = Math.floor(I / 2);
          I % 2 === 0 ? (l(v[S][P + 1]), l(v[S + 1][P]), l(v[S][P])) : (l(v[S][P + 1]), l(v[S + 1][P + 1]), l(v[S + 1][P]));
        }
      }
      function c(b) {
        let w = new ie();
        for (let y = 0; y < r.length; y += 3) w.x = r[y + 0], w.y = r[y + 1], w.z = r[y + 2], w.normalize().multiplyScalar(b), r[y + 0] = w.x, r[y + 1] = w.y, r[y + 2] = w.z;
      }
      function d() {
        let b = new ie();
        for (let w = 0; w < r.length; w += 3) {
          b.x = r[w + 0], b.y = r[w + 1], b.z = r[w + 2];
          let y = m(b) / 2 / Math.PI + 0.5, g = x(b) / Math.PI + 0.5;
          o.push(y, 1 - g);
        }
        p(), u();
      }
      function u() {
        for (let b = 0; b < o.length; b += 6) {
          let w = o[b + 0], y = o[b + 2], g = o[b + 4], T = Math.max(w, y, g), v = Math.min(w, y, g);
          T > 0.9 && v < 0.1 && (w < 0.2 && (o[b + 0] += 1), y < 0.2 && (o[b + 2] += 1), g < 0.2 && (o[b + 4] += 1));
        }
      }
      function l(b) {
        r.push(b.x, b.y, b.z);
      }
      function h(b, w) {
        let y = b * 3;
        w.x = e[y + 0], w.y = e[y + 1], w.z = e[y + 2];
      }
      function p() {
        let b = new ie(), w = new ie(), y = new ie(), g = new ie(), T = new Pt(), v = new Pt(), S = new Pt();
        for (let I = 0, P = 0; I < r.length; I += 9, P += 6) {
          b.set(r[I + 0], r[I + 1], r[I + 2]), w.set(r[I + 3], r[I + 4], r[I + 5]), y.set(r[I + 6], r[I + 7], r[I + 8]), T.set(o[P + 0], o[P + 1]), v.set(o[P + 2], o[P + 3]), S.set(o[P + 4], o[P + 5]), g.copy(b).add(w).add(y).divideScalar(3);
          let k = m(g);
          A(T, P + 0, b, k), A(v, P + 2, w, k), A(S, P + 4, y, k);
        }
      }
      function A(b, w, y, g) {
        g < 0 && b.x === 1 && (o[w] = b.x - 1), y.x === 0 && y.z === 0 && (o[w] = g / 2 / Math.PI + 0.5);
      }
      function m(b) {
        return Math.atan2(b.z, -b.x);
      }
      function x(b) {
        return Math.atan2(-b.y, Math.sqrt(b.x * b.x + b.z * b.z));
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new i(e.vertices, e.indices, e.radius, e.detail);
    }
  }, qc = class i extends El {
    constructor(e = 1, t = 0) {
      let n = (1 + Math.sqrt(5)) / 2, s = 1 / n, r = [-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -s, -n, 0, -s, n, 0, s, -n, 0, s, n, -s, -n, 0, -s, n, 0, s, -n, 0, s, n, 0, -n, 0, -s, n, 0, -s, -n, 0, s, n, 0, s], o = [3, 11, 7, 3, 7, 15, 3, 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2, 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19, 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9];
      super(r, o, e, t), this.type = "DodecahedronGeometry", this.parameters = { radius: e, detail: t };
    }
    static fromJSON(e) {
      return new i(e.radius, e.detail);
    }
  };
  function Sv(i, e, t = 2) {
    let n = e && e.length, s = n ? e[0] * t : i.length, r = Ax(i, 0, s, t, true), o = [];
    if (!r || r.next === r.prev) return o;
    let a, f, c;
    if (n && (r = Rv(i, e, r, t)), i.length > 80 * t) {
      a = i[0], f = i[1];
      let d = a, u = f;
      for (let l = t; l < s; l += t) {
        let h = i[l], p = i[l + 1];
        h < a && (a = h), p < f && (f = p), h > d && (d = h), p > u && (u = p);
      }
      c = Math.max(d - a, u - f), c = c !== 0 ? 32767 / c : 0;
    }
    return Zc(r, o, t, a, f, c, 0), o;
  }
  function Ax(i, e, t, n, s) {
    let r;
    if (s === Gv(i, e, t, n) > 0) for (let o = e; o < t; o += n) r = x2(o / n | 0, i[o], i[o + 1], r);
    else for (let o = t - n; o >= e; o -= n) r = x2(o / n | 0, i[o], i[o + 1], r);
    return r && kl(r, r.next) && (Xc(r), r = r.next), r;
  }
  function ca(i, e) {
    if (!i) return i;
    e || (e = i);
    let t = i, n;
    do
      if (n = false, !t.steiner && (kl(t, t.next) || Wi(t.prev, t, t.next) === 0)) {
        if (Xc(t), t = e = t.prev, t === t.next) break;
        n = true;
      } else t = t.next;
    while (n || t !== e);
    return e;
  }
  function Zc(i, e, t, n, s, r, o) {
    if (!i) return;
    !o && r && Dv(i, n, s, r);
    let a = i;
    for (; i.prev !== i.next; ) {
      let f = i.prev, c = i.next;
      if (r ? Cv(i, n, s, r) : Tv(i)) {
        e.push(f.i, i.i, c.i), Xc(i), i = c.next, a = c.next;
        continue;
      }
      if (i = c, i === a) {
        o ? o === 1 ? (i = Ev(ca(i), e), Zc(i, e, t, n, s, r, 2)) : o === 2 && kv(i, e, t, n, s, r) : Zc(ca(i), e, t, n, s, r, 1);
        break;
      }
    }
  }
  function Tv(i) {
    let e = i.prev, t = i, n = i.next;
    if (Wi(e, t, n) >= 0) return false;
    let s = e.x, r = t.x, o = n.x, a = e.y, f = t.y, c = n.y, d = Math.min(s, r, o), u = Math.min(a, f, c), l = Math.max(s, r, o), h = Math.max(a, f, c), p = n.next;
    for (; p !== e; ) {
      if (p.x >= d && p.x <= l && p.y >= u && p.y <= h && Cc(s, a, r, f, o, c, p.x, p.y) && Wi(p.prev, p, p.next) >= 0) return false;
      p = p.next;
    }
    return true;
  }
  function Cv(i, e, t, n) {
    let s = i.prev, r = i, o = i.next;
    if (Wi(s, r, o) >= 0) return false;
    let a = s.x, f = r.x, c = o.x, d = s.y, u = r.y, l = o.y, h = Math.min(a, f, c), p = Math.min(d, u, l), A = Math.max(a, f, c), m = Math.max(d, u, l), x = wp(h, p, e, t, n), b = wp(A, m, e, t, n), w = i.prevZ, y = i.nextZ;
    for (; w && w.z >= x && y && y.z <= b; ) {
      if (w.x >= h && w.x <= A && w.y >= p && w.y <= m && w !== s && w !== o && Cc(a, d, f, u, c, l, w.x, w.y) && Wi(w.prev, w, w.next) >= 0 || (w = w.prevZ, y.x >= h && y.x <= A && y.y >= p && y.y <= m && y !== s && y !== o && Cc(a, d, f, u, c, l, y.x, y.y) && Wi(y.prev, y, y.next) >= 0)) return false;
      y = y.nextZ;
    }
    for (; w && w.z >= x; ) {
      if (w.x >= h && w.x <= A && w.y >= p && w.y <= m && w !== s && w !== o && Cc(a, d, f, u, c, l, w.x, w.y) && Wi(w.prev, w, w.next) >= 0) return false;
      w = w.prevZ;
    }
    for (; y && y.z <= b; ) {
      if (y.x >= h && y.x <= A && y.y >= p && y.y <= m && y !== s && y !== o && Cc(a, d, f, u, c, l, y.x, y.y) && Wi(y.prev, y, y.next) >= 0) return false;
      y = y.nextZ;
    }
    return true;
  }
  function Ev(i, e) {
    let t = i;
    do {
      let n = t.prev, s = t.next.next;
      !kl(n, s) && xx(n, t, t.next, s) && Yc(n, s) && Yc(s, n) && (e.push(n.i, t.i, s.i), Xc(t), Xc(t.next), t = i = s), t = t.next;
    } while (t !== i);
    return ca(t);
  }
  function kv(i, e, t, n, s, r) {
    let o = i;
    do {
      let a = o.next.next;
      for (; a !== o.prev; ) {
        if (o.i !== a.i && Uv(o, a)) {
          let f = bx(o, a);
          o = ca(o, o.next), f = ca(f, f.next), Zc(o, e, t, n, s, r, 0), Zc(f, e, t, n, s, r, 0);
          return;
        }
        a = a.next;
      }
      o = o.next;
    } while (o !== i);
  }
  function Rv(i, e, t, n) {
    let s = [];
    for (let r = 0, o = e.length; r < o; r++) {
      let a = e[r] * n, f = r < o - 1 ? e[r + 1] * n : i.length, c = Ax(i, a, f, n, false);
      c === c.next && (c.steiner = true), s.push(Nv(c));
    }
    s.sort(Iv);
    for (let r = 0; r < s.length; r++) t = Pv(s[r], t);
    return t;
  }
  function Iv(i, e) {
    let t = i.x - e.x;
    if (t === 0 && (t = i.y - e.y, t === 0)) {
      let n = (i.next.y - i.y) / (i.next.x - i.x), s = (e.next.y - e.y) / (e.next.x - e.x);
      t = n - s;
    }
    return t;
  }
  function Pv(i, e) {
    let t = Bv(i, e);
    if (!t) return e;
    let n = bx(t, i);
    return ca(n, n.next), ca(t, t.next);
  }
  function Bv(i, e) {
    let t = e, n = i.x, s = i.y, r = -1 / 0, o;
    if (kl(i, t)) return t;
    do {
      if (kl(i, t.next)) return t.next;
      if (s <= t.y && s >= t.next.y && t.next.y !== t.y) {
        let u = t.x + (s - t.y) * (t.next.x - t.x) / (t.next.y - t.y);
        if (u <= n && u > r && (r = u, o = t.x < t.next.x ? t : t.next, u === n)) return o;
      }
      t = t.next;
    } while (t !== e);
    if (!o) return null;
    let a = o, f = o.x, c = o.y, d = 1 / 0;
    t = o;
    do {
      if (n >= t.x && t.x >= f && n !== t.x && gx(s < c ? n : r, s, f, c, s < c ? r : n, s, t.x, t.y)) {
        let u = Math.abs(s - t.y) / (n - t.x);
        Yc(t, i) && (u < d || u === d && (t.x > o.x || t.x === o.x && Lv(o, t))) && (o = t, d = u);
      }
      t = t.next;
    } while (t !== a);
    return o;
  }
  function Lv(i, e) {
    return Wi(i.prev, i, e.prev) < 0 && Wi(e.next, i, i.next) < 0;
  }
  function Dv(i, e, t, n) {
    let s = i;
    do
      s.z === 0 && (s.z = wp(s.x, s.y, e, t, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
    while (s !== i);
    s.prevZ.nextZ = null, s.prevZ = null, Fv(s);
  }
  function Fv(i) {
    let e, t = 1;
    do {
      let n = i, s;
      i = null;
      let r = null;
      for (e = 0; n; ) {
        e++;
        let o = n, a = 0;
        for (let c = 0; c < t && (a++, o = o.nextZ, !!o); c++) ;
        let f = t;
        for (; a > 0 || f > 0 && o; ) a !== 0 && (f === 0 || !o || n.z <= o.z) ? (s = n, n = n.nextZ, a--) : (s = o, o = o.nextZ, f--), r ? r.nextZ = s : i = s, s.prevZ = r, r = s;
        n = o;
      }
      r.nextZ = null, t *= 2;
    } while (e > 1);
    return i;
  }
  function wp(i, e, t, n, s) {
    return i = (i - t) * s | 0, e = (e - n) * s | 0, i = (i | i << 8) & 16711935, i = (i | i << 4) & 252645135, i = (i | i << 2) & 858993459, i = (i | i << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765, i | e << 1;
  }
  function Nv(i) {
    let e = i, t = i;
    do
      (e.x < t.x || e.x === t.x && e.y < t.y) && (t = e), e = e.next;
    while (e !== i);
    return t;
  }
  function gx(i, e, t, n, s, r, o, a) {
    return (s - o) * (e - a) >= (i - o) * (r - a) && (i - o) * (n - a) >= (t - o) * (e - a) && (t - o) * (r - a) >= (s - o) * (n - a);
  }
  function Cc(i, e, t, n, s, r, o, a) {
    return !(i === o && e === a) && gx(i, e, t, n, s, r, o, a);
  }
  function Uv(i, e) {
    return i.next.i !== e.i && i.prev.i !== e.i && !zv(i, e) && (Yc(i, e) && Yc(e, i) && Ov(i, e) && (Wi(i.prev, i, e.prev) || Wi(i, e.prev, e)) || kl(i, e) && Wi(i.prev, i, i.next) > 0 && Wi(e.prev, e, e.next) > 0);
  }
  function Wi(i, e, t) {
    return (e.y - i.y) * (t.x - e.x) - (e.x - i.x) * (t.y - e.y);
  }
  function kl(i, e) {
    return i.x === e.x && i.y === e.y;
  }
  function xx(i, e, t, n) {
    let s = Ld(Wi(i, e, t)), r = Ld(Wi(i, e, n)), o = Ld(Wi(t, n, i)), a = Ld(Wi(t, n, e));
    return !!(s !== r && o !== a || s === 0 && Bd(i, t, e) || r === 0 && Bd(i, n, e) || o === 0 && Bd(t, i, n) || a === 0 && Bd(t, e, n));
  }
  function Bd(i, e, t) {
    return e.x <= Math.max(i.x, t.x) && e.x >= Math.min(i.x, t.x) && e.y <= Math.max(i.y, t.y) && e.y >= Math.min(i.y, t.y);
  }
  function Ld(i) {
    return i > 0 ? 1 : i < 0 ? -1 : 0;
  }
  function zv(i, e) {
    let t = i;
    do {
      if (t.i !== i.i && t.next.i !== i.i && t.i !== e.i && t.next.i !== e.i && xx(t, t.next, i, e)) return true;
      t = t.next;
    } while (t !== i);
    return false;
  }
  function Yc(i, e) {
    return Wi(i.prev, i, i.next) < 0 ? Wi(i, e, i.next) >= 0 && Wi(i, i.prev, e) >= 0 : Wi(i, e, i.prev) < 0 || Wi(i, i.next, e) < 0;
  }
  function Ov(i, e) {
    let t = i, n = false, s = (i.x + e.x) / 2, r = (i.y + e.y) / 2;
    do
      t.y > r != t.next.y > r && t.next.y !== t.y && s < (t.next.x - t.x) * (r - t.y) / (t.next.y - t.y) + t.x && (n = !n), t = t.next;
    while (t !== i);
    return n;
  }
  function bx(i, e) {
    let t = Sp(i.i, i.x, i.y), n = Sp(e.i, e.x, e.y), s = i.next, r = e.prev;
    return i.next = e, e.prev = i, t.next = s, s.prev = t, n.next = t, t.prev = n, r.next = n, n.prev = r, n;
  }
  function x2(i, e, t, n) {
    let s = Sp(i, e, t);
    return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s;
  }
  function Xc(i) {
    i.next.prev = i.prev, i.prev.next = i.next, i.prevZ && (i.prevZ.nextZ = i.nextZ), i.nextZ && (i.nextZ.prevZ = i.prevZ);
  }
  function Sp(i, e, t) {
    return { i, x: e, y: t, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
  }
  function Gv(i, e, t, n) {
    let s = 0;
    for (let r = e, o = t - n; r < t; r += n) s += (i[o] - i[r]) * (i[r + 1] + i[o + 1]), o = r;
    return s;
  }
  var Tp = class {
    static triangulate(e, t, n = 2) {
      return Sv(e, t, n);
    }
  }, Rl = class i {
    static area(e) {
      let t = e.length, n = 0;
      for (let s = t - 1, r = 0; r < t; s = r++) n += e[s].x * e[r].y - e[r].x * e[s].y;
      return n * 0.5;
    }
    static isClockWise(e) {
      return i.area(e) < 0;
    }
    static triangulateShape(e, t) {
      let n = [], s = [], r = [];
      b2(e), y2(n, e);
      let o = e.length;
      t.forEach(b2);
      for (let f = 0; f < t.length; f++) s.push(o), o += t[f].length, y2(n, t[f]);
      let a = Tp.triangulate(n, s);
      for (let f = 0; f < a.length; f += 3) r.push(a.slice(f, f + 3));
      return r;
    }
  };
  function b2(i) {
    let e = i.length;
    e > 2 && i[e - 1].equals(i[0]) && i.pop();
  }
  function y2(i, e) {
    for (let t = 0; t < e.length; t++) i.push(e[t].x), i.push(e[t].y);
  }
  var Jr = class i extends El {
    constructor(e = 1, t = 0) {
      let n = (1 + Math.sqrt(5)) / 2, s = [-1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n, 0, -1, -n, 0, 1], r = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
      super(s, r, e, t), this.type = "IcosahedronGeometry", this.parameters = { radius: e, detail: t };
    }
    static fromJSON(e) {
      return new i(e.radius, e.detail);
    }
  };
  var jc = class i extends El {
    constructor(e = 1, t = 0) {
      let n = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], s = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2];
      super(n, s, e, t), this.type = "OctahedronGeometry", this.parameters = { radius: e, detail: t };
    }
    static fromJSON(e) {
      return new i(e.radius, e.detail);
    }
  }, jn = class i extends li {
    constructor(e = 1, t = 1, n = 1, s = 1) {
      super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: n, heightSegments: s };
      let r = e / 2, o = t / 2, a = Math.floor(n), f = Math.floor(s), c = a + 1, d = f + 1, u = e / a, l = t / f, h = [], p = [], A = [], m = [];
      for (let x = 0; x < d; x++) {
        let b = x * l - o;
        for (let w = 0; w < c; w++) {
          let y = w * u - r;
          p.push(y, -b, 0), A.push(0, 0, 1), m.push(w / a), m.push(1 - x / f);
        }
      }
      for (let x = 0; x < f; x++) for (let b = 0; b < a; b++) {
        let w = b + c * x, y = b + c * (x + 1), g = b + 1 + c * (x + 1), T = b + 1 + c * x;
        h.push(w, y, T), h.push(y, g, T);
      }
      this.setIndex(h), this.setAttribute("position", new qt(p, 3)), this.setAttribute("normal", new qt(A, 3)), this.setAttribute("uv", new qt(m, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new i(e.width, e.height, e.widthSegments, e.heightSegments);
    }
  };
  function xa(i) {
    let e = {};
    for (let t in i) {
      e[t] = {};
      for (let n in i[t]) {
        let s = i[t][n];
        if (v2(s)) s.isRenderTargetTexture ? (vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = s.clone();
        else if (Array.isArray(s)) if (v2(s[0])) {
          let r = [];
          for (let o = 0, a = s.length; o < a; o++) r[o] = s[o].clone();
          e[t][n] = r;
        } else e[t][n] = s.slice();
        else e[t][n] = s;
      }
    }
    return e;
  }
  function Gn(i) {
    let e = {};
    for (let t = 0; t < i.length; t++) {
      let n = xa(i[t]);
      for (let s in n) e[s] = n[s];
    }
    return e;
  }
  function v2(i) {
    return i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion);
  }
  function Vv(i) {
    let e = [];
    for (let t = 0; t < i.length; t++) e.push(i[t].clone());
    return e;
  }
  function sm(i) {
    let e = i.getRenderTarget();
    return e === null ? i.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : Kt.workingColorSpace;
  }
  var Kh = { clone: xa, merge: Gn }, Hv = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Wv = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, Qn = class extends js {
    constructor(e) {
      super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Hv, this.fragmentShader = Wv, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = xa(e.uniforms), this.uniformsGroups = Vv(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      t.glslVersion = this.glslVersion, t.uniforms = {};
      for (let s in this.uniforms) {
        let o = this.uniforms[s].value;
        o && o.isTexture ? t.uniforms[s] = { type: "t", value: o.toJSON(e).uuid } : o && o.isColor ? t.uniforms[s] = { type: "c", value: o.getHex() } : o && o.isVector2 ? t.uniforms[s] = { type: "v2", value: o.toArray() } : o && o.isVector3 ? t.uniforms[s] = { type: "v3", value: o.toArray() } : o && o.isVector4 ? t.uniforms[s] = { type: "v4", value: o.toArray() } : o && o.isMatrix3 ? t.uniforms[s] = { type: "m3", value: o.toArray() } : o && o.isMatrix4 ? t.uniforms[s] = { type: "m4", value: o.toArray() } : t.uniforms[s] = { value: o };
      }
      Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
      let n = {};
      for (let s in this.extensions) this.extensions[s] === true && (n[s] = true);
      return Object.keys(n).length > 0 && (t.extensions = n), t;
    }
    fromJSON(e, t) {
      if (super.fromJSON(e, t), e.uniforms !== void 0) for (let n in e.uniforms) {
        let s = e.uniforms[n];
        switch (this.uniforms[n] = {}, s.type) {
          case "t":
            this.uniforms[n].value = t[s.value] || null;
            break;
          case "c":
            this.uniforms[n].value = new et().setHex(s.value);
            break;
          case "v2":
            this.uniforms[n].value = new Pt().fromArray(s.value);
            break;
          case "v3":
            this.uniforms[n].value = new ie().fromArray(s.value);
            break;
          case "v4":
            this.uniforms[n].value = new Oi().fromArray(s.value);
            break;
          case "m3":
            this.uniforms[n].value = new Rt().fromArray(s.value);
            break;
          case "m4":
            this.uniforms[n].value = new St().fromArray(s.value);
            break;
          default:
            this.uniforms[n].value = s.value;
        }
      }
      if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0) for (let n in e.extensions) this.extensions[n] = e.extensions[n];
      return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
    }
  }, _d = class extends Qn {
    constructor(e) {
      super(e), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
    }
  }, Qc = class extends js {
    constructor(e) {
      super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new et(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new et(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Nl, this.normalScale = new Pt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ei(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
    }
  };
  var fa = class extends js {
    constructor(e) {
      super(), this.isMeshPhongMaterial = true, this.type = "MeshPhongMaterial", this.color = new et(16777215), this.specular = new et(1118481), this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new et(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Nl, this.normalScale = new Pt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ei(), this.combine = _c, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.specular.copy(e.specular), this.shininess = e.shininess, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.envMapIntensity = e.envMapIntensity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
    }
  };
  var Ms = class extends js {
    constructor(e) {
      super(), this.isMeshLambertMaterial = true, this.type = "MeshLambertMaterial", this.color = new et(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new et(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Nl, this.normalScale = new Pt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ei(), this.combine = _c, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.envMapIntensity = e.envMapIntensity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
    }
  }, $d = class extends js {
    constructor(e) {
      super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = ex, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
    }
  }, eh = class extends js {
    constructor(e) {
      super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
    }
  };
  function pl(i, e) {
    return !i || i.constructor === e ? i : typeof e.BYTES_PER_ELEMENT == "number" ? new e(i) : Array.prototype.slice.call(i);
  }
  function Dd(i) {
    return i !== void 0 && i.inTangents !== void 0 && i.outTangents !== void 0;
  }
  var Bo = class {
    constructor(e, t, n, s) {
      this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new t.constructor(n), this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
    }
    evaluate(e) {
      let t = this.parameterPositions, n = this._cachedIndex, s = t[n], r = t[n - 1];
      i: {
        e: {
          let o;
          t: {
            n: if (!(e < s)) {
              for (let a = n + 2; ; ) {
                if (s === void 0) {
                  if (e < r) break n;
                  return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
                }
                if (n === a) break;
                if (r = s, s = t[++n], e < s) break e;
              }
              o = t.length;
              break t;
            }
            if (!(e >= r)) {
              let a = t[1];
              e < a && (n = 2, r = a);
              for (let f = n - 2; ; ) {
                if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
                if (n === f) break;
                if (s = r, r = t[--n - 1], e >= r) break e;
              }
              o = n, n = 0;
              break t;
            }
            break i;
          }
          for (; n < o; ) {
            let a = n + o >>> 1;
            e < t[a] ? o = a : n = a + 1;
          }
          if (s = t[n], r = t[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
          if (s === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
        }
        this._cachedIndex = n, this.intervalChanged_(n, r, s);
      }
      return this.interpolate_(n, r, e, s);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(e) {
      let t = this.resultBuffer, n = this.sampleValues, s = this.valueSize, r = e * s;
      for (let o = 0; o !== s; ++o) t[o] = n[r + o];
      return t;
    }
    interpolate_() {
      throw new Error("THREE.Interpolant: Call to abstract method.");
    }
    intervalChanged_() {
    }
  }, th = class extends Bo {
    constructor(e, t, n, s) {
      super(e, t, n, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: xp, endingEnd: xp };
    }
    intervalChanged_(e, t, n) {
      let s = this.parameterPositions, r = e - 2, o = e + 1, a = s[r], f = s[o];
      if (a === void 0) switch (this.getSettings_().endingStart) {
        case bp:
          r = e, a = 2 * t - n;
          break;
        case yp:
          r = s.length - 2, a = t + s[r] - s[r + 1];
          break;
        default:
          r = e, a = n;
      }
      if (f === void 0) switch (this.getSettings_().endingEnd) {
        case bp:
          o = e, f = 2 * n - t;
          break;
        case yp:
          o = 1, f = n + s[1] - s[0];
          break;
        default:
          o = e - 1, f = t;
      }
      let c = (n - t) * 0.5, d = this.valueSize;
      this._weightPrev = c / (t - a), this._weightNext = c / (f - n), this._offsetPrev = r * d, this._offsetNext = o * d;
    }
    interpolate_(e, t, n, s) {
      let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, f = e * a, c = f - a, d = this._offsetPrev, u = this._offsetNext, l = this._weightPrev, h = this._weightNext, p = (n - t) / (s - t), A = p * p, m = A * p, x = -l * m + 2 * l * A - l * p, b = (1 + l) * m + (-1.5 - 2 * l) * A + (-0.5 + l) * p + 1, w = (-1 - h) * m + (1.5 + h) * A + 0.5 * p, y = h * m - h * A;
      for (let g = 0; g !== a; ++g) r[g] = x * o[d + g] + b * o[c + g] + w * o[f + g] + y * o[u + g];
      return r;
    }
  }, ih = class extends Bo {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
    interpolate_(e, t, n, s) {
      let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, f = e * a, c = f - a, d = (n - t) / (s - t), u = 1 - d;
      for (let l = 0; l !== a; ++l) r[l] = o[c + l] * u + o[f + l] * d;
      return r;
    }
  }, nh = class extends Bo {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
    interpolate_(e) {
      return this.copySampleValue_(e - 1);
    }
  }, sh = class extends Bo {
    interpolate_(e, t, n, s) {
      let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, f = e * a, c = f - a, d = this.inTangents, u = this.outTangents;
      if (!d || !u) {
        let p = (n - t) / (s - t), A = 1 - p;
        for (let m = 0; m !== a; ++m) r[m] = o[c + m] * A + o[f + m] * p;
        return r;
      }
      let l = a * 2, h = e - 1;
      for (let p = 0; p !== a; ++p) {
        let A = o[c + p], m = o[f + p], x = h * l + p * 2, b = u[x], w = u[x + 1], y = e * l + p * 2, g = d[y], T = d[y + 1], v = Zv(n, t, b, g, s);
        r[p] = yx(v, A, w, T, m);
      }
      return r;
    }
  };
  function yx(i, e, t, n, s) {
    let r = 1 - i;
    return r * r * r * e + 3 * r * r * i * t + 3 * r * i * i * n + i * i * i * s;
  }
  function qv(i, e, t, n, s) {
    let r = 1 - i;
    return 3 * r * r * (t - e) + 6 * r * i * (n - t) + 3 * i * i * (s - n);
  }
  function Zv(i, e, t, n, s) {
    let r = (i - e) / (s - e);
    for (let o = 0; o < 8; o++) {
      let a = yx(r, e, t, n, s) - i;
      if (Math.abs(a) < 1e-10) break;
      let f = qv(r, e, t, n, s);
      if (Math.abs(f) < 1e-10) break;
      r = Math.max(0, Math.min(1, r - a / f));
    }
    return r;
  }
  var ws = class {
    constructor(e, t, n, s) {
      if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
      this.name = e, this.times = pl(t, this.TimeBufferType), this.values = pl(n, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation);
    }
    static toJSON(e) {
      let t = e.constructor, n;
      if (t.toJSON !== this.toJSON) n = t.toJSON(e);
      else {
        n = { name: e.name, times: pl(e.times, Array), values: pl(e.values, Array) };
        let s = e.getInterpolation();
        s !== e.DefaultInterpolation && (n.interpolation = s), Dd(e.settings) && (n.settings = { inTangents: pl(e.settings.inTangents, Array), outTangents: pl(e.settings.outTangents, Array) });
      }
      return n.type = e.ValueTypeName, n;
    }
    InterpolantFactoryMethodDiscrete(e) {
      return new nh(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodLinear(e) {
      return new ih(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodSmooth(e) {
      return new th(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodBezier(e) {
      let t = new sh(this.times, this.values, this.getValueSize(), e);
      return this.settings && (t.inTangents = this.settings.inTangents, t.outTangents = this.settings.outTangents), t;
    }
    setInterpolation(e) {
      let t;
      switch (e) {
        case Ic:
          t = this.InterpolantFactoryMethodDiscrete;
          break;
        case Xd:
          t = this.InterpolantFactoryMethodLinear;
          break;
        case Ud:
          t = this.InterpolantFactoryMethodSmooth;
          break;
        case gp:
          t = this.InterpolantFactoryMethodBezier;
          break;
      }
      if (t === void 0) {
        let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
        if (this.createInterpolant === void 0) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
        else throw new Error(n);
        return vt("KeyframeTrack:", n), this;
      }
      return this.createInterpolant = t, this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return Ic;
        case this.InterpolantFactoryMethodLinear:
          return Xd;
        case this.InterpolantFactoryMethodSmooth:
          return Ud;
        case this.InterpolantFactoryMethodBezier:
          return gp;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(e) {
      if (e !== 0) {
        let t = this.times;
        for (let n = 0, s = t.length; n !== s; ++n) t[n] += e;
        Dd(this.settings) && (M2(this.settings.inTangents, e), M2(this.settings.outTangents, e));
      }
      return this;
    }
    scale(e) {
      if (e !== 1) {
        let t = this.times;
        for (let n = 0, s = t.length; n !== s; ++n) t[n] *= e;
        Dd(this.settings) && (w2(this.settings.inTangents, e), w2(this.settings.outTangents, e));
      }
      return this;
    }
    trim(e, t) {
      let n = this.times, s = n.length, r = 0, o = s - 1;
      for (; r !== s && n[r] < e; ) ++r;
      for (; o !== -1 && n[o] > t; ) --o;
      if (++o, r !== 0 || o !== s) {
        r >= o && (o = Math.max(o, 1), r = o - 1);
        let a = this.getValueSize();
        this.times = n.slice(r, o), this.values = this.values.slice(r * a, o * a);
      }
      return this;
    }
    validate() {
      let e = true, t = this.getValueSize();
      t - Math.floor(t) !== 0 && (wt("KeyframeTrack: Invalid value size in track.", this), e = false);
      let n = this.times, s = this.values, r = n.length;
      r === 0 && (wt("KeyframeTrack: Track is empty.", this), e = false);
      let o = null;
      for (let a = 0; a !== r; a++) {
        let f = n[a];
        if (typeof f == "number" && isNaN(f)) {
          wt("KeyframeTrack: Time is not a valid number.", this, a, f), e = false;
          break;
        }
        if (o !== null && o > f) {
          wt("KeyframeTrack: Out of order keys.", this, a, f, o), e = false;
          break;
        }
        o = f;
      }
      if (s !== void 0 && Ny(s)) for (let a = 0, f = s.length; a !== f; ++a) {
        let c = s[a];
        if (isNaN(c)) {
          wt("KeyframeTrack: Value is not a valid number.", this, a, c), e = false;
          break;
        }
      }
      return e;
    }
    optimize() {
      let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), s = this.getInterpolation() === Ud, r = e.length - 1, o = 1;
      for (let a = 1; a < r; ++a) {
        let f = false, c = e[a], d = e[a + 1];
        if (c !== d && (a !== 1 || c !== e[0])) if (s) f = true;
        else {
          let u = a * n, l = u - n, h = u + n;
          for (let p = 0; p !== n; ++p) {
            let A = t[u + p];
            if (A !== t[l + p] || A !== t[h + p]) {
              f = true;
              break;
            }
          }
        }
        if (f) {
          if (a !== o) {
            e[o] = e[a];
            let u = a * n, l = o * n;
            for (let h = 0; h !== n; ++h) t[l + h] = t[u + h];
          }
          ++o;
        }
      }
      if (r > 0) {
        e[o] = e[r];
        for (let a = r * n, f = o * n, c = 0; c !== n; ++c) t[f + c] = t[a + c];
        ++o;
      }
      return o !== e.length ? (this.times = e.slice(0, o), this.values = t.slice(0, o * n)) : (this.times = e, this.values = t), this;
    }
    clone() {
      let e = this.times.slice(), t = this.values.slice(), n = this.constructor, s = new n(this.name, e, t);
      return s.createInterpolant = this.createInterpolant, Dd(this.settings) && (s.settings = { inTangents: this.settings.inTangents.slice(), outTangents: this.settings.outTangents.slice() }), s;
    }
  };
  function M2(i, e) {
    for (let t = 0, n = i.length; t !== n; t += 2) i[t] += e;
  }
  function w2(i, e) {
    for (let t = 0, n = i.length; t !== n; t += 2) i[t] *= e;
  }
  ws.prototype.ValueTypeName = "";
  ws.prototype.TimeBufferType = Float32Array;
  ws.prototype.ValueBufferType = Float32Array;
  ws.prototype.DefaultInterpolation = Xd;
  var Lo = class extends ws {
    constructor(e, t, n) {
      super(e, t, n);
    }
  };
  Lo.prototype.ValueTypeName = "bool";
  Lo.prototype.ValueBufferType = Array;
  Lo.prototype.DefaultInterpolation = Ic;
  Lo.prototype.InterpolantFactoryMethodLinear = void 0;
  Lo.prototype.InterpolantFactoryMethodSmooth = void 0;
  var rh = class extends ws {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
  };
  rh.prototype.ValueTypeName = "color";
  var oh = class extends ws {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
  };
  oh.prototype.ValueTypeName = "number";
  var ah = class extends Bo {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
    interpolate_(e, t, n, s) {
      let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, f = (n - t) / (s - t), c = e * a;
      for (let d = c + a; c !== d; c += 4) Cn.slerpFlat(r, 0, o, c - a, o, c, f);
      return r;
    }
  }, Jc = class extends ws {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
    InterpolantFactoryMethodLinear(e) {
      return new ah(this.times, this.values, this.getValueSize(), e);
    }
  };
  Jc.prototype.ValueTypeName = "quaternion";
  Jc.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Do = class extends ws {
    constructor(e, t, n) {
      super(e, t, n);
    }
  };
  Do.prototype.ValueTypeName = "string";
  Do.prototype.ValueBufferType = Array;
  Do.prototype.DefaultInterpolation = Ic;
  Do.prototype.InterpolantFactoryMethodLinear = void 0;
  Do.prototype.InterpolantFactoryMethodSmooth = void 0;
  var lh = class extends ws {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
  };
  lh.prototype.ValueTypeName = "vector";
  var ch = class {
    constructor(e, t, n) {
      let s = this, r = false, o = 0, a = 0, f, c = [];
      this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this._abortController = null, this.itemStart = function(d) {
        a++, r === false && s.onStart !== void 0 && s.onStart(d, o, a), r = true;
      }, this.itemEnd = function(d) {
        o++, s.onProgress !== void 0 && s.onProgress(d, o, a), o === a && (r = false, s.onLoad !== void 0 && s.onLoad());
      }, this.itemError = function(d) {
        s.onError !== void 0 && s.onError(d);
      }, this.resolveURL = function(d) {
        return d = d.normalize("NFC"), f ? f(d) : d;
      }, this.setURLModifier = function(d) {
        return f = d, this;
      }, this.addHandler = function(d, u) {
        return c.push(d, u), this;
      }, this.removeHandler = function(d) {
        let u = c.indexOf(d);
        return u !== -1 && c.splice(u, 2), this;
      }, this.getHandler = function(d) {
        for (let u = 0, l = c.length; u < l; u += 2) {
          let h = c[u], p = c[u + 1];
          if (h.global && (h.lastIndex = 0), h.test(d)) return p;
        }
        return null;
      }, this.abort = function() {
        return this.abortController.abort(), this._abortController = null, this;
      };
    }
    get abortController() {
      return this._abortController || (this._abortController = new AbortController()), this._abortController;
    }
  }, vx = new ch(), fh = class {
    constructor(e) {
      this.manager = e !== void 0 ? e : vx, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {}, this.priority = "auto", this.cache = "default", typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
    }
    load() {
    }
    loadAsync(e, t) {
      let n = this;
      return new Promise(function(s, r) {
        n.load(e, s, t, r);
      });
    }
    parse() {
    }
    setCrossOrigin(e) {
      return this.crossOrigin = e, this;
    }
    setWithCredentials(e) {
      return this.withCredentials = e, this;
    }
    setPath(e) {
      return this.path = e, this;
    }
    setResourcePath(e) {
      return this.resourcePath = e, this;
    }
    setRequestHeader(e) {
      return this.requestHeader = e, this;
    }
    setPriority(e) {
      return this.priority = e, this;
    }
    setCache(e) {
      return this.cache = e, this;
    }
    abort() {
      return this;
    }
  };
  fh.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var Kc = class extends In {
    static registerNode(e) {
      this.prototype._lightNode = e;
    }
    constructor(e, t = 1) {
      super(), this.isLight = true, this.type = "Light", this.color = new et(e), this.intensity = t;
    }
    copy(e, t) {
      return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, t;
    }
  }, da = class extends Kc {
    constructor(e, t, n) {
      super(e, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(In.DEFAULT_UP), this.updateMatrix(), this.groundColor = new et(t);
    }
    copy(e, t) {
      return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.groundColor = this.groundColor.getHex(), t;
    }
  }, Ap = new St(), S2 = new ie(), T2 = new ie(), dh = class {
    constructor(e) {
      this.camera = e, this.intensity = 1, this.bias = 0, this.biasNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Pt(512, 512), this.mapType = On, this.map = null, this.mapPass = null, this.matrix = new St(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new jr(), this._frameExtents = new Pt(1, 1), this._viewportCount = 1, this._viewports = [new Oi(0, 0, 1, 1)];
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getCamera() {
      return this.camera;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(e) {
      let t = this.camera;
      S2.setFromMatrixPosition(e.matrixWorld), t.position.copy(S2), T2.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(T2), t.updateMatrixWorld(), this._updateMatrix(t, this.matrix, this._frustum);
    }
    _updateMatrix(e, t, n, s) {
      Ap.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), n.setFromProjectionMatrix(Ap, e.coordinateSystem, e.reversedDepth);
      let r = this._frameExtents, o = s ? s.z / r.x : 1, a = s ? s.w / r.y : 1, f = s ? s.x / r.x : 0, c = s ? s.y / r.y : 0;
      e.coordinateSystem === bl || e.reversedDepth ? t.set(0.5 * o, 0, 0, 0.5 * o + f, 0, 0.5 * a, 0, 0.5 * a + c, 0, 0, 1, 0, 0, 0, 0, 1) : t.set(0.5 * o, 0, 0, 0.5 * o + f, 0, 0.5 * a, 0, 0.5 * a + c, 0, 0, 0.5, 0.5, 0, 0, 0, 1), t.multiply(Ap);
    }
    getViewport(e) {
      return this._viewports[e];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
    }
    copy(e) {
      return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this.mapType = e.mapType, this.biasNode = e.biasNode, this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      let e = {};
      return e.intensity = this.intensity, e.bias = this.bias, e.normalBias = this.normalBias, e.radius = this.radius, e.blurSamples = this.blurSamples, e.mapSize = this.mapSize.toArray(), e.mapType = this.mapType, e.camera = this.camera.toJSON(false).object, delete e.camera.matrix, e;
    }
  }, Fd = new ie(), Nd = new Cn(), ur = new ie(), ha = class extends In {
    constructor() {
      super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new St(), this.projectionMatrix = new St(), this.projectionMatrixInverse = new St(), this.coordinateSystem = Ds, this._reversedDepth = false;
    }
    get reversedDepth() {
      return this._reversedDepth;
    }
    copy(e, t) {
      return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
    }
    getWorldDirection(e) {
      return super.getWorldDirection(e).negate();
    }
    updateMatrixWorld(e) {
      super.updateMatrixWorld(e), this.matrixWorld.decompose(Fd, Nd, ur), ur.x === 1 && ur.y === 1 && ur.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Fd, Nd, ur.set(1, 1, 1)).invert();
    }
    updateWorldMatrix(e, t, n = false) {
      super.updateWorldMatrix(e, t, n), this.matrixWorld.decompose(Fd, Nd, ur), ur.x === 1 && ur.y === 1 && ur.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Fd, Nd, ur.set(1, 1, 1)).invert();
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }, ko = new ie(), C2 = new Pt(), E2 = new Pt(), bs = class extends ha {
    constructor(e = 50, t = 1, n = 0.1, s = 2e3) {
      super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
    }
    copy(e, t) {
      return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
    }
    setFocalLength(e) {
      let t = 0.5 * this.getFilmHeight() / e;
      this.fov = vl * 2 * Math.atan(t), this.updateProjectionMatrix();
    }
    getFocalLength() {
      let e = Math.tan(kc * 0.5 * this.fov);
      return 0.5 * this.getFilmHeight() / e;
    }
    getEffectiveFOV() {
      return vl * 2 * Math.atan(Math.tan(kc * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(e, t, n) {
      ko.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(ko.x, ko.y).multiplyScalar(-e / ko.z), ko.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(ko.x, ko.y).multiplyScalar(-e / ko.z);
    }
    getViewSize(e, t) {
      return this.getViewBounds(e, C2, E2), t.subVectors(E2, C2);
    }
    setViewOffset(e, t, n, s, r, o) {
      this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let e = this.near, t = e * Math.tan(kc * 0.5 * this.fov) / this.zoom, n = 2 * t, s = this.aspect * n, r = -0.5 * s, o = this.view;
      if (this.view !== null && this.view.enabled) {
        let f = o.fullWidth, c = o.fullHeight;
        r += o.offsetX * s / f, t -= o.offsetY * n / c, s *= o.width / f, n *= o.height / c;
      }
      let a = this.filmOffset;
      a !== 0 && (r += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
    }
  };
  var gr = class extends ha {
    constructor(e = -1, t = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
      super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = s, this.near = r, this.far = o, this.updateProjectionMatrix();
    }
    copy(e, t) {
      return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
    }
    setViewOffset(e, t, n, s, r, o) {
      this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2, r = n - e, o = n + e, a = s + t, f = s - t;
      if (this.view !== null && this.view.enabled) {
        let c = (this.right - this.left) / this.view.fullWidth / this.zoom, d = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        r += c * this.view.offsetX, o = r + c * this.view.width, a -= d * this.view.offsetY, f = a - d * this.view.height;
      }
      this.projectionMatrix.makeOrthographic(r, o, a, f, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
    }
  }, Cp = class extends dh {
    constructor() {
      super(new gr(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
    }
  }, Ks = class extends Kc {
    constructor(e, t) {
      super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(In.DEFAULT_UP), this.updateMatrix(), this.target = new In(), this.shadow = new Cp();
    }
    dispose() {
      super.dispose(), this.shadow.dispose();
    }
    copy(e) {
      return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.shadow = this.shadow.toJSON(), t.object.target = this.target.uuid, t;
    }
  };
  var ml = -90, Al = 1, Il = class extends In {
    constructor(e, t, n) {
      super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
      let s = new bs(ml, Al, e, t);
      s.layers = this.layers, this.add(s);
      let r = new bs(ml, Al, e, t);
      r.layers = this.layers, this.add(r);
      let o = new bs(ml, Al, e, t);
      o.layers = this.layers, this.add(o);
      let a = new bs(ml, Al, e, t);
      a.layers = this.layers, this.add(a);
      let f = new bs(ml, Al, e, t);
      f.layers = this.layers, this.add(f);
      let c = new bs(ml, Al, e, t);
      c.layers = this.layers, this.add(c);
    }
    updateCoordinateSystem() {
      let e = this.coordinateSystem, t = this.children.concat(), [n, s, r, o, a, f] = t;
      for (let c of t) this.remove(c);
      if (e === Ds) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), f.up.set(0, 1, 0), f.lookAt(0, 0, -1);
      else if (e === bl) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), f.up.set(0, -1, 0), f.lookAt(0, 0, -1);
      else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
      for (let c of t) this.add(c), c.updateMatrixWorld();
    }
    update(e, t) {
      this.parent === null && this.updateMatrixWorld();
      let { renderTarget: n, activeMipmapLevel: s } = this;
      this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
      let [r, o, a, f, c, d] = this.children, u = e.getRenderTarget(), l = e.getActiveCubeFace(), h = e.getActiveMipmapLevel(), p = e.xr.enabled;
      e.xr.enabled = false;
      let A = n.texture.mipmapsAutoUpdate;
      n.texture.mipmapsAutoUpdate = false;
      let m = false;
      e.isWebGLRenderer === true ? m = e.state.buffers.depth.getReversed() : m = e.reversedDepthBuffer, e.setRenderTarget(n, 0, s), m && e.autoClear === false && e.clearDepth(), e.render(t, r), e.setRenderTarget(n, 1, s), m && e.autoClear === false && e.clearDepth(), e.render(t, o), e.setRenderTarget(n, 2, s), m && e.autoClear === false && e.clearDepth(), e.render(t, a), e.setRenderTarget(n, 3, s), m && e.autoClear === false && e.clearDepth(), e.render(t, f), e.setRenderTarget(n, 4, s), m && e.autoClear === false && e.clearDepth(), e.render(t, c), n.texture.mipmapsAutoUpdate = A, e.setRenderTarget(n, 5, s), m && e.autoClear === false && e.clearDepth(), e.render(t, d), e.setRenderTarget(u, l, h), e.xr.enabled = p, n.texture.needsPMREMUpdate = true;
    }
  }, hh = class extends bs {
    constructor(e = []) {
      super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e, this.perCameraFrustumCulled = false;
    }
  };
  var rm = "\\[\\]\\.:\\/", Yv = new RegExp("[" + rm + "]", "g"), om = "[^" + rm + "]", Xv = "[^" + rm.replace("\\.", "") + "]", jv = /((?:WC+[\/:])*)/.source.replace("WC", om), Qv = /(WCOD+)?/.source.replace("WCOD", Xv), Jv = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", om), Kv = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", om), _v = new RegExp("^" + jv + Qv + Jv + Kv + "$"), $v = ["material", "materials", "bones", "map"], Ep = class {
    constructor(e, t, n) {
      let s = n || Bi.parseTrackName(t);
      this._targetGroup = e, this._bindings = e.subscribe_(t, s);
    }
    getValue(e, t) {
      this.bind();
      let n = this._targetGroup.nCachedObjects_, s = this._bindings[n];
      s !== void 0 && s.getValue(e, t);
    }
    setValue(e, t) {
      let n = this._bindings;
      for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s) n[s].setValue(e, t);
    }
    bind() {
      let e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
    }
    unbind() {
      let e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
    }
  }, Bi = class i {
    constructor(e, t, n) {
      this.path = t, this.parsedPath = n || i.parseTrackName(t), this.node = i.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
    static create(e, t, n) {
      return e && e.isAnimationObjectGroup ? new i.Composite(e, t, n) : new i(e, t, n);
    }
    static sanitizeNodeName(e) {
      return e.replace(/\s/g, "_").replace(Yv, "");
    }
    static parseTrackName(e) {
      let t = _v.exec(e);
      if (t === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + e);
      let n = { nodeName: t[2], objectName: t[3], objectIndex: t[4], propertyName: t[5], propertyIndex: t[6] }, s = n.nodeName && n.nodeName.lastIndexOf(".");
      if (s !== void 0 && s !== -1) {
        let r = n.nodeName.substring(s + 1);
        $v.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, s), n.objectName = r);
      }
      if (n.propertyName === null || n.propertyName.length === 0) throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + e);
      return n;
    }
    static findNode(e, t) {
      if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
      if (e.skeleton) {
        let n = e.skeleton.getBoneByName(t);
        if (n !== void 0) return n;
      }
      if (e.children) {
        let n = function(r) {
          for (let o = 0; o < r.length; o++) {
            let a = r[o];
            if (a.name === t || a.uuid === t) return a;
            let f = n(a.children);
            if (f) return f;
          }
          return null;
        }, s = n(e.children);
        if (s) return s;
      }
      return null;
    }
    _getValue_unavailable() {
    }
    _setValue_unavailable() {
    }
    _getValue_direct(e, t) {
      e[t] = this.targetObject[this.propertyName];
    }
    _getValue_array(e, t) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) e[t++] = n[s];
    }
    _getValue_arrayElement(e, t) {
      e[t] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(e, t) {
      this.resolvedProperty.toArray(e, t);
    }
    _setValue_direct(e, t) {
      this.targetObject[this.propertyName] = e[t];
    }
    _setValue_direct_setNeedsUpdate(e, t) {
      this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = true;
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
      this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_array(e, t) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
    }
    _setValue_array_setNeedsUpdate(e, t) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
      this.targetObject.needsUpdate = true;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
      this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_arrayElement(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t];
    }
    _setValue_arrayElement_setNeedsUpdate(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = true;
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_fromArray(e, t) {
      this.resolvedProperty.fromArray(e, t);
    }
    _setValue_fromArray_setNeedsUpdate(e, t) {
      this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = true;
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
      this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _getValue_unbound(e, t) {
      this.bind(), this.getValue(e, t);
    }
    _setValue_unbound(e, t) {
      this.bind(), this.setValue(e, t);
    }
    bind() {
      let e = this.node, t = this.parsedPath, n = t.objectName, s = t.propertyName, r = t.propertyIndex;
      if (e || (e = i.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) {
        vt("PropertyBinding: No target node found for track: " + this.path + ".");
        return;
      }
      if (n) {
        let c = t.objectIndex;
        switch (n) {
          case "materials":
            if (!e.material) {
              wt("PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.materials) {
              wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
              return;
            }
            e = e.material.materials;
            break;
          case "bones":
            if (!e.skeleton) {
              wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
              return;
            }
            e = e.skeleton.bones;
            for (let d = 0; d < e.length; d++) if (e[d].name === c) {
              c = d;
              break;
            }
            break;
          case "map":
            if ("map" in e) {
              e = e.map;
              break;
            }
            if (!e.material) {
              wt("PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.map) {
              wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
              return;
            }
            e = e.material.map;
            break;
          default:
            if (e[n] === void 0) {
              wt("PropertyBinding: Can not bind to objectName of node undefined.", this);
              return;
            }
            e = e[n];
        }
        if (c !== void 0) {
          if (e[c] === void 0) {
            wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
            return;
          }
          e = e[c];
        }
      }
      let o = e[s];
      if (o === void 0) {
        let c = t.nodeName;
        wt("PropertyBinding: Trying to update property for track: " + c + "." + s + " but it wasn't found.", e);
        return;
      }
      let a = this.Versioning.None;
      this.targetObject = e, e.isMaterial === true ? a = this.Versioning.NeedsUpdate : e.isObject3D === true && (a = this.Versioning.MatrixWorldNeedsUpdate);
      let f = this.BindingType.Direct;
      if (r !== void 0) {
        if (s === "morphTargetInfluences") {
          if (!e.geometry) {
            wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
            return;
          }
          if (!e.geometry.morphAttributes) {
            wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
            return;
          }
          e.morphTargetDictionary[r] !== void 0 && (r = e.morphTargetDictionary[r]);
        }
        f = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = r;
      } else o.fromArray !== void 0 && o.toArray !== void 0 ? (f = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (f = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = s;
      this.getValue = this.GetterByBindingType[f], this.setValue = this.SetterByBindingTypeAndVersioning[f][a];
    }
    unbind() {
      this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
  };
  Bi.Composite = Ep;
  Bi.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
  Bi.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
  Bi.prototype.GetterByBindingType = [Bi.prototype._getValue_direct, Bi.prototype._getValue_array, Bi.prototype._getValue_arrayElement, Bi.prototype._getValue_toArray];
  Bi.prototype.SetterByBindingTypeAndVersioning = [[Bi.prototype._setValue_direct, Bi.prototype._setValue_direct_setNeedsUpdate, Bi.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [Bi.prototype._setValue_array, Bi.prototype._setValue_array_setNeedsUpdate, Bi.prototype._setValue_array_setMatrixWorldNeedsUpdate], [Bi.prototype._setValue_arrayElement, Bi.prototype._setValue_arrayElement_setNeedsUpdate, Bi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [Bi.prototype._setValue_fromArray, Bi.prototype._setValue_fromArray_setNeedsUpdate, Bi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
  var xk = new Float32Array(1);
  var k2 = new St(), Pl = class {
    constructor(e, t, n = 0, s = 1 / 0) {
      this.ray = new Tl(e, t), this.near = n, this.far = s, this.camera = null, this.layers = new wl(), this.params = { Mesh: {}, Line: { threshold: 1 }, LOD: {}, Points: { threshold: 1 }, Sprite: {} };
    }
    set(e, t) {
      this.ray.set(e, t);
    }
    setFromCamera(e, t) {
      t.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(e.x, e.y, 0.5).unproject(t).sub(this.ray.origin).normalize(), this.camera = t) : t.isOrthographicCamera ? (this.ray.origin.set(e.x, e.y, t.projectionMatrix.elements[14]).unproject(t), this.ray.direction.set(0, 0, -1).transformDirection(t.matrixWorld), this.camera = t) : wt("Raycaster: Unsupported camera type: " + t.type);
    }
    setFromXRController(e) {
      return k2.identity().extractRotation(e.matrixWorld), this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(k2), this;
    }
    intersectObject(e, t = true, n = []) {
      return kp(e, this, n, t), n.sort(R2), n;
    }
    intersectObjects(e, t = true, n = []) {
      for (let s = 0, r = e.length; s < r; s++) kp(e[s], this, n, t);
      return n.sort(R2), n;
    }
  };
  function R2(i, e) {
    return i.distance - e.distance;
  }
  function kp(i, e, t, n) {
    let s = true;
    if (i.layers.test(e.layers) && i.raycast(e, t) === false && (s = false), s === true && n === true) {
      let r = i.children;
      for (let o = 0, a = r.length; o < a; o++) kp(r[o], e, t, true);
    }
  }
  var Rp = class {
    static {
      this.prototype.isMatrix2 = true;
    }
    constructor(e, t, n, s) {
      this.elements = [1, 0, 0, 1], e !== void 0 && this.set(e, t, n, s);
    }
    identity() {
      return this.set(1, 0, 0, 1), this;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 4; n++) this.elements[n] = e[n + t];
      return this;
    }
    set(e, t, n, s) {
      let r = this.elements;
      return r[0] = e, r[2] = t, r[1] = n, r[3] = s, this;
    }
  };
  function am(i, e, t, n) {
    let s = eM(n);
    switch (t) {
      case jp:
        return i * e;
      case No:
        return i * e / s.components * s.byteLength;
      case ef:
        return i * e / s.components * s.byteLength;
      case Uo:
        return i * e * 2 / s.components * s.byteLength;
      case bh:
        return i * e * 2 / s.components * s.byteLength;
      case Qp:
        return i * e * 3 / s.components * s.byteLength;
      case vs:
        return i * e * 4 / s.components * s.byteLength;
      case yh:
        return i * e * 4 / s.components * s.byteLength;
      case tf:
      case nf:
        return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
      case sf:
      case rf:
        return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case Mh:
      case Sh:
        return Math.max(i, 16) * Math.max(e, 8) / 4;
      case vh:
      case wh:
        return Math.max(i, 8) * Math.max(e, 8) / 2;
      case Th:
      case Ch:
      case kh:
      case Rh:
        return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
      case Eh:
      case of:
      case Ih:
        return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case Ph:
        return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case Bh:
        return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
      case Lh:
        return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
      case Dh:
        return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
      case Fh:
        return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
      case Nh:
        return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
      case Uh:
        return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
      case zh:
        return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
      case Oh:
        return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
      case Gh:
        return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
      case Vh:
        return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
      case Hh:
        return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
      case Wh:
        return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
      case qh:
        return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
      case Zh:
      case Yh:
      case Xh:
        return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
      case jh:
      case Qh:
        return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
      case af:
      case Jh:
        return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${t} format.`);
  }
  function eM(i) {
    switch (i) {
      case On:
      case qp:
        return { byteLength: 1, components: 1 };
      case Fl:
      case Zp:
      case Ts:
        return { byteLength: 2, components: 1 };
      case gh:
      case xh:
        return { byteLength: 2, components: 4 };
      case rs:
      case Ah:
      case ss:
        return { byteLength: 4, components: 1 };
      case Yp:
      case Xp:
        return { byteLength: 4, components: 3 };
    }
    throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`);
  }
  typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "187" } }));
  typeof window < "u" && (window.__THREE__ ? vt("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "187");
  function Wx() {
    let i = null, e = false, t = null, n = null;
    function s(r, o) {
      n = i.requestAnimationFrame(s), t(r, o);
    }
    return { start: function() {
      e !== true && t !== null && i !== null && (n = i.requestAnimationFrame(s), e = true);
    }, stop: function() {
      i !== null && i.cancelAnimationFrame(n), e = false;
    }, setAnimationLoop: function(r) {
      t = r;
    }, setContext: function(r) {
      i = r;
    } };
  }
  function aM(i) {
    let e = /* @__PURE__ */ new WeakMap();
    function t(a, f) {
      let c = a.array, d = a.usage, u = c.byteLength, l = i.createBuffer();
      i.bindBuffer(f, l), i.bufferData(f, c, d), a.onUploadCallback();
      let h;
      if (c instanceof Float32Array) h = i.FLOAT;
      else if (typeof Float16Array < "u" && c instanceof Float16Array) h = i.HALF_FLOAT;
      else if (c instanceof Uint16Array) a.isFloat16BufferAttribute ? h = i.HALF_FLOAT : h = i.UNSIGNED_SHORT;
      else if (c instanceof Int16Array) h = i.SHORT;
      else if (c instanceof Uint32Array) h = i.UNSIGNED_INT;
      else if (c instanceof Int32Array) h = i.INT;
      else if (c instanceof Int8Array) h = i.BYTE;
      else if (c instanceof Uint8Array) h = i.UNSIGNED_BYTE;
      else if (c instanceof Uint8ClampedArray) h = i.UNSIGNED_BYTE;
      else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
      return { buffer: l, type: h, bytesPerElement: c.BYTES_PER_ELEMENT, version: a.version, size: u };
    }
    function n(a, f, c) {
      let d = f.array, u = f.updateRanges;
      if (i.bindBuffer(c, a), u.length === 0) i.bufferSubData(c, 0, d);
      else {
        u.sort((h, p) => h.start - p.start);
        let l = 0;
        for (let h = 1; h < u.length; h++) {
          let p = u[l], A = u[h];
          A.start <= p.start + p.count + 1 ? p.count = Math.max(p.count, A.start + A.count - p.start) : (++l, u[l] = A);
        }
        u.length = l + 1;
        for (let h = 0, p = u.length; h < p; h++) {
          let A = u[h];
          i.bufferSubData(c, A.start * d.BYTES_PER_ELEMENT, d, A.start, A.count);
        }
        f.clearUpdateRanges();
      }
      f.onUploadCallback();
    }
    function s(a) {
      return a.isInterleavedBufferAttribute && (a = a.data), e.get(a);
    }
    function r(a) {
      a.isInterleavedBufferAttribute && (a = a.data);
      let f = e.get(a);
      f && (i.deleteBuffer(f.buffer), e.delete(a));
    }
    function o(a, f) {
      if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
        let d = e.get(a);
        (!d || d.version < a.version) && e.set(a, { buffer: a.buffer, type: a.type, bytesPerElement: a.elementSize, version: a.version });
        return;
      }
      let c = e.get(a);
      if (c === void 0) e.set(a, t(a, f));
      else if (c.version < a.version) {
        if (c.size !== a.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
        n(c.buffer, a, f), c.version = a.version;
      }
    }
    return { get: s, remove: r, update: o };
  }
  var lM = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, cM = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, fM = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, dM = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, hM = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, uM = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, pM = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, mM = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, AM = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`, gM = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, xM = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, bM = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, yM = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, vM = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, MM = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, wM = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, SM = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, TM = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, CM = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, EM = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`, kM = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`, RM = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`, IM = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`, PM = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, BM = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`, LM = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, DM = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, FM = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, NM = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, UM = "gl_FragColor = linearToOutputTexel( gl_FragColor );", zM = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, OM = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`, GM = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`, VM = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, HM = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, WM = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, qM = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, ZM = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, YM = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, XM = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, jM = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, QM = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, JM = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, KM = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, _M = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`, $M = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`, ew = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, tw = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, iw = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, nw = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, sw = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, rw = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, ow = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, aw = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, lw = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, cw = `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`, fw = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, dw = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, hw = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, uw = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, pw = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, mw = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Aw = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, gw = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, xw = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, bw = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, yw = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, vw = `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Mw = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, ww = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Sw = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Tw = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Cw = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Ew = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, kw = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Rw = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`, Iw = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Pw = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Bw = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Lw = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Dw = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Fw = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Nw = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`, Uw = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, zw = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Ow = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Gw = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Vw = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Hw = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Ww = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`, qw = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, Zw = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, Yw = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Xw = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, jw = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, Qw = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Jw = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Kw = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, _w = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, $w = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, e5 = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, t5 = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, i5 = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, n5 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, s5 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, r5 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, o5 = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, a5 = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, l5 = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, c5 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, f5 = `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, d5 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, h5 = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, u5 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, p5 = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, m5 = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, A5 = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`, g5 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, x5 = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, b5 = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, y5 = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, v5 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, M5 = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, w5 = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, S5 = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, T5 = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, C5 = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, E5 = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, k5 = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, R5 = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, I5 = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, P5 = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, B5 = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, L5 = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, D5 = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, F5 = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, N5 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, U5 = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, z5 = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, O5 = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, G5 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Zt = { alphahash_fragment: lM, alphahash_pars_fragment: cM, alphamap_fragment: fM, alphamap_pars_fragment: dM, alphatest_fragment: hM, alphatest_pars_fragment: uM, aomap_fragment: pM, aomap_pars_fragment: mM, batching_pars_vertex: AM, batching_vertex: gM, begin_vertex: xM, beginnormal_vertex: bM, bsdfs: yM, iridescence_fragment: vM, bumpmap_pars_fragment: MM, clipping_planes_fragment: wM, clipping_planes_pars_fragment: SM, clipping_planes_pars_vertex: TM, clipping_planes_vertex: CM, color_fragment: EM, color_pars_fragment: kM, color_pars_vertex: RM, color_vertex: IM, common: PM, defaultnormal_vertex: BM, displacementmap_pars_vertex: LM, displacementmap_vertex: DM, emissivemap_fragment: FM, emissivemap_pars_fragment: NM, colorspace_fragment: UM, colorspace_pars_fragment: zM, envmap_fragment: OM, envmap_common_pars_fragment: GM, envmap_pars_fragment: VM, envmap_pars_vertex: HM, envmap_physical_pars_fragment: $M, envmap_vertex: WM, fog_vertex: qM, fog_pars_vertex: ZM, fog_fragment: YM, fog_pars_fragment: XM, gradientmap_pars_fragment: jM, lightmap_pars_fragment: QM, lights_lambert_fragment: JM, lights_lambert_pars_fragment: KM, lights_pars_begin: _M, lights_toon_fragment: ew, lights_toon_pars_fragment: tw, lights_phong_fragment: iw, lights_phong_pars_fragment: nw, lights_physical_fragment: sw, lights_physical_pars_fragment: rw, lights_fragment_begin: ow, lights_fragment_maps: aw, lights_fragment_end: lw, lightprobes_pars_fragment: cw, logdepthbuf_fragment: fw, logdepthbuf_pars_fragment: dw, logdepthbuf_pars_vertex: hw, logdepthbuf_vertex: uw, map_fragment: pw, map_pars_fragment: mw, map_particle_fragment: Aw, map_particle_pars_fragment: gw, metalnessmap_fragment: xw, metalnessmap_pars_fragment: bw, morphinstance_vertex: yw, morphcolor_vertex: vw, morphnormal_vertex: Mw, morphtarget_pars_vertex: ww, morphtarget_vertex: Sw, normal_fragment_begin: Tw, normal_fragment_maps: Cw, normal_pars_fragment: Ew, normal_pars_vertex: kw, normal_vertex: Rw, normalmap_pars_fragment: Iw, clearcoat_normal_fragment_begin: Pw, clearcoat_normal_fragment_maps: Bw, clearcoat_pars_fragment: Lw, iridescence_pars_fragment: Dw, opaque_fragment: Fw, packing: Nw, premultiplied_alpha_fragment: Uw, project_vertex: zw, dithering_fragment: Ow, dithering_pars_fragment: Gw, roughnessmap_fragment: Vw, roughnessmap_pars_fragment: Hw, shadowmap_pars_fragment: Ww, shadowmap_pars_vertex: qw, shadowmap_vertex: Zw, shadowmask_pars_fragment: Yw, skinbase_vertex: Xw, skinning_pars_vertex: jw, skinning_vertex: Qw, skinnormal_vertex: Jw, specularmap_fragment: Kw, specularmap_pars_fragment: _w, tonemapping_fragment: $w, tonemapping_pars_fragment: e5, transmission_fragment: t5, transmission_pars_fragment: i5, uv_pars_fragment: n5, uv_pars_vertex: s5, uv_vertex: r5, worldpos_vertex: o5, background_vert: a5, background_frag: l5, backgroundCube_vert: c5, backgroundCube_frag: f5, cube_vert: d5, cube_frag: h5, depth_vert: u5, depth_frag: p5, distance_vert: m5, distance_frag: A5, equirect_vert: g5, equirect_frag: x5, linedashed_vert: b5, linedashed_frag: y5, meshbasic_vert: v5, meshbasic_frag: M5, meshlambert_vert: w5, meshlambert_frag: S5, meshmatcap_vert: T5, meshmatcap_frag: C5, meshnormal_vert: E5, meshnormal_frag: k5, meshphong_vert: R5, meshphong_frag: I5, meshphysical_vert: P5, meshphysical_frag: B5, meshtoon_vert: L5, meshtoon_frag: D5, points_vert: F5, points_frag: N5, shadow_vert: U5, shadow_frag: z5, sprite_vert: O5, sprite_frag: G5 }, Je = { common: { diffuse: { value: new et(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Rt() }, alphaMap: { value: null }, alphaMapTransform: { value: new Rt() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Rt() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Rt() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Rt() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Rt() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Rt() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Rt() }, normalScale: { value: new Pt(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Rt() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Rt() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Rt() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Rt() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new et(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, sunLights: { value: [], properties: { direction: {}, color: {} } }, sunLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, sunShadowMatrix: { value: [] }, sunShadowCascade: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: [] }, probesMin: { value: [] }, probesMax: { value: [] }, probesResolution: { value: [] } }, points: { diffuse: { value: new et(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Rt() }, alphaTest: { value: 0 }, uvTransform: { value: new Rt() } }, sprite: { diffuse: { value: new et(16777215) }, opacity: { value: 1 }, center: { value: new Pt(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Rt() }, alphaMap: { value: null }, alphaMapTransform: { value: new Rt() }, alphaTest: { value: 0 } } }, yr = { basic: { uniforms: Gn([Je.common, Je.specularmap, Je.envmap, Je.aomap, Je.lightmap, Je.fog]), vertexShader: Zt.meshbasic_vert, fragmentShader: Zt.meshbasic_frag }, lambert: { uniforms: Gn([Je.common, Je.specularmap, Je.envmap, Je.aomap, Je.lightmap, Je.emissivemap, Je.bumpmap, Je.normalmap, Je.displacementmap, Je.fog, Je.lights, { emissive: { value: new et(0) }, envMapIntensity: { value: 1 } }]), vertexShader: Zt.meshlambert_vert, fragmentShader: Zt.meshlambert_frag }, phong: { uniforms: Gn([Je.common, Je.specularmap, Je.envmap, Je.aomap, Je.lightmap, Je.emissivemap, Je.bumpmap, Je.normalmap, Je.displacementmap, Je.fog, Je.lights, { emissive: { value: new et(0) }, specular: { value: new et(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: Zt.meshphong_vert, fragmentShader: Zt.meshphong_frag }, standard: { uniforms: Gn([Je.common, Je.envmap, Je.aomap, Je.lightmap, Je.emissivemap, Je.bumpmap, Je.normalmap, Je.displacementmap, Je.roughnessmap, Je.metalnessmap, Je.fog, Je.lights, { emissive: { value: new et(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Zt.meshphysical_vert, fragmentShader: Zt.meshphysical_frag }, toon: { uniforms: Gn([Je.common, Je.aomap, Je.lightmap, Je.emissivemap, Je.bumpmap, Je.normalmap, Je.displacementmap, Je.gradientmap, Je.fog, Je.lights, { emissive: { value: new et(0) } }]), vertexShader: Zt.meshtoon_vert, fragmentShader: Zt.meshtoon_frag }, matcap: { uniforms: Gn([Je.common, Je.bumpmap, Je.normalmap, Je.displacementmap, Je.fog, { matcap: { value: null } }]), vertexShader: Zt.meshmatcap_vert, fragmentShader: Zt.meshmatcap_frag }, points: { uniforms: Gn([Je.points, Je.fog]), vertexShader: Zt.points_vert, fragmentShader: Zt.points_frag }, dashed: { uniforms: Gn([Je.common, Je.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Zt.linedashed_vert, fragmentShader: Zt.linedashed_frag }, depth: { uniforms: Gn([Je.common, Je.displacementmap]), vertexShader: Zt.depth_vert, fragmentShader: Zt.depth_frag }, normal: { uniforms: Gn([Je.common, Je.bumpmap, Je.normalmap, Je.displacementmap, { opacity: { value: 1 } }]), vertexShader: Zt.meshnormal_vert, fragmentShader: Zt.meshnormal_frag }, sprite: { uniforms: Gn([Je.sprite, Je.fog]), vertexShader: Zt.sprite_vert, fragmentShader: Zt.sprite_frag }, background: { uniforms: { uvTransform: { value: new Rt() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Zt.background_vert, fragmentShader: Zt.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Rt() } }, vertexShader: Zt.backgroundCube_vert, fragmentShader: Zt.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Zt.cube_vert, fragmentShader: Zt.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: Zt.equirect_vert, fragmentShader: Zt.equirect_frag }, distance: { uniforms: Gn([Je.common, Je.displacementmap, { referencePosition: { value: new ie() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Zt.distance_vert, fragmentShader: Zt.distance_frag }, shadow: { uniforms: Gn([Je.lights, Je.fog, { color: { value: new et(0) }, opacity: { value: 1 } }]), vertexShader: Zt.shadow_vert, fragmentShader: Zt.shadow_frag } };
  yr.physical = { uniforms: Gn([yr.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Rt() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Rt() }, clearcoatNormalScale: { value: new Pt(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Rt() }, diffuseRoughness: { value: 0 }, diffuseRoughnessMap: { value: null }, diffuseRoughnessMapTransform: { value: new Rt() }, dispersion: { value: 0 }, retroreflectivity: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Rt() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Rt() }, sheen: { value: 0 }, sheenColor: { value: new et(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Rt() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Rt() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Rt() }, transmissionSamplerSize: { value: new Pt() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Rt() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new et(0) }, specularColor: { value: new et(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Rt() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Rt() }, anisotropyVector: { value: new Pt() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Rt() } }]), vertexShader: Zt.meshphysical_vert, fragmentShader: Zt.meshphysical_frag };
  var _h = { r: 0, b: 0, g: 0 }, V5 = new St(), qx = new Rt();
  qx.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
  function H5(i, e, t, n, s, r) {
    let o = new et(0), a = s === true ? 0 : 1, f, c, d = null, u = 0, l = null;
    function h(b) {
      let w = b.isScene === true ? b.background : null;
      if (w && w.isTexture) {
        let y = b.backgroundBlurriness > 0;
        w = e.get(w, y);
      }
      return w;
    }
    function p(b) {
      let w = false, y = h(b);
      y === null ? m(o, a) : y && y.isColor && (m(y, 1), w = true);
      let g = i.xr.getEnvironmentBlendMode();
      g === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, r) : g === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, r), (i.autoClear || w) && (t.buffers.depth.setTest(true), t.buffers.depth.setMask(true), t.buffers.color.setMask(true), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
    }
    function A(b, w) {
      let y = h(w);
      y && y.isCubeTexture ? (c === void 0 && (c = new ci(new Js(1, 1, 1), new Qn({ name: "BackgroundCubeMaterial", uniforms: xa(yr.backgroundCube.uniforms), vertexShader: yr.backgroundCube.vertexShader, fragmentShader: yr.backgroundCube.fragmentShader, side: Jn, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function(g, T, v) {
        this.matrixWorld.copyPosition(v.matrixWorld);
      }, Object.defineProperty(c.material, "envMap", { get: function() {
        return this.uniforms.envMap.value;
      } }), n.update(c)), c.material.uniforms.envMap.value = y, c.material.uniforms.backgroundBlurriness.value = w.backgroundBlurriness, c.material.uniforms.backgroundIntensity.value = w.backgroundIntensity, c.material.uniforms.backgroundRotation.value.setFromMatrix4(V5.makeRotationFromEuler(w.backgroundRotation)).transpose(), y.isRenderTargetTexture === false && c.material.uniforms.backgroundRotation.value.premultiply(qx), c.material.toneMapped = Kt.getTransfer(y.colorSpace) !== mi, (d !== y || u !== y.version || l !== i.toneMapping) && (c.material.needsUpdate = true, d = y, u = y.version, l = i.toneMapping), c.layers.enableAll(), b.unshift(c, c.geometry, c.material, 0, 0, null)) : y && y.isTexture && (f === void 0 && (f = new ci(new jn(2, 2), new Qn({ name: "BackgroundMaterial", uniforms: xa(yr.background.uniforms), vertexShader: yr.background.vertexShader, fragmentShader: yr.background.fragmentShader, side: Fo, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), f.geometry.deleteAttribute("normal"), Object.defineProperty(f.material, "map", { get: function() {
        return this.uniforms.t2D.value;
      } }), n.update(f)), f.material.uniforms.t2D.value = y, f.material.uniforms.backgroundIntensity.value = w.backgroundIntensity, f.material.toneMapped = Kt.getTransfer(y.colorSpace) !== mi, y.matrixAutoUpdate === true && y.updateMatrix(), f.material.uniforms.uvTransform.value.copy(y.matrix), (d !== y || u !== y.version || l !== i.toneMapping) && (f.material.needsUpdate = true, d = y, u = y.version, l = i.toneMapping), f.layers.enableAll(), b.unshift(f, f.geometry, f.material, 0, 0, null));
    }
    function m(b, w) {
      b.getRGB(_h, sm(i)), t.buffers.color.setClear(_h.r, _h.g, _h.b, w, r);
    }
    function x() {
      c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0), f !== void 0 && (f.geometry.dispose(), f.material.dispose(), f = void 0);
    }
    return { getClearColor: function() {
      return o;
    }, setClearColor: function(b, w = 1) {
      o.set(b), a = w, m(o, a);
    }, getClearAlpha: function() {
      return a;
    }, setClearAlpha: function(b) {
      a = b, m(o, a);
    }, render: p, addToRenderList: A, dispose: x };
  }
  function W5(i, e) {
    let t = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = l(null), r = s, o = false;
    function a(k, L, F, D, U) {
      let H = false, q = u(k, D, F, L);
      r !== q && (r = q, c(r.object)), H = h(k, D, F, U), H && p(k, D, F, U), U !== null && e.update(U, i.ELEMENT_ARRAY_BUFFER), (H || o) && (o = false, y(k, L, F, D), U !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(U).buffer));
    }
    function f() {
      return i.createVertexArray();
    }
    function c(k) {
      return i.bindVertexArray(k);
    }
    function d(k) {
      return i.deleteVertexArray(k);
    }
    function u(k, L, F, D) {
      let U = D.wireframe === true, H = n[L.id];
      H === void 0 && (H = {}, n[L.id] = H);
      let q = k.isInstancedMesh === true ? k.id : 0, Y = H[q];
      Y === void 0 && (Y = {}, H[q] = Y);
      let X = Y[F.id];
      X === void 0 && (X = {}, Y[F.id] = X);
      let se = X[U];
      return se === void 0 && (se = l(f()), X[U] = se), se;
    }
    function l(k) {
      let L = [], F = [], D = [];
      for (let U = 0; U < t; U++) L[U] = 0, F[U] = 0, D[U] = 0;
      return { geometry: null, program: null, wireframe: false, newAttributes: L, enabledAttributes: F, attributeDivisors: D, object: k, attributes: {}, index: null };
    }
    function h(k, L, F, D) {
      let U = r.attributes, H = L.attributes, q = 0, Y = F.getAttributes();
      for (let X in Y) if (Y[X].location >= 0) {
        let le = U[X], ye = H[X];
        if (ye === void 0 && (X === "instanceMatrix" && k.instanceMatrix && (ye = k.instanceMatrix), X === "instanceColor" && k.instanceColor && (ye = k.instanceColor)), le === void 0 || le.attribute !== ye || ye && le.data !== ye.data) return true;
        q++;
      }
      return r.attributesNum !== q || r.index !== D;
    }
    function p(k, L, F, D) {
      let U = {}, H = L.attributes, q = 0, Y = F.getAttributes();
      for (let X in Y) if (Y[X].location >= 0) {
        let le = H[X];
        le === void 0 && (X === "instanceMatrix" && k.instanceMatrix && (le = k.instanceMatrix), X === "instanceColor" && k.instanceColor && (le = k.instanceColor));
        let ye = {};
        ye.attribute = le, le && le.data && (ye.data = le.data), U[X] = ye, q++;
      }
      r.attributes = U, r.attributesNum = q, r.index = D;
    }
    function A() {
      let k = r.newAttributes;
      for (let L = 0, F = k.length; L < F; L++) k[L] = 0;
    }
    function m(k) {
      x(k, 0);
    }
    function x(k, L) {
      let F = r.newAttributes, D = r.enabledAttributes, U = r.attributeDivisors;
      F[k] = 1, D[k] === 0 && (i.enableVertexAttribArray(k), D[k] = 1), U[k] !== L && (i.vertexAttribDivisor(k, L), U[k] = L);
    }
    function b() {
      let k = r.newAttributes, L = r.enabledAttributes;
      for (let F = 0, D = L.length; F < D; F++) L[F] !== k[F] && (i.disableVertexAttribArray(F), L[F] = 0);
    }
    function w(k, L, F, D, U, H, q) {
      q === true ? i.vertexAttribIPointer(k, L, F, U, H) : i.vertexAttribPointer(k, L, F, D, U, H);
    }
    function y(k, L, F, D) {
      A();
      let U = D.attributes, H = F.getAttributes(), q = L.defaultAttributeValues;
      for (let Y in H) {
        let X = H[Y];
        if (X.location >= 0) {
          let se = U[Y];
          if (se === void 0 && (Y === "instanceMatrix" && k.instanceMatrix && (se = k.instanceMatrix), Y === "instanceColor" && k.instanceColor && (se = k.instanceColor)), se !== void 0) {
            let le = se.normalized, ye = se.itemSize, Pe = e.get(se);
            if (Pe === void 0) continue;
            let _ = Pe.buffer, re = Pe.type, Ce = Pe.bytesPerElement, me = re === i.INT || re === i.UNSIGNED_INT || se.gpuType === Ah;
            if (se.isInterleavedBufferAttribute) {
              let Ae = se.data, ne = Ae.isInterleavedBuffer === true ? Ae.stride : Ae.itemSize, Oe = se.offset;
              if (Ae.isInstancedInterleavedBuffer || Ae.isInstancedBufferAttribute) {
                for (let pe = 0; pe < X.locationSize; pe++) x(X.location + pe, Ae.meshPerAttribute);
                k.isInstancedMesh !== true && D._maxInstanceCount === void 0 && (D._maxInstanceCount = Ae.meshPerAttribute * Ae.count);
              } else for (let pe = 0; pe < X.locationSize; pe++) m(X.location + pe);
              i.bindBuffer(i.ARRAY_BUFFER, _);
              for (let pe = 0; pe < X.locationSize; pe++) w(X.location + pe, ye / X.locationSize, re, le, ne * Ce, (Oe + ye / X.locationSize * pe) * Ce, me);
            } else {
              if (se.isInstancedBufferAttribute) {
                for (let Ae = 0; Ae < X.locationSize; Ae++) x(X.location + Ae, se.meshPerAttribute);
                k.isInstancedMesh !== true && D._maxInstanceCount === void 0 && (D._maxInstanceCount = se.meshPerAttribute * se.count);
              } else for (let Ae = 0; Ae < X.locationSize; Ae++) m(X.location + Ae);
              i.bindBuffer(i.ARRAY_BUFFER, _);
              for (let Ae = 0; Ae < X.locationSize; Ae++) w(X.location + Ae, ye / X.locationSize, re, le, ye * Ce, ye / X.locationSize * Ae * Ce, me);
            }
          } else if (q !== void 0) {
            let le = q[Y];
            if (le !== void 0) switch (le.length) {
              case 2:
                i.vertexAttrib2fv(X.location, le);
                break;
              case 3:
                i.vertexAttrib3fv(X.location, le);
                break;
              case 4:
                i.vertexAttrib4fv(X.location, le);
                break;
              default:
                i.vertexAttrib1fv(X.location, le);
            }
          }
        }
      }
      b();
    }
    function g() {
      I();
      for (let k in n) {
        let L = n[k];
        for (let F in L) {
          let D = L[F];
          for (let U in D) {
            let H = D[U];
            for (let q in H) d(H[q].object), delete H[q];
            delete D[U];
          }
        }
        delete n[k];
      }
    }
    function T(k) {
      if (n[k.id] === void 0) return;
      let L = n[k.id];
      for (let F in L) {
        let D = L[F];
        for (let U in D) {
          let H = D[U];
          for (let q in H) d(H[q].object), delete H[q];
          delete D[U];
        }
      }
      delete n[k.id];
    }
    function v(k) {
      for (let L in n) {
        let F = n[L];
        for (let D in F) {
          let U = F[D];
          if (U[k.id] === void 0) continue;
          let H = U[k.id];
          for (let q in H) d(H[q].object), delete H[q];
          delete U[k.id];
        }
      }
    }
    function S(k) {
      for (let L in n) {
        let F = n[L], D = k.isInstancedMesh === true ? k.id : 0, U = F[D];
        if (U !== void 0) {
          for (let H in U) {
            let q = U[H];
            for (let Y in q) d(q[Y].object), delete q[Y];
            delete U[H];
          }
          delete F[D], Object.keys(F).length === 0 && delete n[L];
        }
      }
    }
    function I() {
      P(), o = true, r !== s && (r = s, c(r.object));
    }
    function P() {
      s.geometry = null, s.program = null, s.wireframe = false;
    }
    return { setup: a, reset: I, resetDefaultState: P, dispose: g, releaseStatesOfGeometry: T, releaseStatesOfObject: S, releaseStatesOfProgram: v, initAttributes: A, enableAttribute: m, disableUnusedAttributes: b };
  }
  function q5(i, e, t) {
    let n;
    function s(f) {
      n = f;
    }
    function r(f, c) {
      i.drawArrays(n, f, c), t.update(c, n, 1);
    }
    function o(f, c, d) {
      d !== 0 && (i.drawArraysInstanced(n, f, c, d), t.update(c, n, d));
    }
    function a(f, c, d) {
      if (d === 0) return;
      e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, f, 0, c, 0, d);
      let l = 0;
      for (let h = 0; h < d; h++) l += c[h];
      t.update(l, n, 1);
    }
    this.setMode = s, this.render = r, this.renderInstances = o, this.renderMultiDraw = a;
  }
  function Z5(i, e, t, n) {
    let s;
    function r() {
      if (s !== void 0) return s;
      if (e.has("EXT_texture_filter_anisotropic") === true) {
        let v = e.get("EXT_texture_filter_anisotropic");
        s = i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else s = 0;
      return s;
    }
    function o(v) {
      return !(v !== vs && n.convert(v) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
    }
    function a(v) {
      let S = v === Ts && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
      return !(v !== On && v !== ss && !S && n.convert(v) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE));
    }
    function f(v) {
      if (v === "highp") {
        if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0) return "highp";
        v = "mediump";
      }
      return v === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
    }
    let c = t.precision !== void 0 ? t.precision : "highp", d = f(c);
    d !== c && (vt("WebGLRenderer:", c, "not supported, using", d, "instead."), c = d);
    let u = t.reversedDepthBuffer === true && e.has("EXT_clip_control"), l = t.logarithmicDepthBuffer === true && u === false;
    t.reversedDepthBuffer === true && u === false && vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), t.logarithmicDepthBuffer === true && u === true && vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
    let h = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), p = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), A = i.getParameter(i.MAX_TEXTURE_SIZE), m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), x = i.getParameter(i.MAX_VERTEX_ATTRIBS), b = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), w = i.getParameter(i.MAX_VARYING_VECTORS), y = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), g = i.getParameter(i.MAX_SAMPLES), T = i.getParameter(i.SAMPLES);
    return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: f, textureFormatReadable: o, textureTypeReadable: a, precision: c, logarithmicDepthBuffer: l, reversedDepthBuffer: u, maxTextures: h, maxVertexTextures: p, maxTextureSize: A, maxCubemapSize: m, maxAttributes: x, maxVertexUniforms: b, maxVaryings: w, maxFragmentUniforms: y, maxSamples: g, samples: T };
  }
  function Y5(i) {
    let e = this, t = null, n = 0, s = false, r = false, o = new Xs(), a = new Rt(), f = { value: null, needsUpdate: false };
    this.uniform = f, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, l) {
      let h = u.length !== 0 || l || n !== 0 || s;
      return s = l, n = u.length, h;
    }, this.beginShadows = function() {
      r = true, d(null);
    }, this.endShadows = function() {
      r = false;
    }, this.setGlobalState = function(u, l) {
      t = d(u, l, 0);
    }, this.setState = function(u, l, h) {
      let p = u.clippingPlanes, A = u.clipIntersection, m = u.clipShadows, x = i.get(u);
      if (!s || p === null || p.length === 0 || r && !m) r ? d(null) : c();
      else {
        let b = r ? 0 : n, w = b * 4, y = x.clippingState || null;
        f.value = y, y = d(p, l, w, h);
        for (let g = 0; g !== w; ++g) y[g] = t[g];
        x.clippingState = y, this.numIntersection = A ? this.numPlanes : 0, this.numPlanes += b;
      }
    };
    function c() {
      f.value !== t && (f.value = t, f.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
    }
    function d(u, l, h, p) {
      let A = u !== null ? u.length : 0, m = null;
      if (A !== 0) {
        if (m = f.value, p !== true || m === null) {
          let x = h + A * 4, b = l.matrixWorldInverse;
          a.getNormalMatrix(b), (m === null || m.length < x) && (m = new Float32Array(x));
          for (let w = 0, y = h; w !== A; ++w, y += 4) o.copy(u[w]).applyMatrix4(b, a), o.normal.toArray(m, y), m[y + 3] = o.constant;
        }
        f.value = m, f.needsUpdate = true;
      }
      return e.numPlanes = A, e.numIntersection = 0, m;
    }
  }
  var ff = class extends Rn {
    constructor(e = 1, t = {}) {
      super(e, e, t), this.isWebGLCubeRenderTarget = true;
      let n = { width: e, height: e, depth: 1 }, s = [n, n, n, n, n, n];
      this.texture = new Gc(s), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
    }
    fromEquirectangularTexture(e, t) {
      this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
      let n = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, s = new Js(5, 5, 5), r = new Qn({ name: "CubemapFromEquirect", uniforms: xa(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader, side: Jn, blending: pa });
      r.uniforms.tEquirect.value = t;
      let o = new ci(s, r), a = t.minFilter;
      return t.minFilter === Ss && (t.minFilter = Ji), new Il(1, 10, this).update(e, o), t.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
    }
    clear(e, t = true, n = true, s = true) {
      let r = e.getRenderTarget();
      for (let o = 0; o < 6; o++) e.setRenderTarget(this, o), e.clear(t, n, s);
      e.setRenderTarget(r);
    }
  }, Mx = 256, X5 = 3, j5 = 20, Zx = 256, Yx = 16, Q5 = 3, J5 = new ie(), K5 = new et(), e0 = class i {
    constructor(e) {
      this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeCamera = new Il(1, 10, null), this._boxMesh = new ci(new Js(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
    }
    fromScene(e, t = 0, n = 0.1, s = 100, r = {}) {
      let { size: o = 256, position: a = J5 } = r, f = this._renderer;
      this._setSize(o);
      let c = this._allocateTarget(), d = this._getSourceTarget(true);
      t > 0 && (d.texture.mipmapsAutoUpdate = false);
      let u = f.autoClear, l = f.autoClearColor, h = f.autoClearDepth, p = f.autoClearStencil, A = e.background;
      f.autoClear = true, f.autoClearColor = true, f.autoClearDepth = true, f.autoClearStencil = true, A === null && (e.background = f.getClearColor(K5));
      let m = new Il(n, s, d);
      return m.position.copy(a), m.update(f, e), f.autoClear = u, f.autoClearColor = l, f.autoClearDepth = h, f.autoClearStencil = p, e.background = A, t > 0 && (d.texture.mipmapsAutoUpdate = true, this._blur(c, t)), this._applyPMREM(c), c;
    }
    fromEquirectangular(e, t = null) {
      return this._fromTexture(e, t);
    }
    fromCubemap(e, t = null) {
      return this._fromTexture(e, t);
    }
    compileCubemapShader() {
      this._cubemapMaterial === null && (this._cubemapMaterial = Tx(), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      this._equirectMaterial === null && (this._equirectMaterial = Sx(), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      this._sourceTarget !== null && this._sourceTarget.dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._boxMesh.geometry.dispose();
    }
    static lodToRoughness(e, t) {
      return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
    }
    _setSize(e) {
      this._cubeSize = Math.max(Mx, im(e));
    }
    _fromTexture(e, t) {
      e.mapping === Aa || e.mapping === Dl ? this._setSize(e.image.length === 0 ? Mx : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
      let n = t || this._allocateTarget();
      return this._textureToCubemap(e), this._applyPMREM(n), n;
    }
    _allocateTarget() {
      let e = this._cubeSize, t = wx(e, false, false), n = Math.log2(e) - X5;
      for (let s = 0; s <= n; s++) t.texture.mipmaps.push({ width: e >> s, height: e >> s });
      return t.texture.name = "PMREM", t.texture.isPMREMTexture = true, t;
    }
    _getSourceTarget(e = false) {
      let t = this._cubeSize, n = this._sourceTarget;
      return (n === null || n.width !== t || e && n.depthBuffer === false) && (n !== null && n.dispose(), this._sourceTarget = wx(t, true, e)), this._sourceTarget;
    }
    _compileMaterial(e) {
      this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
    }
    _renderCube(e, t, n) {
      let s = this._boxMesh, r = this._cubeCamera;
      s.material = n, r.renderTarget = e, r.activeMipmapLevel = t;
      let o = e.width >> t;
      e.viewport.set(0, 0, o, o), r.update(this._renderer, s), e.viewport.set(0, 0, e.width, e.height);
    }
    _textureToCubemap(e) {
      let t;
      e.mapping === Aa || e.mapping === Dl ? (this._cubemapMaterial === null && (this._cubemapMaterial = Tx()), t = this._cubemapMaterial, t.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = Sx()), t = this._equirectMaterial), t.uniforms.envMap.value = e, this._renderCube(this._getSourceTarget(), 0, t);
    }
    _applyPMREM(e) {
      this._ggxMaterial === null && (this._ggxMaterial = _5(), this._integrationMaterial = $5());
      let t = this._cubeSize, n = e.texture.mipmaps.length - 1, s = this._ggxMaterial.uniforms;
      s.envMap.value = this._sourceTarget.texture;
      let r = this._integrationMaterial.uniforms;
      r.envMap.value = this._sourceTarget.texture, r.sourceLod.value = Math.log2(t / Yx);
      for (let o = 0; o <= n; o++) {
        let a = i.lodToRoughness(o, n);
        if (o > n - Q5) r.roughness.value = a, this._renderCube(e, o, this._integrationMaterial);
        else {
          let f = a > 0 ? Math.log2(t) + 0.5 * Math.log2(6 / (Zx * Math.pow(a, 4))) + 0.5 : 0;
          s.roughness.value = a, s.lodBias.value = f, this._renderCube(e, o, this._ggxMaterial);
        }
      }
    }
    _blur(e, t) {
      this._blurMaterial === null && (this._blurMaterial = eS());
      let n = this._blurMaterial, s = n.uniforms, r = this._sourceTarget;
      s.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, s.envMap.value = r.texture, this._renderCube(e, 0, n), s.envMap.value = e.texture, this._renderCube(r, 0, n);
    }
  };
  function wx(i, e, t) {
    return new ff(i, { minFilter: Ss, generateMipmaps: e, type: Ts, colorSpace: Pc, depthBuffer: t });
  }
  function df(i, e, t) {
    return new Qn({ name: i, uniforms: e, vertexShader: Zt.cube_vert, fragmentShader: t, side: Jn, blending: pa, depthTest: false, depthWrite: false });
  }
  function _5() {
    return df("PMREMGGXConvolution", { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } }, `

		#define GGX_SAMPLES ${Zx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
  }
  function $5() {
    return df("PMREMGGXIntegration", { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: Yx } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
  }
  function eS() {
    return df("PMREMSphericalGaussianBlur", { envMap: { value: null }, sigma: { value: 0 } }, `

		#define SAMPLES ${j5}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`);
  }
  function Sx() {
    return df("PMREMEquirectangularToCubemap", { envMap: { value: null } }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`);
  }
  function Tx() {
    return df("PMREMCubemapToCubemap", { envMap: { value: null }, flipEnvMap: { value: -1 } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`);
  }
  function tS(i) {
    let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n = null;
    function s(l, h = false) {
      return l == null ? null : h ? o(l) : r(l);
    }
    function r(l) {
      if (l && l.isTexture) {
        let h = l.mapping;
        if (h === uh || h === ph) if (e.has(l)) {
          let p = e.get(l).texture;
          return a(p, l.mapping);
        } else {
          let p = l.image;
          if (p && p.height > 0) {
            let A = new ff(p.height);
            return A.fromEquirectangularTexture(i, l), e.set(l, A), l.addEventListener("dispose", c), a(A.texture, l.mapping);
          } else return null;
        }
      }
      return l;
    }
    function o(l) {
      if (l && l.isTexture && l.isPMREMTexture !== true) {
        let h = l.mapping, p = h === uh || h === ph, A = h === Aa || h === Dl;
        if (p || A) {
          let m = t.get(l), x = m !== void 0 ? m.texture.pmremVersion : 0;
          if (l.isRenderTargetTexture && l.pmremVersion !== x) return n === null && (n = new e0(i)), m = p ? n.fromEquirectangular(l, m) : n.fromCubemap(l, m), m.texture.pmremVersion = l.pmremVersion, t.set(l, m), m.texture;
          if (m !== void 0) return m.texture;
          {
            let b = l.image;
            return p && b && b.height > 0 || A && b && f(b) ? (n === null && (n = new e0(i)), m = p ? n.fromEquirectangular(l) : n.fromCubemap(l), m.texture.pmremVersion = l.pmremVersion, t.set(l, m), l.addEventListener("dispose", d), m.texture) : null;
          }
        }
      }
      return l;
    }
    function a(l, h) {
      return h === uh ? l.mapping = Aa : h === ph && (l.mapping = Dl), l;
    }
    function f(l) {
      let h = 0, p = 6;
      for (let A = 0; A < p; A++) l[A] !== void 0 && h++;
      return h === p;
    }
    function c(l) {
      let h = l.target;
      h.removeEventListener("dispose", c);
      let p = e.get(h);
      p !== void 0 && (e.delete(h), p.dispose());
    }
    function d(l) {
      let h = l.target;
      h.removeEventListener("dispose", d);
      let p = t.get(h);
      p !== void 0 && (t.delete(h), p.dispose());
    }
    function u() {
      e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n !== null && (n.dispose(), n = null);
    }
    return { get: s, dispose: u };
  }
  function iS(i) {
    let e = {};
    function t(n) {
      if (e[n] !== void 0) return e[n];
      let s = i.getExtension(n);
      return e[n] = s, s;
    }
    return { has: function(n) {
      return t(n) !== null;
    }, init: function() {
      t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
    }, get: function(n) {
      let s = t(n);
      return s === null && Ec("WebGLRenderer: " + n + " extension not supported."), s;
    } };
  }
  function nS(i, e, t, n) {
    let s = {}, r = /* @__PURE__ */ new WeakMap(), o = new FinalizationRegistry((p) => delete s[p]);
    function a(p) {
      f(p.target);
    }
    function f(p) {
      p.index !== null && e.remove(p.index);
      for (let m in p.attributes) e.remove(p.attributes[m]);
      p.removeEventListener("dispose", a), delete s[p.id], o.unregister(p);
      let A = r.get(p);
      A && (e.remove(A), r.delete(p)), n.releaseStatesOfGeometry(p), p.isInstancedBufferGeometry === true && delete p._maxInstanceCount, t.memory.geometries--;
    }
    function c(p, A) {
      return s[A.id] !== void 0 || (A.addEventListener("dispose", a), s[A.id] = new WeakRef(A), o.register(A, A.id, A), t.memory.geometries++), A;
    }
    function d(p) {
      let A = p.attributes;
      for (let m in A) e.update(A[m], i.ARRAY_BUFFER);
    }
    function u(p) {
      let A = p.index, m = p.attributes.position, x = 0;
      if (m === void 0) return;
      let b = A !== null ? A.array.length : m.array.length / 3 - 1, w = m.count >= 65535 ? Nc : Fc, y = new w(Math.ceil(b / 3) * 6, 1), g = y.array;
      if (A !== null) {
        let v = A.array;
        x = A.version;
        for (let S = 0, I = 0; S < b; S += 3) {
          let P = v[S + 0], k = v[S + 1], L = v[S + 2];
          g[I++] = P, g[I++] = k, g[I++] = k, g[I++] = L, g[I++] = L, g[I++] = P;
        }
      } else {
        x = m.version;
        for (let v = 0, S = 0; v < b; v += 3) {
          let I = v + 0, P = v + 1, k = v + 2;
          g[S++] = I, g[S++] = P, g[S++] = P, g[S++] = k, g[S++] = k, g[S++] = I;
        }
      }
      y.version = x;
      let T = r.get(p);
      T && e.remove(T), r.set(p, y);
    }
    function l(p) {
      let A = r.get(p);
      if (A) {
        let m = p.index;
        m !== null && A.version < m.version && u(p);
      } else u(p);
      return r.get(p);
    }
    function h() {
      for (let p in s) {
        let A = s[p].deref();
        A !== void 0 && f(A);
      }
    }
    return { get: c, update: d, getWireframeAttribute: l, dispose: h };
  }
  function sS(i, e, t) {
    let n;
    function s(u) {
      n = u;
    }
    let r, o;
    function a(u) {
      r = u.type, o = u.bytesPerElement;
    }
    function f(u, l) {
      i.drawElements(n, l, r, u * o), t.update(l, n, 1);
    }
    function c(u, l, h) {
      h !== 0 && (i.drawElementsInstanced(n, l, r, u * o, h), t.update(l, n, h));
    }
    function d(u, l, h) {
      if (h === 0) return;
      e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, l, 0, r, u, 0, h);
      let A = 0;
      for (let m = 0; m < h; m++) A += l[m];
      t.update(A, n, 1);
    }
    this.setMode = s, this.setIndex = a, this.render = f, this.renderInstances = c, this.renderMultiDraw = d;
  }
  function rS(i) {
    let e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    function n(r, o, a) {
      switch (t.calls++, o) {
        case i.TRIANGLES:
          t.triangles += a * (r / 3);
          break;
        case i.LINES:
          t.lines += a * (r / 2);
          break;
        case i.LINE_STRIP:
          t.lines += a * (r - 1);
          break;
        case i.LINE_LOOP:
          t.lines += a * r;
          break;
        case i.POINTS:
          t.points += a * r;
          break;
        default:
          wt("WebGLInfo: Unknown draw mode:", o);
          break;
      }
    }
    function s() {
      t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
    }
    return { memory: e, render: t, programs: null, autoReset: true, reset: s, update: n };
  }
  function oS(i, e, t) {
    let n = /* @__PURE__ */ new WeakMap(), s = new Oi();
    function r(o, a, f) {
      let c = o.morphTargetInfluences, d = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, u = d !== void 0 ? d.length : 0, l = n.get(a);
      if (l === void 0 || l.count !== u) {
        let I = function() {
          v.dispose(), n.delete(a), a.removeEventListener("dispose", I);
        };
        l !== void 0 && l.texture.dispose();
        let h = a.morphAttributes.position !== void 0, p = a.morphAttributes.normal !== void 0, A = a.morphAttributes.color !== void 0, m = a.morphAttributes.position || [], x = a.morphAttributes.normal || [], b = a.morphAttributes.color || [], w = 0;
        h === true && (w = 1), p === true && (w = 2), A === true && (w = 3);
        let y = a.attributes.position.count * w, g = 1;
        y > e.maxTextureSize && (g = Math.ceil(y / e.maxTextureSize), y = e.maxTextureSize);
        let T = new Float32Array(y * g * 4 * u), v = new Dc(T, y, g, u);
        v.type = ss, v.needsUpdate = true;
        let S = w * 4;
        for (let P = 0; P < u; P++) {
          let k = m[P], L = x[P], F = b[P], D = y * g * 4 * P;
          for (let U = 0; U < k.count; U++) {
            let H = U * S;
            h === true && (s.fromBufferAttribute(k, U), T[D + H + 0] = s.x, T[D + H + 1] = s.y, T[D + H + 2] = s.z, T[D + H + 3] = 0), p === true && (s.fromBufferAttribute(L, U), T[D + H + 4] = s.x, T[D + H + 5] = s.y, T[D + H + 6] = s.z, T[D + H + 7] = 0), A === true && (s.fromBufferAttribute(F, U), T[D + H + 8] = s.x, T[D + H + 9] = s.y, T[D + H + 10] = s.z, T[D + H + 11] = F.itemSize === 4 ? s.w : 1);
          }
        }
        l = { count: u, texture: v, size: new Pt(y, g) }, n.set(a, l), a.addEventListener("dispose", I);
      }
      if (o.isInstancedMesh === true && o.morphTexture !== null) f.getUniforms().setValue(i, "morphTexture", o.morphTexture, t);
      else {
        let h = 0;
        for (let A = 0; A < c.length; A++) h += c[A];
        let p = a.morphTargetsRelative ? 1 : 1 - h;
        f.getUniforms().setValue(i, "morphTargetBaseInfluence", p), f.getUniforms().setValue(i, "morphTargetInfluences", c);
      }
      f.getUniforms().setValue(i, "morphTargetsTexture", l.texture, t), f.getUniforms().setValue(i, "morphTargetsTextureSize", l.size);
    }
    return { update: r };
  }
  function aS(i, e, t, n, s) {
    let r = /* @__PURE__ */ new WeakMap();
    function o(c) {
      let d = s.render.frame, u = c.geometry, l = e.get(c, u);
      if (r.get(l) !== d && (e.update(l), r.set(l, d)), c.isInstancedMesh && (c.hasEventListener("dispose", f) === false && c.addEventListener("dispose", f), r.get(c) !== d && (t.update(c.instanceMatrix, i.ARRAY_BUFFER), c.instanceColor !== null && t.update(c.instanceColor, i.ARRAY_BUFFER), r.set(c, d))), c.isSkinnedMesh) {
        let h = c.skeleton;
        r.get(h) !== d && (h.update(), r.set(h, d));
      }
      return l;
    }
    function a() {
      r = /* @__PURE__ */ new WeakMap();
    }
    function f(c) {
      let d = c.target;
      d.removeEventListener("dispose", f), n.releaseStatesOfObject(d), t.remove(d.instanceMatrix), d.instanceColor !== null && t.remove(d.instanceColor);
    }
    return { update: o, dispose: a };
  }
  var lS = { [Np]: "LINEAR_TONE_MAPPING", [Up]: "REINHARD_TONE_MAPPING", [zp]: "CINEON_TONE_MAPPING", [Op]: "ACES_FILMIC_TONE_MAPPING", [Vp]: "AGX_TONE_MAPPING", [Hp]: "NEUTRAL_TONE_MAPPING", [Gp]: "CUSTOM_TONE_MAPPING" };
  function cS(i, e, t, n, s, r) {
    let o = new Rn(e, t, { type: i, depthBuffer: s, stencilBuffer: r, samples: n ? 4 : 0, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, resolveDepthBuffer: false, resolveStencilBuffer: false }), a = null, f = null, c = null, d = new li();
    d.setAttribute("position", new qt([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), d.setAttribute("uv", new qt([0, 2, 0, 0, 2, 0], 2));
    let u = new _d({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`, fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`, depthTest: false, depthWrite: false }), l = new ci(d, u), h = new gr(-1, 1, 1, -1, 0, 1), p = null, A = null, m = false, x, b = null, w = [], y = false;
    this.setSize = function(g, T) {
      o.setSize(g, T), a !== null && a.setSize(g, T), f !== null && f.setSize(g, T);
      for (let v = 0; v < w.length; v++) {
        let S = w[v];
        S.setSize && S.setSize(g, T);
      }
    }, this.setEffects = function(g) {
      w = g, y = w.length > 0 && w[0].isRenderPass === true;
      let T = o.width, v = o.height;
      w.length > 0 && a === null && (a = new Rn(T, v, { type: Ts, depthBuffer: false, stencilBuffer: false }), f = new Rn(T, v, { type: Ts, depthBuffer: false, stencilBuffer: false }));
      let S = s === true && w.some((I) => I.needsDepthTexture === true);
      S !== (o.depthTexture !== null) && (S === true && c === null && (c = new Qs(T, v), r === true && (c.format = Kr, c.type = ga)), o.dispose(), o.depthTexture = S ? c : null, o.resolveDepthBuffer = S, o.storeMultisampledDepthBuffer = S);
      for (let I = 0; I < w.length; I++) {
        let P = w[I];
        P.setSize && P.setSize(T, v), S && P.needsDepthTexture === true && P.setDepthTexture && P.setDepthTexture(c);
      }
    }, this.begin = function(g, T) {
      if (m || g.toneMapping === xr && w.length === 0) return false;
      if (b = T, T !== null) {
        let v = T.width, S = T.height;
        (o.width !== v || o.height !== S) && this.setSize(v, S);
      }
      return y === false && g.setRenderTarget(o), x = g.toneMapping, g.toneMapping = xr, true;
    }, this.hasRenderPass = function() {
      return y;
    }, this.end = function(g, T) {
      g.toneMapping = x, m = true;
      let v = o, S = a;
      for (let I = 0; I < w.length; I++) {
        let P = w[I];
        P.enabled !== false && (P.render(g, S, v, T), P.needsSwap !== false && (v = S, S = S === a ? f : a));
      }
      if (p !== g.outputColorSpace || A !== g.toneMapping) {
        p = g.outputColorSpace, A = g.toneMapping, u.defines = {}, Kt.getTransfer(p) === mi && (u.defines.SRGB_TRANSFER = "");
        let I = lS[A];
        I && (u.defines[I] = ""), u.needsUpdate = true;
      }
      u.uniforms.tDiffuse.value = v.texture, g.setRenderTarget(b), g.render(l, h), b = null, m = false;
    }, this.isCompositing = function() {
      return m;
    }, this.dispose = function() {
      o.dispose(), a !== null && a.dispose(), f !== null && f.dispose(), d.dispose(), u.dispose();
    };
  }
  var Xx = new Xn(), jx = new Qs(1, 1), Qx = new Vc(1), Jx = new Dc(), Kx = new Jd(), _x = new Gc(), Cx = [], Ex = [], kx = new Float32Array(16), Rx = new Float32Array(9), Ix = new Float32Array(4);
  function Gl(i, e, t) {
    let n = i[0];
    if (n <= 0 || n > 0) return i;
    let s = e * t, r = Cx[s];
    if (r === void 0 && (r = new Float32Array(s), Cx[s] = r), e !== 0) {
      n.toArray(r, 0);
      for (let o = 1, a = 0; o !== e; ++o) a += t, i[o].toArray(r, a);
    }
    return r;
  }
  function mn(i, e) {
    if (i.length !== e.length) return false;
    for (let t = 0, n = i.length; t < n; t++) if (i[t] !== e[t]) return false;
    return true;
  }
  function An(i, e) {
    for (let t = 0, n = e.length; t < n; t++) i[t] = e[t];
  }
  function i0(i, e) {
    let t = Ex[e];
    t === void 0 && (t = new Int32Array(e), Ex[e] = t);
    for (let n = 0; n !== e; ++n) t[n] = i.allocateTextureUnit();
    return t;
  }
  function fS(i, e) {
    let t = this.cache;
    t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
  }
  function dS(i, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
    else {
      if (mn(t, e)) return;
      i.uniform2fv(this.addr, e), An(t, e);
    }
  }
  function hS(i, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
    else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
    else {
      if (mn(t, e)) return;
      i.uniform3fv(this.addr, e), An(t, e);
    }
  }
  function uS(i, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
    else {
      if (mn(t, e)) return;
      i.uniform4fv(this.addr, e), An(t, e);
    }
  }
  function pS(i, e) {
    let t = this.cache, n = e.elements;
    if (n === void 0) {
      if (mn(t, e)) return;
      i.uniformMatrix2fv(this.addr, false, e), An(t, e);
    } else {
      if (mn(t, n)) return;
      Ix.set(n), i.uniformMatrix2fv(this.addr, false, Ix), An(t, n);
    }
  }
  function mS(i, e) {
    let t = this.cache, n = e.elements;
    if (n === void 0) {
      if (mn(t, e)) return;
      i.uniformMatrix3fv(this.addr, false, e), An(t, e);
    } else {
      if (mn(t, n)) return;
      Rx.set(n), i.uniformMatrix3fv(this.addr, false, Rx), An(t, n);
    }
  }
  function AS(i, e) {
    let t = this.cache, n = e.elements;
    if (n === void 0) {
      if (mn(t, e)) return;
      i.uniformMatrix4fv(this.addr, false, e), An(t, e);
    } else {
      if (mn(t, n)) return;
      kx.set(n), i.uniformMatrix4fv(this.addr, false, kx), An(t, n);
    }
  }
  function gS(i, e) {
    let t = this.cache;
    t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
  }
  function xS(i, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
    else {
      if (mn(t, e)) return;
      i.uniform2iv(this.addr, e), An(t, e);
    }
  }
  function bS(i, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
    else {
      if (mn(t, e)) return;
      i.uniform3iv(this.addr, e), An(t, e);
    }
  }
  function yS(i, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
    else {
      if (mn(t, e)) return;
      i.uniform4iv(this.addr, e), An(t, e);
    }
  }
  function vS(i, e) {
    let t = this.cache;
    t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
  }
  function MS(i, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
    else {
      if (mn(t, e)) return;
      i.uniform2uiv(this.addr, e), An(t, e);
    }
  }
  function wS(i, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
    else {
      if (mn(t, e)) return;
      i.uniform3uiv(this.addr, e), An(t, e);
    }
  }
  function SS(i, e) {
    let t = this.cache;
    if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
    else {
      if (mn(t, e)) return;
      i.uniform4uiv(this.addr, e), An(t, e);
    }
  }
  function n0(i) {
    return i.version === 0 && (i.compareFunction = _p, i.needsUpdate = true), i;
  }
  function TS(i, e, t) {
    let n = this.cache, s = t.allocateTextureUnit();
    n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
    let r;
    this.type === i.SAMPLER_2D_SHADOW ? r = n0(jx) : r = Xx, t.setTexture2D(e || r, s);
  }
  function CS(i, e, t) {
    let n = this.cache, s = t.allocateTextureUnit();
    n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), t.setTexture3D(e || Kx, s);
  }
  function ES(i, e, t) {
    let n = this.cache, s = t.allocateTextureUnit();
    n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
    let r;
    this.type === i.SAMPLER_CUBE_SHADOW ? r = n0(Qx) : r = _x, t.setTextureCube(e || r, s);
  }
  function kS(i, e, t) {
    let n = this.cache, s = t.allocateTextureUnit();
    n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), t.setTexture2DArray(e || Jx, s);
  }
  function RS(i) {
    switch (i) {
      case 5126:
        return fS;
      case 35664:
        return dS;
      case 35665:
        return hS;
      case 35666:
        return uS;
      case 35674:
        return pS;
      case 35675:
        return mS;
      case 35676:
        return AS;
      case 5124:
      case 35670:
        return gS;
      case 35667:
      case 35671:
        return xS;
      case 35668:
      case 35672:
        return bS;
      case 35669:
      case 35673:
        return yS;
      case 5125:
        return vS;
      case 36294:
        return MS;
      case 36295:
        return wS;
      case 36296:
        return SS;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return TS;
      case 35679:
      case 36299:
      case 36307:
        return CS;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return ES;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return kS;
    }
  }
  function IS(i, e) {
    i.uniform1fv(this.addr, e);
  }
  function PS(i, e) {
    let t = Gl(e, this.size, 2);
    i.uniform2fv(this.addr, t);
  }
  function BS(i, e) {
    let t = Gl(e, this.size, 3);
    i.uniform3fv(this.addr, t);
  }
  function LS(i, e) {
    let t = Gl(e, this.size, 4);
    i.uniform4fv(this.addr, t);
  }
  function DS(i, e) {
    let t = Gl(e, this.size, 4);
    i.uniformMatrix2fv(this.addr, false, t);
  }
  function FS(i, e) {
    let t = Gl(e, this.size, 9);
    i.uniformMatrix3fv(this.addr, false, t);
  }
  function NS(i, e) {
    let t = Gl(e, this.size, 16);
    i.uniformMatrix4fv(this.addr, false, t);
  }
  function US(i, e) {
    i.uniform1iv(this.addr, e);
  }
  function zS(i, e) {
    i.uniform2iv(this.addr, e);
  }
  function OS(i, e) {
    i.uniform3iv(this.addr, e);
  }
  function GS(i, e) {
    i.uniform4iv(this.addr, e);
  }
  function VS(i, e) {
    i.uniform1uiv(this.addr, e);
  }
  function HS(i, e) {
    i.uniform2uiv(this.addr, e);
  }
  function WS(i, e) {
    i.uniform3uiv(this.addr, e);
  }
  function qS(i, e) {
    i.uniform4uiv(this.addr, e);
  }
  function ZS(i, e, t) {
    let n = this.cache, s = e.length, r = i0(t, s);
    mn(n, r) || (i.uniform1iv(this.addr, r), An(n, r));
    let o;
    this.type === i.SAMPLER_2D_SHADOW ? o = n0(jx) : o = Xx;
    for (let a = 0; a !== s; ++a) t.setTexture2D(e[a] || o, r[a]);
  }
  function YS(i, e, t) {
    let n = this.cache, s = e.length, r = i0(t, s);
    mn(n, r) || (i.uniform1iv(this.addr, r), An(n, r));
    for (let o = 0; o !== s; ++o) t.setTexture3D(e[o] || Kx, r[o]);
  }
  function XS(i, e, t) {
    let n = this.cache, s = e.length, r = i0(t, s);
    mn(n, r) || (i.uniform1iv(this.addr, r), An(n, r));
    let o;
    this.type === i.SAMPLER_CUBE_SHADOW ? o = n0(Qx) : o = _x;
    for (let a = 0; a !== s; ++a) t.setTextureCube(e[a] || o, r[a]);
  }
  function jS(i, e, t) {
    let n = this.cache, s = e.length, r = i0(t, s);
    mn(n, r) || (i.uniform1iv(this.addr, r), An(n, r));
    for (let o = 0; o !== s; ++o) t.setTexture2DArray(e[o] || Jx, r[o]);
  }
  function QS(i) {
    switch (i) {
      case 5126:
        return IS;
      case 35664:
        return PS;
      case 35665:
        return BS;
      case 35666:
        return LS;
      case 35674:
        return DS;
      case 35675:
        return FS;
      case 35676:
        return NS;
      case 5124:
      case 35670:
        return US;
      case 35667:
      case 35671:
        return zS;
      case 35668:
      case 35672:
        return OS;
      case 35669:
      case 35673:
        return GS;
      case 5125:
        return VS;
      case 36294:
        return HS;
      case 36295:
        return WS;
      case 36296:
        return qS;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return ZS;
      case 35679:
      case 36299:
      case 36307:
        return YS;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return XS;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return jS;
    }
  }
  var fm = class {
    constructor(e, t, n) {
      this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = RS(t.type);
    }
  }, dm = class {
    constructor(e, t, n) {
      this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = QS(t.type);
    }
  }, hm = class {
    constructor(e) {
      this.id = e, this.seq = [], this.map = {};
    }
    setValue(e, t, n) {
      let s = this.seq;
      for (let r = 0, o = s.length; r !== o; ++r) {
        let a = s[r];
        a.setValue(e, t[a.id], n);
      }
    }
  }, lm = /(\w+)(\])?(\[|\.)?/g;
  function Px(i, e) {
    i.seq.push(e), i.map[e.id] = e;
  }
  function JS(i, e, t) {
    let n = i.name, s = n.length;
    for (lm.lastIndex = 0; ; ) {
      let r = lm.exec(n), o = lm.lastIndex, a = r[1], f = r[2] === "]", c = r[3];
      if (f && (a = a | 0), c === void 0 || c === "[" && o + 2 === s) {
        Px(t, c === void 0 ? new fm(a, i, e) : new dm(a, i, e));
        break;
      } else {
        let u = t.map[a];
        u === void 0 && (u = new hm(a), Px(t, u)), t = u;
      }
    }
  }
  var Ol = class {
    constructor(e, t) {
      this.seq = [], this.map = {};
      let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
      for (let o = 0; o < n; ++o) {
        let a = e.getActiveUniform(t, o), f = e.getUniformLocation(t, a.name);
        JS(a, f, this);
      }
      let s = [], r = [];
      for (let o of this.seq) o.type === e.SAMPLER_2D_SHADOW || o.type === e.SAMPLER_CUBE_SHADOW || o.type === e.SAMPLER_2D_ARRAY_SHADOW ? s.push(o) : r.push(o);
      s.length > 0 && (this.seq = s.concat(r));
    }
    setValue(e, t, n, s) {
      let r = this.map[t];
      r !== void 0 && r.setValue(e, n, s);
    }
    setOptional(e, t, n) {
      let s = t[n];
      s !== void 0 && this.setValue(e, n, s);
    }
    static upload(e, t, n, s) {
      for (let r = 0, o = t.length; r !== o; ++r) {
        let a = t[r], f = n[a.id];
        f.needsUpdate !== false && a.setValue(e, f.value, s);
      }
    }
    static seqWithValue(e, t) {
      let n = [];
      for (let s = 0, r = e.length; s !== r; ++s) {
        let o = e[s];
        o.id in t && n.push(o);
      }
      return n;
    }
  };
  function Bx(i, e, t) {
    let n = i.createShader(e);
    return i.shaderSource(n, t), i.compileShader(n), n;
  }
  var KS = 37297, _S = 0;
  function $S(i, e) {
    let t = i.split(`
`), n = [], s = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
    for (let o = s; o < r; o++) {
      let a = o + 1;
      n.push(`${a === e ? ">" : " "} ${a}: ${t[o]}`);
    }
    return n.join(`
`);
  }
  var Lx = new Rt();
  function e4(i) {
    Kt._getMatrix(Lx, Kt.workingColorSpace, i);
    let e = `mat3( ${Lx.elements.map((t) => t.toFixed(4))} )`;
    switch (Kt.getTransfer(i)) {
      case Bc:
        return [e, "LinearTransferOETF"];
      case mi:
        return [e, "sRGBTransferOETF"];
      default:
        return vt("WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
    }
  }
  function Dx(i, e, t) {
    let n = i.getShaderParameter(e, i.COMPILE_STATUS), r = (i.getShaderInfoLog(e) || "").trim();
    if (n && r === "") return "";
    let o = /ERROR: 0:(\d+)/.exec(r);
    if (o) {
      let a = parseInt(o[1]);
      return t.toUpperCase() + `

` + r + `

` + $S(i.getShaderSource(e), a);
    } else return r;
  }
  function t4(i, e) {
    let t = e4(e);
    return [`vec4 ${i}( vec4 value ) {`, `	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
  }
  var i4 = { [Np]: "Linear", [Up]: "Reinhard", [zp]: "Cineon", [Op]: "ACESFilmic", [Vp]: "AgX", [Hp]: "Neutral", [Gp]: "Custom" };
  function n4(i, e) {
    let t = i4[e];
    return t === void 0 ? (vt("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + i + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
  }
  var $h = new ie();
  function s4() {
    Kt.getLuminanceCoefficients($h);
    let i = $h.x.toFixed(4), e = $h.y.toFixed(4), t = $h.z.toFixed(4);
    return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
  }
  function r4(i) {
    return [i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(cf).join(`
`);
  }
  function o4(i) {
    let e = [];
    for (let t in i) {
      let n = i[t];
      n !== false && e.push("#define " + t + " " + n);
    }
    return e.join(`
`);
  }
  function a4(i, e) {
    let t = {}, n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
    for (let s = 0; s < n; s++) {
      let r = i.getActiveAttrib(e, s), o = r.name, a = 1;
      r.type === i.FLOAT_MAT2 && (a = 2), r.type === i.FLOAT_MAT3 && (a = 3), r.type === i.FLOAT_MAT4 && (a = 4), t[o] = { type: r.type, location: i.getAttribLocation(e, o), locationSize: a };
    }
    return t;
  }
  function cf(i) {
    return i !== "";
  }
  function Fx(i, e) {
    let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
    return i.replace(/NUM_SUN_LIGHTS/g, e.numSunLights).replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, e.numLightProbeGrids);
  }
  function Nx(i, e) {
    return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
  }
  var l4 = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function um(i) {
    return i.replace(l4, c4);
  }
  function c4(i, e) {
    let t = Zt[e];
    if (t === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
    return um(t);
  }
  var f4 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function Ux(i) {
    return i.replace(f4, d4);
  }
  function d4(i, e, t, n) {
    let s = "";
    for (let r = parseInt(e); r < parseInt(t); r++) s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
    return s;
  }
  function zx(i) {
    let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
    return i.precision === "highp" ? e += `
#define HIGH_PRECISION` : i.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
  }
  var h4 = { [ua]: "SHADOWMAP_TYPE_PCF", [Bl]: "SHADOWMAP_TYPE_VSM" };
  function u4(i) {
    return h4[i.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
  }
  var p4 = { [Dl]: "ENVMAP_MODE_REFRACTION" };
  function m4(i) {
    return i.envMap === false ? "ENVMAP_MODE_REFLECTION" : p4[i.envMapMode] || "ENVMAP_MODE_REFLECTION";
  }
  var A4 = { [_c]: "ENVMAP_BLENDING_MULTIPLY", [K2]: "ENVMAP_BLENDING_MIX", [_2]: "ENVMAP_BLENDING_ADD" };
  function g4(i) {
    return i.envMap === false ? "ENVMAP_BLENDING_NONE" : A4[i.combine] || "ENVMAP_BLENDING_NONE";
  }
  function x4(i, e, t, n) {
    let s = i.getContext(), r = t.defines, o = t.vertexShader, a = t.fragmentShader, f = u4(t), c = t.envMapPMREM === true ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", d = m4(t), u = g4(t), l = r4(t), h = o4(r), p = s.createProgram(), A, m, x = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
    t.isRawShaderMaterial ? (A = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, h].filter(cf).join(`
`), A.length > 0 && (A += `
`), m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, h].filter(cf).join(`
`), m.length > 0 && (m += `
`)) : (A = [zx(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, h, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + d : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + t.diffuseRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexNormals ? "#define HAS_NORMAL" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + f : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(cf).join(`
`), m = [zx(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, h, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + c : "", t.envMap ? "#define " + d : "", t.envMap ? "#define " + u : "", t.envMapPMREM ? "#define ENVMAP_MAX_LOD " + t.envMapMaxLod + ".0" : "", t.envMapPMREM ? "#define ENVMAP_SIZE " + t.envMapSize + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.retroreflection ? "#define USE_RETROREFLECTION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "", t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + f : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== xr ? "#define TONE_MAPPING" : "", t.toneMapping !== xr ? Zt.tonemapping_pars_fragment : "", t.toneMapping !== xr ? n4("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", Zt.colorspace_pars_fragment, t4("linearToOutputTexel", t.outputColorSpace), s4(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(cf).join(`
`)), o = um(o), o = Fx(o, t), o = Nx(o, t), a = um(a), a = Fx(a, t), a = Nx(a, t), o = Ux(o), a = Ux(a), t.isRawShaderMaterial !== true && (x = `#version 300 es
`, A = [l, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + A, m = ["#define varying in", t.glslVersion === $p ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === $p ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + m);
    let b = x + A + o, w = x + m + a, y = Bx(s, s.VERTEX_SHADER, b), g = Bx(s, s.FRAGMENT_SHADER, w);
    s.attachShader(p, y), s.attachShader(p, g), t.index0AttributeName !== void 0 ? s.bindAttribLocation(p, 0, t.index0AttributeName) : t.hasPositionAttribute === true && s.bindAttribLocation(p, 0, "position"), s.linkProgram(p);
    function T(P) {
      if (i.debug.checkShaderErrors) {
        let k = s.getProgramInfoLog(p) || "", L = s.getShaderInfoLog(y) || "", F = s.getShaderInfoLog(g) || "", D = k.trim(), U = L.trim(), H = F.trim(), q = true, Y = true;
        if (s.getProgramParameter(p, s.LINK_STATUS) === false) if (q = false, typeof i.debug.onShaderError == "function") i.debug.onShaderError(s, p, y, g);
        else {
          let X = Dx(s, y, "vertex"), se = Dx(s, g, "fragment");
          wt("WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(p, s.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + D + `
` + X + `
` + se);
        }
        else D !== "" ? vt("WebGLProgram: Program Info Log:", D) : (U === "" || H === "") && (Y = false);
        Y && (P.diagnostics = { runnable: q, programLog: D, vertexShader: { log: U, prefix: A }, fragmentShader: { log: H, prefix: m } });
      }
      s.deleteShader(y), s.deleteShader(g), v = new Ol(s, p), S = a4(s, p);
    }
    let v;
    this.getUniforms = function() {
      return v === void 0 && T(this), v;
    };
    let S;
    this.getAttributes = function() {
      return S === void 0 && T(this), S;
    };
    let I = t.rendererExtensionParallelShaderCompile === false;
    return this.isReady = function() {
      return I === false && (I = s.getProgramParameter(p, KS)), I;
    }, this.destroy = function() {
      n.releaseStatesOfProgram(this), s.deleteProgram(p), this.program = void 0;
    }, this.type = t.shaderType, this.name = t.shaderName, this.id = _S++, this.cacheKey = e, this.usedTimes = 1, this.program = p, this.vertexShader = y, this.fragmentShader = g, this;
  }
  var b4 = 0, pm = class {
    constructor() {
      this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
    }
    update(e, t, n) {
      let s = this._getShaderCacheForMaterial(e);
      return s.has(t) === false && (s.add(t), t.usedTimes++), s.has(n) === false && (s.add(n), n.usedTimes++), this;
    }
    remove(e) {
      let t = this.materialCache.get(e);
      for (let n of t) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
      return this.materialCache.delete(e), this;
    }
    getVertexShaderStage(e) {
      return this._getShaderStage(e.vertexShader);
    }
    getFragmentShaderStage(e) {
      return this._getShaderStage(e.fragmentShader);
    }
    dispose() {
      this.shaderCache.clear(), this.materialCache.clear();
    }
    _getShaderCacheForMaterial(e) {
      let t = this.materialCache, n = t.get(e);
      return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
    }
    _getShaderStage(e) {
      let t = this.shaderCache, n = t.get(e);
      return n === void 0 && (n = new mm(e), t.set(e, n)), n;
    }
  }, mm = class {
    constructor(e) {
      this.id = b4++, this.code = e, this.usedTimes = 0;
    }
  };
  function y4(i) {
    return i === Uo || i === of || i === af;
  }
  function v4(i, e, t, n, s, r) {
    let o = new wl(), a = new pm(), f = /* @__PURE__ */ new Set(), c = [], d = /* @__PURE__ */ new Map(), u = n.logarithmicDepthBuffer, l = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
    function h(v) {
      return f.add(v), v === 0 ? "uv" : `uv${v}`;
    }
    function p(v, S, I, P, k, L) {
      let F = P.fog, D = k.geometry, U = v.isMeshStandardMaterial || v.isMeshLambertMaterial || v.isMeshPhongMaterial ? P.environment : null, H = v.isMeshStandardMaterial || v.isMeshLambertMaterial && !v.envMap || v.isMeshPhongMaterial && !v.envMap, q = e.get(v.envMap || U, H), Y = l[v.type], X = n.precision;
      v.precision !== null && (X = n.getMaxPrecision(v.precision), X !== v.precision && vt("WebGLProgram.getParameters:", v.precision, "not supported, using", X, "instead."));
      let se = D.morphAttributes.position || D.morphAttributes.normal || D.morphAttributes.color, le = se !== void 0 ? se.length : 0, ye = 0;
      D.morphAttributes.position !== void 0 && (ye = 1), D.morphAttributes.normal !== void 0 && (ye = 2), D.morphAttributes.color !== void 0 && (ye = 3);
      let Pe, _, re, Ce;
      if (Y) {
        let Ye = yr[Y];
        Pe = Ye.vertexShader, _ = Ye.fragmentShader;
      } else {
        Pe = v.vertexShader, _ = v.fragmentShader;
        let Ye = a.getVertexShaderStage(v), _t = a.getFragmentShaderStage(v);
        a.update(v, Ye, _t), re = Ye.id, Ce = _t.id;
      }
      let me = i.getRenderTarget(), Ae = i.state.buffers.depth.getReversed(), ne = k.isInstancedMesh === true, Oe = k.isBatchedMesh === true, pe = !!v.map, pt = !!v.matcap, nt = !!q, B = nt && q.isPMREMTexture === true, de = !!v.aoMap, oe = !!v.lightMap, st = !!v.bumpMap && v.wireframe === false, gt = !!v.normalMap, Qt = !!v.displacementMap, Ft = !!v.emissiveMap, pi = !!v.metalnessMap, xt = !!v.roughnessMap, si = v.anisotropy > 0, Q = v.clearcoat > 0, zt = v.diffuseRoughness > 0, Ot = v.dispersion > 0, Lt = v.retroreflectivity > 0, Ne = v.iridescence > 0, Gi = v.sheen > 0, Qe = v.transmission > 0, yt = si && !!v.anisotropyMap, Z = Q && !!v.clearcoatMap, z = Q && !!v.clearcoatNormalMap, ce = Q && !!v.clearcoatRoughnessMap, Fe = zt && !!v.diffuseRoughnessMap, ge = Ne && !!v.iridescenceMap, Ge = Ne && !!v.iridescenceThicknessMap, Ve = Gi && !!v.sheenColorMap, Ee = Gi && !!v.sheenRoughnessMap, ke = !!v.specularMap, qe = !!v.specularColorMap, K = !!v.specularIntensityMap, Re = Qe && !!v.transmissionMap, we = Qe && !!v.thicknessMap, Ze = !!v.gradientMap, He = !!v.alphaMap, We = v.alphaTest > 0, mt = !!v.alphaHash, Ct = !!v.extensions, ze = xr;
      v.toneMapped && (me === null || me.isXRRenderTarget === true) && (ze = i.toneMapping);
      let At = B ? q.isCompressedCubeTexture ? q.image[0].mipmaps : q.mipmaps : null, Dt = { shaderID: Y, shaderType: v.type, shaderName: v.name, vertexShader: Pe, fragmentShader: _, defines: v.defines, customVertexShaderID: re, customFragmentShaderID: Ce, isRawShaderMaterial: v.isRawShaderMaterial === true, glslVersion: v.glslVersion, precision: X, batching: Oe, batchingColor: Oe && k._colorsTexture !== null, instancing: ne, instancingColor: ne && k.instanceColor !== null, instancingMorph: ne && k.morphTexture !== null, outputColorSpace: me === null ? i.outputColorSpace : me.isXRRenderTarget === true ? me.texture.colorSpace : Kt.workingColorSpace, alphaToCoverage: !!v.alphaToCoverage, map: pe, matcap: pt, envMap: nt, envMapMode: nt && q.mapping, envMapPMREM: B, envMapMaxLod: B ? At.length - 1 : null, envMapSize: B ? At[0].width : null, aoMap: de, lightMap: oe, bumpMap: st, normalMap: gt, displacementMap: Qt, emissiveMap: Ft, normalMapObjectSpace: gt && v.normalMapType === tx, normalMapTangentSpace: gt && v.normalMapType === Nl, packedNormalMap: gt && v.normalMapType === Nl && y4(v.normalMap.format), metalnessMap: pi, roughnessMap: xt, anisotropy: si, anisotropyMap: yt, clearcoat: Q, clearcoatMap: Z, clearcoatNormalMap: z, clearcoatRoughnessMap: ce, diffuseRoughness: zt, diffuseRoughnessMap: Fe, dispersion: Ot, retroreflection: Lt, iridescence: Ne, iridescenceMap: ge, iridescenceThicknessMap: Ge, sheen: Gi, sheenColorMap: Ve, sheenRoughnessMap: Ee, specularMap: ke, specularColorMap: qe, specularIntensityMap: K, transmission: Qe, transmissionMap: Re, thicknessMap: we, gradientMap: Ze, opaque: v.transparent === false && v.blending === Ll && v.alphaToCoverage === false, alphaMap: He, alphaTest: We, alphaHash: mt, combine: v.combine, mapUv: pe && h(v.map.channel), aoMapUv: de && h(v.aoMap.channel), lightMapUv: oe && h(v.lightMap.channel), bumpMapUv: st && h(v.bumpMap.channel), normalMapUv: gt && h(v.normalMap.channel), displacementMapUv: Qt && h(v.displacementMap.channel), emissiveMapUv: Ft && h(v.emissiveMap.channel), metalnessMapUv: pi && h(v.metalnessMap.channel), roughnessMapUv: xt && h(v.roughnessMap.channel), anisotropyMapUv: yt && h(v.anisotropyMap.channel), clearcoatMapUv: Z && h(v.clearcoatMap.channel), clearcoatNormalMapUv: z && h(v.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: ce && h(v.clearcoatRoughnessMap.channel), diffuseRoughnessMapUv: Fe && h(v.diffuseRoughnessMap.channel), iridescenceMapUv: ge && h(v.iridescenceMap.channel), iridescenceThicknessMapUv: Ge && h(v.iridescenceThicknessMap.channel), sheenColorMapUv: Ve && h(v.sheenColorMap.channel), sheenRoughnessMapUv: Ee && h(v.sheenRoughnessMap.channel), specularMapUv: ke && h(v.specularMap.channel), specularColorMapUv: qe && h(v.specularColorMap.channel), specularIntensityMapUv: K && h(v.specularIntensityMap.channel), transmissionMapUv: Re && h(v.transmissionMap.channel), thicknessMapUv: we && h(v.thicknessMap.channel), alphaMapUv: He && h(v.alphaMap.channel), vertexTangents: !!D.attributes.tangent && (gt || si), vertexNormals: !!D.attributes.normal, vertexColors: v.vertexColors, vertexAlphas: v.vertexColors === true && !!D.attributes.color && D.attributes.color.itemSize === 4, pointsUvs: k.isPoints === true && !!D.attributes.uv && (pe || He), fog: !!F, useFog: v.fog === true, fogExp2: !!F && F.isFogExp2, flatShading: v.wireframe === false && (v.flatShading === true || D.attributes.normal === void 0 && gt === false && (v.isMeshLambertMaterial || v.isMeshPhongMaterial || v.isMeshStandardMaterial || v.isMeshPhysicalMaterial)), sizeAttenuation: v.sizeAttenuation === true, logarithmicDepthBuffer: u, reversedDepthBuffer: Ae, skinning: k.isSkinnedMesh === true, hasPositionAttribute: D.attributes.position !== void 0, morphTargets: D.morphAttributes.position !== void 0, morphNormals: D.morphAttributes.normal !== void 0, morphColors: D.morphAttributes.color !== void 0, morphTargetsCount: le, morphTextureStride: ye, numSunLights: S.sun.length, numDirLights: S.directional.length, numPointLights: S.point.length, numSpotLights: S.spot.length, numSpotLightMaps: S.spotLightMap.length, numRectAreaLights: S.rectArea.length, numHemiLights: S.hemi.length, numSunLightShadows: S.sunShadowMap.length, numDirLightShadows: S.directionalShadowMap.length, numPointLightShadows: S.pointShadowMap.length, numSpotLightShadows: S.spotShadowMap.length, numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps, numLightProbes: S.numLightProbes, numLightProbeGrids: L.filter((Ye) => Ye.texture !== null).length, numClippingPlanes: r.numPlanes, numClipIntersection: r.numIntersection, dithering: v.dithering, shadowMapEnabled: i.shadowMap.enabled && I.length > 0, shadowMapType: i.shadowMap.type, toneMapping: ze, decodeVideoTexture: pe && v.map.isVideoTexture === true && Kt.getTransfer(v.map.colorSpace) === mi, decodeVideoTextureEmissive: Ft && v.emissiveMap.isVideoTexture === true && Kt.getTransfer(v.emissiveMap.colorSpace) === mi, premultipliedAlpha: v.premultipliedAlpha, doubleSided: v.side === pn, flipSided: v.side === Jn, useDepthPacking: v.depthPacking >= 0, depthPacking: v.depthPacking || 0, index0AttributeName: v.index0AttributeName, extensionClipCullDistance: Ct && v.extensions.clipCullDistance === true && t.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Ct && v.extensions.multiDraw === true || Oe) && t.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"), customProgramCacheKey: v.customProgramCacheKey() };
      return Dt.vertexUv1s = f.has(1), Dt.vertexUv2s = f.has(2), Dt.vertexUv3s = f.has(3), f.clear(), Dt;
    }
    function A(v) {
      let S = [];
      if (v.shaderID ? S.push(v.shaderID) : (S.push(v.customVertexShaderID), S.push(v.customFragmentShaderID)), v.defines !== void 0) for (let I in v.defines) S.push(I), S.push(v.defines[I]);
      return v.isRawShaderMaterial === false && (m(S, v), x(S, v), S.push(i.outputColorSpace)), S.push(v.customProgramCacheKey), S.join();
    }
    function m(v, S) {
      v.push(S.precision), v.push(S.outputColorSpace), v.push(S.envMapMode), v.push(S.envMapPMREM), v.push(S.envMapMaxLod), v.push(S.envMapSize), v.push(S.mapUv), v.push(S.alphaMapUv), v.push(S.lightMapUv), v.push(S.aoMapUv), v.push(S.bumpMapUv), v.push(S.normalMapUv), v.push(S.displacementMapUv), v.push(S.emissiveMapUv), v.push(S.metalnessMapUv), v.push(S.roughnessMapUv), v.push(S.anisotropyMapUv), v.push(S.clearcoatMapUv), v.push(S.clearcoatNormalMapUv), v.push(S.clearcoatRoughnessMapUv), v.push(S.diffuseRoughnessMapUv), v.push(S.iridescenceMapUv), v.push(S.iridescenceThicknessMapUv), v.push(S.sheenColorMapUv), v.push(S.sheenRoughnessMapUv), v.push(S.specularMapUv), v.push(S.specularColorMapUv), v.push(S.specularIntensityMapUv), v.push(S.transmissionMapUv), v.push(S.thicknessMapUv), v.push(S.combine), v.push(S.fogExp2), v.push(S.sizeAttenuation), v.push(S.morphTargetsCount), v.push(S.numSunLights), v.push(S.numDirLights), v.push(S.numPointLights), v.push(S.numSpotLights), v.push(S.numSpotLightMaps), v.push(S.numHemiLights), v.push(S.numRectAreaLights), v.push(S.numSunLightShadows), v.push(S.numDirLightShadows), v.push(S.numPointLightShadows), v.push(S.numSpotLightShadows), v.push(S.numSpotLightShadowsWithMaps), v.push(S.numLightProbes), v.push(S.numLightProbeGrids), v.push(S.shadowMapType), v.push(S.toneMapping), v.push(S.numClippingPlanes), v.push(S.numClipIntersection), v.push(S.depthPacking);
    }
    function x(v, S) {
      o.disableAll(), S.instancing && o.enable(0), S.instancingColor && o.enable(1), S.instancingMorph && o.enable(2), S.matcap && o.enable(3), S.envMap && o.enable(4), S.normalMapObjectSpace && o.enable(5), S.normalMapTangentSpace && o.enable(6), S.clearcoat && o.enable(7), S.iridescence && o.enable(8), S.alphaTest && o.enable(9), S.vertexColors && o.enable(10), S.vertexAlphas && o.enable(11), S.vertexUv1s && o.enable(12), S.vertexUv2s && o.enable(13), S.vertexUv3s && o.enable(14), S.vertexTangents && o.enable(15), S.anisotropy && o.enable(16), S.alphaHash && o.enable(17), S.batching && o.enable(18), S.dispersion && o.enable(19), S.retroreflection && o.enable(24), S.diffuseRoughness && o.enable(25), S.batchingColor && o.enable(20), S.gradientMap && o.enable(21), S.packedNormalMap && o.enable(22), S.vertexNormals && o.enable(23), v.push(o.mask), o.disableAll(), S.fog && o.enable(0), S.useFog && o.enable(1), S.flatShading && o.enable(2), S.logarithmicDepthBuffer && o.enable(3), S.reversedDepthBuffer && o.enable(4), S.skinning && o.enable(5), S.morphTargets && o.enable(6), S.morphNormals && o.enable(7), S.morphColors && o.enable(8), S.premultipliedAlpha && o.enable(9), S.shadowMapEnabled && o.enable(10), S.doubleSided && o.enable(11), S.flipSided && o.enable(12), S.useDepthPacking && o.enable(13), S.dithering && o.enable(14), S.transmission && o.enable(15), S.sheen && o.enable(16), S.opaque && o.enable(17), S.pointsUvs && o.enable(18), S.decodeVideoTexture && o.enable(19), S.decodeVideoTextureEmissive && o.enable(20), S.alphaToCoverage && o.enable(21), S.numLightProbeGrids > 0 && o.enable(22), S.hasPositionAttribute && o.enable(23), v.push(o.mask);
    }
    function b(v) {
      let S = l[v.type], I;
      if (S) {
        let P = yr[S];
        I = Kh.clone(P.uniforms);
      } else I = v.uniforms;
      return I;
    }
    function w(v, S) {
      let I = d.get(S);
      return I !== void 0 ? ++I.usedTimes : (I = new x4(i, S, v, s), c.push(I), d.set(S, I)), I;
    }
    function y(v) {
      if (--v.usedTimes === 0) {
        let S = c.indexOf(v);
        c[S] = c[c.length - 1], c.pop(), d.delete(v.cacheKey), v.destroy();
      }
    }
    function g(v) {
      a.remove(v);
    }
    function T() {
      a.dispose();
    }
    return { getParameters: p, getProgramCacheKey: A, getUniforms: b, acquireProgram: w, releaseProgram: y, releaseShaderCache: g, programs: c, dispose: T };
  }
  function M4() {
    let i = /* @__PURE__ */ new WeakMap();
    function e(o) {
      return i.has(o);
    }
    function t(o) {
      let a = i.get(o);
      return a === void 0 && (a = {}, i.set(o, a)), a;
    }
    function n(o) {
      i.delete(o);
    }
    function s(o, a, f) {
      i.get(o)[a] = f;
    }
    function r() {
      i = /* @__PURE__ */ new WeakMap();
    }
    return { has: e, get: t, remove: n, update: s, dispose: r };
  }
  function w4(i, e) {
    return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.materialVariant !== e.materialVariant ? i.materialVariant - e.materialVariant : i.z !== e.z ? i.z - e.z : i.id - e.id;
  }
  function Ox(i, e) {
    return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
  }
  function Gx() {
    let i = [], e = 0, t = [], n = [], s = [];
    function r() {
      e = 0, t.length = 0, n.length = 0, s.length = 0;
    }
    function o(l) {
      let h = 0;
      return l.isInstancedMesh && (h += 2), l.isSkinnedMesh && (h += 1), h;
    }
    function a(l, h, p, A, m, x) {
      let b = i[e];
      return b === void 0 ? (b = { id: l.id, object: l, geometry: h, material: p, materialVariant: o(l), groupOrder: A, renderOrder: l.renderOrder, z: m, group: x }, i[e] = b) : (b.id = l.id, b.object = l, b.geometry = h, b.material = p, b.materialVariant = o(l), b.groupOrder = A, b.renderOrder = l.renderOrder, b.z = m, b.group = x), e++, b;
    }
    function f(l, h, p, A, m, x, b) {
      b.reversedDepth === true && (m = -m);
      let w = a(l, h, p, A, m, x);
      p.transmission > 0 ? n.push(w) : p.transparent === true ? s.push(w) : t.push(w);
    }
    function c(l, h, p, A, m, x) {
      let b = a(l, h, p, A, m, x);
      p.transmission > 0 ? n.unshift(b) : p.transparent === true ? s.unshift(b) : t.unshift(b);
    }
    function d(l, h) {
      t.length > 1 && t.sort(l || w4), n.length > 1 && n.sort(h || Ox), s.length > 1 && s.sort(h || Ox);
    }
    function u() {
      for (let l = e, h = i.length; l < h; l++) {
        let p = i[l];
        if (p.id === null) break;
        p.id = null, p.object = null, p.geometry = null, p.material = null, p.group = null;
      }
    }
    return { opaque: t, transmissive: n, transparent: s, init: r, push: f, unshift: c, finish: u, sort: d };
  }
  function S4() {
    let i = /* @__PURE__ */ new WeakMap();
    function e(n, s) {
      let r = i.get(n), o;
      return r === void 0 ? (o = new Gx(), i.set(n, [o])) : s >= r.length ? (o = new Gx(), r.push(o)) : o = r[s], o;
    }
    function t() {
      i = /* @__PURE__ */ new WeakMap();
    }
    return { get: e, dispose: t };
  }
  function T4() {
    let i = {};
    return { get: function(e) {
      if (i[e.id] !== void 0) return i[e.id];
      let t;
      switch (e.type) {
        case "SunLight":
        case "DirectionalLight":
          t = { direction: new ie(), color: new et() };
          break;
        case "SpotLight":
          t = { position: new ie(), direction: new ie(), color: new et(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
          break;
        case "PointLight":
          t = { position: new ie(), color: new et(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          t = { direction: new ie(), skyColor: new et(), groundColor: new et() };
          break;
        case "RectAreaLight":
          t = { color: new et(), position: new ie(), halfWidth: new ie(), halfHeight: new ie() };
          break;
      }
      return i[e.id] = t, t;
    } };
  }
  function C4() {
    let i = {};
    return { get: function(e) {
      if (i[e.id] !== void 0) return i[e.id];
      let t;
      switch (e.type) {
        case "SunLight":
        case "DirectionalLight":
          t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Pt() };
          break;
        case "SpotLight":
          t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Pt() };
          break;
        case "PointLight":
          t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Pt(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
          break;
      }
      return i[e.id] = t, t;
    } };
  }
  var E4 = 0;
  function k4(i, e) {
    return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
  }
  function R4(i) {
    let e = new T4(), t = C4(), n = { version: 0, hash: { sunLength: -1, directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numSunShadows: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], sun: [], sunShadow: [], sunShadowMap: [], sunShadowMatrix: [], sunShadowCascade: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
    for (let c = 0; c < 9; c++) n.probe.push(new ie());
    let s = new ie(), r = new St(), o = new St();
    function a(c) {
      let d = 0, u = 0, l = 0;
      for (let L = 0; L < 9; L++) n.probe[L].set(0, 0, 0);
      let h = 0, p = 0, A = 0, m = 0, x = 0, b = 0, w = 0, y = 0, g = 0, T = 0, v = 0, S = 0, I = 0, P = 0;
      c.sort(k4);
      for (let L = 0, F = c.length; L < F; L++) {
        let D = c[L], U = D.color, H = D.intensity, q = D.distance, Y = null;
        if (D.shadow && D.shadow.map && (D.shadow.map.texture.format === Uo ? Y = D.shadow.map.texture : Y = D.shadow.map.depthTexture || D.shadow.map.texture), D.isAmbientLight) d += U.r * H, u += U.g * H, l += U.b * H;
        else if (D.isLightProbe) {
          for (let X = 0; X < 9; X++) n.probe[X].addScaledVector(D.sh.coefficients[X], H);
          P++;
        } else if (D.isSunLight) {
          let X = e.get(D);
          if (X.color.copy(D.color).multiplyScalar(D.intensity), D.castShadow) {
            let se = D.shadow, le = t.get(D);
            le.shadowIntensity = se.intensity, le.shadowBias = se.bias, le.shadowNormalBias = se.normalBias, le.shadowRadius = se.radius, le.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()), n.sunShadow[p] = le, n.sunShadowMap[p] = Y;
            let ye = se.getViewportCount();
            for (let Pe = 0; Pe < ye; Pe++) n.sunShadowMatrix[A + Pe] = se.getMatrix(Pe), n.sunShadowCascade[A + Pe] = se._cascadeData[Pe];
            A += ye, p++;
          }
          n.sun[h] = X, h++;
        } else if (D.isDirectionalLight) {
          let X = e.get(D);
          if (X.color.copy(D.color).multiplyScalar(D.intensity), D.castShadow) {
            let se = D.shadow, le = t.get(D);
            le.shadowIntensity = se.intensity, le.shadowBias = se.bias, le.shadowNormalBias = se.normalBias, le.shadowRadius = se.radius, le.shadowMapSize = se.mapSize, n.directionalShadow[m] = le, n.directionalShadowMap[m] = Y, n.directionalShadowMatrix[m] = D.shadow.matrix, g++;
          }
          n.directional[m] = X, m++;
        } else if (D.isSpotLight) {
          let X = e.get(D);
          X.position.setFromMatrixPosition(D.matrixWorld), X.color.copy(U).multiplyScalar(H), X.distance = q, X.coneCos = Math.cos(D.angle), X.penumbraCos = Math.cos(D.angle * (1 - D.penumbra)), X.decay = D.decay, n.spot[b] = X;
          let se = D.shadow;
          if (D.map && (n.spotLightMap[S] = D.map, S++, se.updateMatrices(D), D.castShadow && I++), n.spotLightMatrix[b] = se.matrix, D.castShadow) {
            let le = t.get(D);
            le.shadowIntensity = se.intensity, le.shadowBias = se.bias, le.shadowNormalBias = se.normalBias, le.shadowRadius = se.radius, le.shadowMapSize = se.mapSize, n.spotShadow[b] = le, n.spotShadowMap[b] = Y, v++;
          }
          b++;
        } else if (D.isRectAreaLight) {
          let X = e.get(D);
          X.color.copy(U).multiplyScalar(H), X.halfWidth.set(D.width * 0.5, 0, 0), X.halfHeight.set(0, D.height * 0.5, 0), n.rectArea[w] = X, w++;
        } else if (D.isPointLight) {
          let X = e.get(D);
          if (X.color.copy(D.color).multiplyScalar(D.intensity), X.distance = D.distance, X.decay = D.decay, D.castShadow) {
            let se = D.shadow, le = t.get(D);
            le.shadowIntensity = se.intensity, le.shadowBias = se.bias, le.shadowNormalBias = se.normalBias, le.shadowRadius = se.radius, le.shadowMapSize = se.mapSize, le.shadowCameraNear = se.camera.near, le.shadowCameraFar = se.camera.far, n.pointShadow[x] = le, n.pointShadowMap[x] = Y, n.pointShadowMatrix[x] = D.shadow.matrix, T++;
          }
          n.point[x] = X, x++;
        } else if (D.isHemisphereLight) {
          let X = e.get(D);
          X.skyColor.copy(D.color).multiplyScalar(H), X.groundColor.copy(D.groundColor).multiplyScalar(H), n.hemi[y] = X, y++;
        }
      }
      w > 0 && (i.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = Je.LTC_FLOAT_1, n.rectAreaLTC2 = Je.LTC_FLOAT_2) : (n.rectAreaLTC1 = Je.LTC_HALF_1, n.rectAreaLTC2 = Je.LTC_HALF_2)), n.ambient[0] = d, n.ambient[1] = u, n.ambient[2] = l;
      let k = n.hash;
      (k.sunLength !== h || k.directionalLength !== m || k.pointLength !== x || k.spotLength !== b || k.rectAreaLength !== w || k.hemiLength !== y || k.numSunShadows !== p || k.numDirectionalShadows !== g || k.numPointShadows !== T || k.numSpotShadows !== v || k.numSpotMaps !== S || k.numLightProbes !== P) && (n.sun.length = h, n.directional.length = m, n.spot.length = b, n.rectArea.length = w, n.point.length = x, n.hemi.length = y, n.sunShadow.length = p, n.sunShadowMap.length = p, n.sunShadowMatrix.length = A, n.sunShadowCascade.length = A, n.directionalShadow.length = g, n.directionalShadowMap.length = g, n.directionalShadowMatrix.length = g, n.pointShadow.length = T, n.pointShadowMap.length = T, n.pointShadowMatrix.length = T, n.spotShadow.length = v, n.spotShadowMap.length = v, n.spotLightMatrix.length = v + S - I, n.spotLightMap.length = S, n.numSpotLightShadowsWithMaps = I, n.numLightProbes = P, k.sunLength = h, k.directionalLength = m, k.pointLength = x, k.spotLength = b, k.rectAreaLength = w, k.hemiLength = y, k.numSunShadows = p, k.numDirectionalShadows = g, k.numPointShadows = T, k.numSpotShadows = v, k.numSpotMaps = S, k.numLightProbes = P, n.version = E4++);
    }
    function f(c, d) {
      let u = 0, l = 0, h = 0, p = 0, A = 0, m = 0, x = d.matrixWorldInverse;
      for (let b = 0, w = c.length; b < w; b++) {
        let y = c[b];
        if (y.isSunLight) {
          let g = n.sun[u];
          g.direction.setFromMatrixPosition(y.matrixWorld), g.direction.transformDirection(x), u++;
        } else if (y.isDirectionalLight) {
          let g = n.directional[l];
          g.direction.setFromMatrixPosition(y.matrixWorld), s.setFromMatrixPosition(y.target.matrixWorld), g.direction.sub(s), g.direction.transformDirection(x), l++;
        } else if (y.isSpotLight) {
          let g = n.spot[p];
          g.position.setFromMatrixPosition(y.matrixWorld), g.position.applyMatrix4(x), g.direction.setFromMatrixPosition(y.matrixWorld), s.setFromMatrixPosition(y.target.matrixWorld), g.direction.sub(s), g.direction.transformDirection(x), p++;
        } else if (y.isRectAreaLight) {
          let g = n.rectArea[A];
          g.position.setFromMatrixPosition(y.matrixWorld), g.position.applyMatrix4(x), o.identity(), r.copy(y.matrixWorld), r.premultiply(x), o.extractRotation(r), g.halfWidth.set(y.width * 0.5, 0, 0), g.halfHeight.set(0, y.height * 0.5, 0), g.halfWidth.applyMatrix4(o), g.halfHeight.applyMatrix4(o), A++;
        } else if (y.isPointLight) {
          let g = n.point[h];
          g.position.setFromMatrixPosition(y.matrixWorld), g.position.applyMatrix4(x), h++;
        } else if (y.isHemisphereLight) {
          let g = n.hemi[m];
          g.direction.setFromMatrixPosition(y.matrixWorld), g.direction.transformDirection(x), m++;
        }
      }
    }
    return { setup: a, setupView: f, state: n };
  }
  function Vx(i) {
    let e = new R4(i), t = [], n = [], s = [];
    function r(u) {
      d.camera = u, t.length = 0, n.length = 0, s.length = 0;
    }
    function o(u) {
      u.isLightProbeGrid ? s.push(u) : t.push(u);
    }
    function a(u) {
      n.push(u);
    }
    function f() {
      e.setup(t), s.sort((u, l) => u.priority - l.priority || u.id - l.id);
    }
    function c(u) {
      e.setupView(t, u);
    }
    let d = { lightsArray: t, shadowsArray: n, lightProbeGridArray: s, camera: null, lights: e, transmissionRenderTarget: {}, textureUnits: 0 };
    return { init: r, state: d, setupLights: f, setupLightsView: c, pushLight: o, pushShadow: a };
  }
  function I4(i) {
    let e = /* @__PURE__ */ new WeakMap();
    function t(s, r = 0) {
      let o = e.get(s), a;
      return o === void 0 ? (a = new Vx(i), e.set(s, [a])) : r >= o.length ? (a = new Vx(i), o.push(a)) : a = o[r], a;
    }
    function n() {
      e = /* @__PURE__ */ new WeakMap();
    }
    return { get: t, dispose: n };
  }
  var P4 = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, B4 = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`, L4 = [new ie(1, 0, 0), new ie(-1, 0, 0), new ie(0, 1, 0), new ie(0, -1, 0), new ie(0, 0, 1), new ie(0, 0, -1)], D4 = [new ie(0, -1, 0), new ie(0, -1, 0), new ie(0, 0, 1), new ie(0, 0, -1), new ie(0, -1, 0), new ie(0, -1, 0)], Hx = new St(), lf = new ie(), cm = new ie();
  function F4(i, e, t) {
    let n = new jr(), s = new Pt(), r = new Pt(), o = new Oi(), a = new $d(), f = new eh(), c = {}, d = t.maxTextureSize, u = { [Fo]: Jn, [Jn]: Fo, [pn]: pn }, l = new Qn({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Pt() }, radius: { value: 4 } }, vertexShader: P4, fragmentShader: B4 }), h = l.clone();
    h.defines.HORIZONTAL_PASS = 1;
    let p = new li();
    p.setAttribute("position", new un(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
    let A = new ci(p, l), m = this;
    this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = ua;
    let x = this.type;
    this.render = function(T, v, S) {
      if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || T.length === 0) return;
      this.type === B2 && (vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = ua);
      let I = i.getRenderTarget(), P = i.getActiveCubeFace(), k = i.getActiveMipmapLevel(), L = i.state;
      L.setBlending(pa), L.buffers.depth.getReversed() === true ? L.buffers.color.setClear(0, 0, 0, 0) : L.buffers.color.setClear(1, 1, 1, 1), L.buffers.depth.setTest(true), L.setScissorTest(false);
      let F = x !== this.type;
      F && v.traverse(function(D) {
        D.material && (Array.isArray(D.material) ? D.material.forEach((U) => U.needsUpdate = true) : D.material.needsUpdate = true);
      });
      for (let D = 0, U = T.length; D < U; D++) {
        let H = T[D], q = H.shadow;
        if (q === void 0) {
          vt("WebGLShadowMap:", H, "has no shadow.");
          continue;
        }
        if (q.autoUpdate === false && q.needsUpdate === false) continue;
        s.copy(q.mapSize);
        let Y = q.getFrameExtents();
        s.multiply(Y), r.copy(q.mapSize), (s.x > d || s.y > d) && (s.x > d && (r.x = Math.floor(d / Y.x), s.x = r.x * Y.x, q.mapSize.x = r.x), s.y > d && (r.y = Math.floor(d / Y.y), s.y = r.y * Y.y, q.mapSize.y = r.y));
        let X = i.state.buffers.depth.getReversed();
        if (q.camera._reversedDepth = X, q.map === null || F === true) {
          if (q.map !== null && (q.map.depthTexture !== null && (q.map.depthTexture.dispose(), q.map.depthTexture = null), q.map.dispose()), this.type === Bl) {
            if (H.isPointLight) {
              vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
              continue;
            }
            q.map = new Rn(s.x, s.y, { format: Uo, type: Ts, minFilter: Ji, magFilter: Ji, generateMipmaps: false }), q.map.texture.name = H.name + ".shadowMap", q.map.depthTexture = new Qs(s.x, s.y, ss), q.map.depthTexture.name = H.name + ".shadowMapDepth", q.map.depthTexture.format = Yr, q.map.depthTexture.compareFunction = null, q.map.depthTexture.minFilter = Tn, q.map.depthTexture.magFilter = Tn;
          } else H.isPointLight ? (q.map = new ff(s.x), q.map.depthTexture = new Vc(s.x, rs)) : (q.map = new Rn(s.x, s.y), q.map.depthTexture = new Qs(s.x, s.y, rs)), q.map.depthTexture.name = H.name + ".shadowMap", q.map.depthTexture.format = Yr, this.type === ua ? (q.map.depthTexture.compareFunction = X ? Kp : Jp, q.map.depthTexture.minFilter = Ji, q.map.depthTexture.magFilter = Ji) : (q.map.depthTexture.compareFunction = null, q.map.depthTexture.minFilter = Tn, q.map.depthTexture.magFilter = Tn);
          q.camera.updateProjectionMatrix();
        }
        q.map.isWebGLCubeRenderTarget !== true && (q.map.width !== s.x || q.map.height !== s.y) && q.map.setSize(s.x, s.y);
        let se = q.map.isWebGLCubeRenderTarget ? 6 : q.getViewportCount();
        H.isPointLight !== true && q.updateMatrices(H, S);
        let le = (q.camera.layers.mask & 4294967294) !== 0 ? q.camera.layers : S.layers;
        for (let ye = 0; ye < se; ye++) {
          let Pe = q.getCamera(ye);
          if (H.isPointLight) {
            let _ = q.camera, re = q.matrix, Ce = H.distance || _.far;
            Ce !== _.far && (_.far = Ce, _.updateProjectionMatrix()), lf.setFromMatrixPosition(H.matrixWorld), _.position.copy(lf), cm.copy(_.position), cm.add(L4[ye]), _.up.copy(D4[ye]), _.lookAt(cm), _.updateMatrixWorld(), re.makeTranslation(-lf.x, -lf.y, -lf.z), Hx.multiplyMatrices(_.projectionMatrix, _.matrixWorldInverse), q._frustum.setFromProjectionMatrix(Hx, _.coordinateSystem, _.reversedDepth);
          }
          if (q.map.isWebGLCubeRenderTarget) i.setRenderTarget(q.map, ye), i.clear();
          else {
            ye === 0 && (i.setRenderTarget(q.map), i.clear());
            let _ = q.getViewport(ye);
            o.set(r.x * _.x, r.y * _.y, r.x * _.z, r.y * _.w), L.viewport(o);
          }
          n = q.getFrustum(ye), y(v, S, Pe, H, le, this.type);
        }
        q.isPointLightShadow !== true && this.type === Bl && b(q, S), q.needsUpdate = false;
      }
      x = this.type, m.needsUpdate = false, i.setRenderTarget(I, P, k);
    };
    function b(T, v) {
      let S = e.update(A);
      l.defines.VSM_SAMPLES !== T.blurSamples && (l.defines.VSM_SAMPLES = T.blurSamples, h.defines.VSM_SAMPLES = T.blurSamples, l.needsUpdate = true, h.needsUpdate = true), T.mapPass === null ? T.mapPass = new Rn(s.x, s.y, { format: Uo, type: Ts }) : (T.mapPass.width !== T.map.width || T.mapPass.height !== T.map.height) && T.mapPass.setSize(T.map.width, T.map.height), l.uniforms.shadow_pass.value = T.map.depthTexture, l.uniforms.resolution.value.set(T.map.width, T.map.height), l.uniforms.radius.value = T.radius, i.setRenderTarget(T.mapPass), i.clear(), i.renderBufferDirect(v, null, S, l, A, null), h.uniforms.shadow_pass.value = T.mapPass.texture, h.uniforms.resolution.value.set(T.map.width, T.map.height), h.uniforms.radius.value = T.radius, i.setRenderTarget(T.map), i.clear(), i.renderBufferDirect(v, null, S, h, A, null);
    }
    function w(T, v, S, I) {
      let P = null, k = S.isPointLight === true ? T.customDistanceMaterial : T.customDepthMaterial;
      if (k !== void 0) P = k;
      else if (P = S.isPointLight === true ? f : a, i.localClippingEnabled && v.clipShadows === true && Array.isArray(v.clippingPlanes) && v.clippingPlanes.length !== 0 || v.displacementMap && v.displacementScale !== 0 || v.alphaMap && v.alphaTest > 0 || v.map && v.alphaTest > 0 || v.alphaToCoverage === true) {
        let L = P.uuid, F = v.uuid, D = c[L];
        D === void 0 && (D = {}, c[L] = D);
        let U = D[F];
        U === void 0 && (U = P.clone(), D[F] = U, v.addEventListener("dispose", g)), P = U;
      }
      if (P.visible = v.visible, P.wireframe = v.wireframe, I === Bl ? P.side = v.shadowSide !== null ? v.shadowSide : v.side : P.side = v.shadowSide !== null ? v.shadowSide : u[v.side], P.alphaMap = v.alphaMap, P.alphaTest = v.alphaToCoverage === true ? 0.5 : v.alphaTest, P.map = v.map, P.clipShadows = v.clipShadows, P.clippingPlanes = v.clippingPlanes, P.clipIntersection = v.clipIntersection, P.displacementMap = v.displacementMap, P.displacementScale = v.displacementScale, P.displacementBias = v.displacementBias, P.wireframeLinewidth = v.wireframeLinewidth, P.linewidth = v.linewidth, S.isPointLight === true && P.isMeshDistanceMaterial === true) {
        let L = i.properties.get(P);
        L.light = S;
      }
      return P;
    }
    function y(T, v, S, I, P, k) {
      if (T.visible === false) return;
      if (T.layers.test(P) && (T.isMesh || T.isLine || T.isPoints) && (T.castShadow || T.receiveShadow && k === Bl) && (!T.frustumCulled || T.intersectsFrustum(n))) {
        T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse, T.matrixWorld);
        let D = e.update(T), U = T.material;
        if (Array.isArray(U)) {
          let H = D.groups;
          for (let q = 0, Y = H.length; q < Y; q++) {
            let X = H[q], se = U[X.materialIndex];
            if (se && se.visible) {
              let le = w(T, se, I, k);
              T.onBeforeShadow(i, T, v, S, D, le, X), i.renderBufferDirect(S, null, D, le, T, X), T.onAfterShadow(i, T, v, S, D, le, X);
            }
          }
        } else if (U.visible) {
          let H = w(T, U, I, k);
          T.onBeforeShadow(i, T, v, S, D, H, null), i.renderBufferDirect(S, null, D, H, T, null), T.onAfterShadow(i, T, v, S, D, H, null);
        }
      }
      let F = T.children;
      for (let D = 0, U = F.length; D < U; D++) y(F[D], v, S, I, P, k);
    }
    function g(T) {
      T.target.removeEventListener("dispose", g);
      for (let S in c) {
        let I = c[S], P = T.target.uuid;
        P in I && (I[P].dispose(), delete I[P]);
      }
    }
  }
  function N4(i, e) {
    function t() {
      let K = false, Re = new Oi(), we = null, Ze = new Oi(0, 0, 0, 0);
      return { setMask: function(He) {
        we !== He && !K && (i.colorMask(He, He, He, He), we = He);
      }, setLocked: function(He) {
        K = He;
      }, setClear: function(He, We, mt, Ct, ze) {
        ze === true && (He *= Ct, We *= Ct, mt *= Ct), Re.set(He, We, mt, Ct), Ze.equals(Re) === false && (i.clearColor(He, We, mt, Ct), Ze.copy(Re));
      }, reset: function() {
        K = false, we = null, Ze.set(-1, 0, 0, 0);
      } };
    }
    function n() {
      let K = false, Re = false, we = null, Ze = null, He = null;
      return { setReversed: function(We) {
        if (Re !== We) {
          let mt = e.get("EXT_clip_control");
          We ? mt.clipControlEXT(mt.LOWER_LEFT_EXT, mt.ZERO_TO_ONE_EXT) : mt.clipControlEXT(mt.LOWER_LEFT_EXT, mt.NEGATIVE_ONE_TO_ONE_EXT), Re = We;
          let Ct = He;
          He = null, this.setClear(Ct);
        }
      }, getReversed: function() {
        return Re;
      }, setTest: function(We) {
        We ? Ae(i.DEPTH_TEST) : ne(i.DEPTH_TEST);
      }, setMask: function(We) {
        we !== We && !K && (i.depthMask(We), we = We);
      }, setFunc: function(We) {
        if (Re && (We = hx[We]), Ze !== We) {
          switch (We) {
            case Od:
              i.depthFunc(i.NEVER);
              break;
            case Gd:
              i.depthFunc(i.ALWAYS);
              break;
            case Vd:
              i.depthFunc(i.LESS);
              break;
            case xl:
              i.depthFunc(i.LEQUAL);
              break;
            case Hd:
              i.depthFunc(i.EQUAL);
              break;
            case Wd:
              i.depthFunc(i.GEQUAL);
              break;
            case qd:
              i.depthFunc(i.GREATER);
              break;
            case Zd:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          Ze = We;
        }
      }, setLocked: function(We) {
        K = We;
      }, setClear: function(We) {
        He !== We && (He = We, Re && (We = 1 - We), i.clearDepth(We));
      }, reset: function() {
        K = false, we = null, Ze = null, He = null, Re = false;
      } };
    }
    function s() {
      let K = false, Re = null, we = null, Ze = null, He = null, We = null, mt = null, Ct = null, ze = null;
      return { setTest: function(At) {
        K || (At ? Ae(i.STENCIL_TEST) : ne(i.STENCIL_TEST));
      }, setMask: function(At) {
        Re !== At && !K && (i.stencilMask(At), Re = At);
      }, setFunc: function(At, Dt, Ye) {
        (we !== At || Ze !== Dt || He !== Ye) && (i.stencilFunc(At, Dt, Ye), we = At, Ze = Dt, He = Ye);
      }, setOp: function(At, Dt, Ye) {
        (We !== At || mt !== Dt || Ct !== Ye) && (i.stencilOp(At, Dt, Ye), We = At, mt = Dt, Ct = Ye);
      }, setLocked: function(At) {
        K = At;
      }, setClear: function(At) {
        ze !== At && (i.clearStencil(At), ze = At);
      }, reset: function() {
        K = false, Re = null, we = null, Ze = null, He = null, We = null, mt = null, Ct = null, ze = null;
      } };
    }
    let r = new t(), o = new n(), a = new s(), f = {}, c = /* @__PURE__ */ new WeakMap(), d = {}, u = {}, l = {}, h = /* @__PURE__ */ new WeakMap(), p = [], A = null, m = false, x = null, b = null, w = null, y = null, g = null, T = null, v = null, S = new et(0, 0, 0), I = 0, P = false, k = null, L = null, F = null, D = null, U = null, H = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS), q = false, Y = 0, X = i.getParameter(i.VERSION);
    X.indexOf("WebGL") !== -1 ? (Y = parseFloat(/^WebGL (\d)/.exec(X)[1]), q = Y >= 1) : X.indexOf("OpenGL ES") !== -1 && (Y = parseFloat(/^OpenGL ES (\d)/.exec(X)[1]), q = Y >= 2);
    let se = null, le = {}, ye = i.getParameter(i.SCISSOR_BOX), Pe = i.getParameter(i.VIEWPORT), _ = new Oi().fromArray(ye), re = new Oi().fromArray(Pe);
    function Ce(K, Re, we, Ze) {
      let He = new Uint8Array(4), We = i.createTexture();
      i.bindTexture(K, We), i.texParameteri(K, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(K, i.TEXTURE_MAG_FILTER, i.NEAREST);
      for (let mt = 0; mt < we; mt++) K === i.TEXTURE_3D || K === i.TEXTURE_2D_ARRAY ? i.texImage3D(Re, 0, i.RGBA, 1, 1, Ze, 0, i.RGBA, i.UNSIGNED_BYTE, He) : i.texImage2D(Re + mt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, He);
      return We;
    }
    let me = {};
    me[i.TEXTURE_2D] = Ce(i.TEXTURE_2D, i.TEXTURE_2D, 1), me[i.TEXTURE_CUBE_MAP] = Ce(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), me[i.TEXTURE_2D_ARRAY] = Ce(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), me[i.TEXTURE_3D] = Ce(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), Ae(i.DEPTH_TEST), o.setFunc(xl), st(false), gt(Ip), Ae(i.CULL_FACE), de(pa);
    function Ae(K) {
      d[K] !== true && (i.enable(K), d[K] = true);
    }
    function ne(K) {
      d[K] !== false && (i.disable(K), d[K] = false);
    }
    function Oe(K, Re) {
      return l[K] !== Re ? (i.bindFramebuffer(K, Re), l[K] = Re, K === i.DRAW_FRAMEBUFFER && (l[i.FRAMEBUFFER] = Re), K === i.FRAMEBUFFER && (l[i.DRAW_FRAMEBUFFER] = Re), true) : false;
    }
    function pe(K, Re) {
      let we = p, Ze = false;
      if (K) {
        we = h.get(Re), we === void 0 && (we = [], h.set(Re, we));
        let He = K.textures;
        if (we.length !== He.length || we[0] !== i.COLOR_ATTACHMENT0) {
          for (let We = 0, mt = He.length; We < mt; We++) we[We] = i.COLOR_ATTACHMENT0 + We;
          we.length = He.length, Ze = true;
        }
      } else we[0] !== i.BACK && (we[0] = i.BACK, Ze = true);
      Ze && i.drawBuffers(we);
    }
    function pt(K) {
      return A !== K ? (i.useProgram(K), A = K, true) : false;
    }
    let nt = { [ma]: i.FUNC_ADD, [D2]: i.FUNC_SUBTRACT, [F2]: i.FUNC_REVERSE_SUBTRACT };
    nt[N2] = i.MIN, nt[U2] = i.MAX;
    let B = { [z2]: i.ZERO, [O2]: i.ONE, [G2]: i.SRC_COLOR, [Dp]: i.SRC_ALPHA, [Y2]: i.SRC_ALPHA_SATURATE, [q2]: i.DST_COLOR, [H2]: i.DST_ALPHA, [V2]: i.ONE_MINUS_SRC_COLOR, [Fp]: i.ONE_MINUS_SRC_ALPHA, [Z2]: i.ONE_MINUS_DST_COLOR, [W2]: i.ONE_MINUS_DST_ALPHA, [X2]: i.CONSTANT_COLOR, [j2]: i.ONE_MINUS_CONSTANT_COLOR, [Q2]: i.CONSTANT_ALPHA, [J2]: i.ONE_MINUS_CONSTANT_ALPHA };
    function de(K, Re, we, Ze, He, We, mt, Ct, ze, At) {
      if (K === pa) {
        m === true && (ne(i.BLEND), m = false);
        return;
      }
      if (m === false && (Ae(i.BLEND), m = true), K !== L2) {
        if (K !== x || At !== P) {
          if ((b !== ma || g !== ma) && (i.blendEquation(i.FUNC_ADD), b = ma, g = ma), At) switch (K) {
            case Ll:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Pp:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case Bp:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case Lp:
              i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
              break;
            default:
              wt("WebGLState: Invalid blending: ", K);
              break;
          }
          else switch (K) {
            case Ll:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Pp:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
              break;
            case Bp:
              wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case Lp:
              wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              wt("WebGLState: Invalid blending: ", K);
              break;
          }
          w = null, y = null, T = null, v = null, S.set(0, 0, 0), I = 0, x = K, P = At;
        }
        return;
      }
      He = He || Re, We = We || we, mt = mt || Ze, (Re !== b || He !== g) && (i.blendEquationSeparate(nt[Re], nt[He]), b = Re, g = He), (we !== w || Ze !== y || We !== T || mt !== v) && (i.blendFuncSeparate(B[we], B[Ze], B[We], B[mt]), w = we, y = Ze, T = We, v = mt), (Ct.equals(S) === false || ze !== I) && (i.blendColor(Ct.r, Ct.g, Ct.b, ze), S.copy(Ct), I = ze), x = K, P = false;
    }
    function oe(K, Re) {
      K.side === pn ? ne(i.CULL_FACE) : Ae(i.CULL_FACE);
      let we = K.side === Jn;
      Re && (we = !we), st(we), K.blending === Ll && K.transparent === false ? de(pa) : de(K.blending, K.blendEquation, K.blendSrc, K.blendDst, K.blendEquationAlpha, K.blendSrcAlpha, K.blendDstAlpha, K.blendColor, K.blendAlpha, K.premultipliedAlpha), o.setFunc(K.depthFunc), o.setTest(K.depthTest), o.setMask(K.depthWrite), r.setMask(K.colorWrite);
      let Ze = K.stencilWrite;
      a.setTest(Ze), Ze && (a.setMask(K.stencilWriteMask), a.setFunc(K.stencilFunc, K.stencilRef, K.stencilFuncMask), a.setOp(K.stencilFail, K.stencilZFail, K.stencilZPass)), Ft(K.polygonOffset, K.polygonOffsetFactor, K.polygonOffsetUnits), K.alphaToCoverage === true ? Ae(i.SAMPLE_ALPHA_TO_COVERAGE) : ne(i.SAMPLE_ALPHA_TO_COVERAGE);
    }
    function st(K) {
      k !== K && (K ? i.frontFace(i.CW) : i.frontFace(i.CCW), k = K);
    }
    function gt(K) {
      K !== I2 ? (Ae(i.CULL_FACE), K !== L && (K === Ip ? i.cullFace(i.BACK) : K === P2 ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : ne(i.CULL_FACE), L = K;
    }
    function Qt(K) {
      K !== F && (q && i.lineWidth(K), F = K);
    }
    function Ft(K, Re, we) {
      K ? (Ae(i.POLYGON_OFFSET_FILL), (D !== Re || U !== we) && (D = Re, U = we, o.getReversed() && (Re = -Re, we = -we), i.polygonOffset(Re, we))) : ne(i.POLYGON_OFFSET_FILL);
    }
    function pi(K) {
      K ? Ae(i.SCISSOR_TEST) : ne(i.SCISSOR_TEST);
    }
    function xt(K) {
      K === void 0 && (K = i.TEXTURE0 + H - 1), se !== K && (i.activeTexture(K), se = K);
    }
    function si(K, Re, we) {
      we === void 0 && (se === null ? we = i.TEXTURE0 + H - 1 : we = se);
      let Ze = le[we];
      Ze === void 0 && (Ze = { type: void 0, texture: void 0 }, le[we] = Ze), (Ze.type !== K || Ze.texture !== Re) && (se !== we && (i.activeTexture(we), se = we), i.bindTexture(K, Re || me[K]), Ze.type = K, Ze.texture = Re);
    }
    function Q() {
      let K = le[se];
      K !== void 0 && K.type !== void 0 && (i.bindTexture(K.type, null), K.type = void 0, K.texture = void 0);
    }
    function zt() {
      try {
        i.compressedTexImage2D(...arguments);
      } catch (K) {
        wt("WebGLState:", K);
      }
    }
    function Ot() {
      try {
        i.compressedTexImage3D(...arguments);
      } catch (K) {
        wt("WebGLState:", K);
      }
    }
    function Lt() {
      try {
        i.texSubImage2D(...arguments);
      } catch (K) {
        wt("WebGLState:", K);
      }
    }
    function Ne() {
      try {
        i.texSubImage3D(...arguments);
      } catch (K) {
        wt("WebGLState:", K);
      }
    }
    function Gi() {
      try {
        i.compressedTexSubImage2D(...arguments);
      } catch (K) {
        wt("WebGLState:", K);
      }
    }
    function Qe() {
      try {
        i.compressedTexSubImage3D(...arguments);
      } catch (K) {
        wt("WebGLState:", K);
      }
    }
    function yt() {
      try {
        i.texStorage2D(...arguments);
      } catch (K) {
        wt("WebGLState:", K);
      }
    }
    function Z() {
      try {
        i.texStorage3D(...arguments);
      } catch (K) {
        wt("WebGLState:", K);
      }
    }
    function z() {
      try {
        i.texImage2D(...arguments);
      } catch (K) {
        wt("WebGLState:", K);
      }
    }
    function ce() {
      try {
        i.texImage3D(...arguments);
      } catch (K) {
        wt("WebGLState:", K);
      }
    }
    function Fe(K) {
      return u[K] !== void 0 ? u[K] : i.getParameter(K);
    }
    function ge(K, Re) {
      u[K] !== Re && (i.pixelStorei(K, Re), u[K] = Re);
    }
    function Ge(K) {
      _.equals(K) === false && (i.scissor(K.x, K.y, K.z, K.w), _.copy(K));
    }
    function Ve(K) {
      re.equals(K) === false && (i.viewport(K.x, K.y, K.z, K.w), re.copy(K));
    }
    function Ee(K, Re) {
      let we = c.get(Re);
      we === void 0 && (we = /* @__PURE__ */ new WeakMap(), c.set(Re, we));
      let Ze = we.get(K);
      Ze === void 0 && (Ze = i.getUniformBlockIndex(Re, K.name), i.uniformBlockBinding(Re, Ze, Ze), we.set(K, Ze));
    }
    function ke(K, Re, we) {
      let He = c.get(Re).get(K);
      f[He] !== we && (i.bindBufferBase(i.UNIFORM_BUFFER, He, we), f[He] = we);
    }
    function qe() {
      i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(true, true, true, true), i.clearColor(0, 0, 0, 0), i.depthMask(true), i.depthFunc(i.LESS), o.setReversed(false), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), i.pixelStorei(i.PACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, false), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, i.BROWSER_DEFAULT_WEBGL), i.pixelStorei(i.PACK_ROW_LENGTH, 0), i.pixelStorei(i.PACK_SKIP_PIXELS, 0), i.pixelStorei(i.PACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_ROW_LENGTH, 0), i.pixelStorei(i.UNPACK_IMAGE_HEIGHT, 0), i.pixelStorei(i.UNPACK_SKIP_PIXELS, 0), i.pixelStorei(i.UNPACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_SKIP_IMAGES, 0), d = {}, u = {}, se = null, le = {}, l = {}, f = {}, h = /* @__PURE__ */ new WeakMap(), p = [], A = null, m = false, x = null, b = null, w = null, y = null, g = null, T = null, v = null, S = new et(0, 0, 0), I = 0, P = false, k = null, L = null, F = null, D = null, U = null, _.set(0, 0, i.canvas.width, i.canvas.height), re.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), o.reset(), a.reset();
    }
    return { buffers: { color: r, depth: o, stencil: a }, enable: Ae, disable: ne, bindFramebuffer: Oe, drawBuffers: pe, useProgram: pt, setBlending: de, setMaterial: oe, setFlipSided: st, setCullFace: gt, setLineWidth: Qt, setPolygonOffset: Ft, setScissorTest: pi, activeTexture: xt, bindTexture: si, unbindTexture: Q, compressedTexImage2D: zt, compressedTexImage3D: Ot, texImage2D: z, texImage3D: ce, pixelStorei: ge, getParameter: Fe, updateUBOMapping: Ee, uniformBlockBinding: ke, texStorage2D: yt, texStorage3D: Z, texSubImage2D: Lt, texSubImage3D: Ne, compressedTexSubImage2D: Gi, compressedTexSubImage3D: Qe, scissor: Ge, viewport: Ve, reset: qe };
  }
  function U4(i, e, t, n, s, r, o) {
    let a = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, f = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), c = new Pt(), d = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new Set(), l, h = /* @__PURE__ */ new WeakMap(), p = /* @__PURE__ */ new Set(), A = new FinalizationRegistry((Z) => p.delete(Z)), m = false;
    try {
      m = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch {
    }
    function x(Z, z) {
      return m ? new OffscreenCanvas(Z, z) : Lc("canvas");
    }
    function b(Z, z, ce) {
      let Fe = 1, ge = yt(Z);
      if ((ge.width > ce || ge.height > ce) && (Fe = ce / Math.max(ge.width, ge.height)), Fe < 1) if (typeof HTMLImageElement < "u" && Z instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && Z instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && Z instanceof ImageBitmap || typeof VideoFrame < "u" && Z instanceof VideoFrame) {
        let Ge = Math.floor(Fe * ge.width), Ve = Math.floor(Fe * ge.height);
        l === void 0 && (l = x(Ge, Ve));
        let Ee = z ? x(Ge, Ve) : l;
        return Ee.width = Ge, Ee.height = Ve, Ee.getContext("2d").drawImage(Z, 0, 0, Ge, Ve), vt("WebGLRenderer: Texture has been resized from (" + ge.width + "x" + ge.height + ") to (" + Ge + "x" + Ve + ")."), Ee;
      } else return "data" in Z && vt("WebGLRenderer: Image in DataTexture is too big (" + ge.width + "x" + ge.height + ")."), Z;
      return Z;
    }
    function w(Z) {
      return Z.generateMipmaps;
    }
    function y(Z) {
      i.generateMipmap(Z);
    }
    function g(Z) {
      return Z.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : Z.isWebGL3DRenderTarget ? i.TEXTURE_3D : Z.isWebGLArrayRenderTarget || Z.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
    }
    function T(Z, z, ce, Fe, ge, Ge = false) {
      if (Z !== null) {
        if (i[Z] !== void 0) return i[Z];
        vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + Z + "'");
      }
      let Ve;
      Fe && (Ve = e.get("EXT_texture_norm16"), Ve || vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
      let Ee = z;
      if (z === i.RED && (ce === i.FLOAT && (Ee = i.R32F), ce === i.HALF_FLOAT && (Ee = i.R16F), ce === i.UNSIGNED_BYTE && (Ee = i.R8), ce === i.UNSIGNED_SHORT && Ve && (Ee = Ve.R16_EXT), ce === i.SHORT && Ve && (Ee = Ve.R16_SNORM_EXT)), z === i.RED_INTEGER && (ce === i.UNSIGNED_BYTE && (Ee = i.R8UI), ce === i.UNSIGNED_SHORT && (Ee = i.R16UI), ce === i.UNSIGNED_INT && (Ee = i.R32UI), ce === i.BYTE && (Ee = i.R8I), ce === i.SHORT && (Ee = i.R16I), ce === i.INT && (Ee = i.R32I)), z === i.RG && (ce === i.FLOAT && (Ee = i.RG32F), ce === i.HALF_FLOAT && (Ee = i.RG16F), ce === i.UNSIGNED_BYTE && (Ee = i.RG8), ce === i.UNSIGNED_SHORT && Ve && (Ee = Ve.RG16_EXT), ce === i.SHORT && Ve && (Ee = Ve.RG16_SNORM_EXT)), z === i.RG_INTEGER && (ce === i.UNSIGNED_BYTE && (Ee = i.RG8UI), ce === i.UNSIGNED_SHORT && (Ee = i.RG16UI), ce === i.UNSIGNED_INT && (Ee = i.RG32UI), ce === i.BYTE && (Ee = i.RG8I), ce === i.SHORT && (Ee = i.RG16I), ce === i.INT && (Ee = i.RG32I)), z === i.RGB_INTEGER && (ce === i.UNSIGNED_BYTE && (Ee = i.RGB8UI), ce === i.UNSIGNED_SHORT && (Ee = i.RGB16UI), ce === i.UNSIGNED_INT && (Ee = i.RGB32UI), ce === i.BYTE && (Ee = i.RGB8I), ce === i.SHORT && (Ee = i.RGB16I), ce === i.INT && (Ee = i.RGB32I)), z === i.RGBA_INTEGER && (ce === i.UNSIGNED_BYTE && (Ee = i.RGBA8UI), ce === i.UNSIGNED_SHORT && (Ee = i.RGBA16UI), ce === i.UNSIGNED_INT && (Ee = i.RGBA32UI), ce === i.BYTE && (Ee = i.RGBA8I), ce === i.SHORT && (Ee = i.RGBA16I), ce === i.INT && (Ee = i.RGBA32I)), z === i.RGB && (ce === i.UNSIGNED_SHORT && Ve && (Ee = Ve.RGB16_EXT), ce === i.SHORT && Ve && (Ee = Ve.RGB16_SNORM_EXT), ce === i.UNSIGNED_INT_5_9_9_9_REV && (Ee = i.RGB9_E5), ce === i.UNSIGNED_INT_10F_11F_11F_REV && (Ee = i.R11F_G11F_B10F)), z === i.RGBA) {
        let ke = Ge ? Bc : Kt.getTransfer(ge);
        ce === i.FLOAT && (Ee = i.RGBA32F), ce === i.HALF_FLOAT && (Ee = i.RGBA16F), ce === i.UNSIGNED_BYTE && (Ee = ke === mi ? i.SRGB8_ALPHA8 : i.RGBA8), ce === i.UNSIGNED_SHORT && Ve && (Ee = Ve.RGBA16_EXT), ce === i.SHORT && Ve && (Ee = Ve.RGBA16_SNORM_EXT), ce === i.UNSIGNED_SHORT_4_4_4_4 && (Ee = i.RGBA4), ce === i.UNSIGNED_SHORT_5_5_5_1 && (Ee = i.RGB5_A1);
      }
      return (Ee === i.R16F || Ee === i.R32F || Ee === i.RG16F || Ee === i.RG32F || Ee === i.RGBA16F || Ee === i.RGBA32F) && e.get("EXT_color_buffer_float"), Ee;
    }
    function v(Z, z) {
      let ce;
      return Z ? z === null || z === rs || z === ga ? ce = i.DEPTH24_STENCIL8 : z === ss ? ce = i.DEPTH32F_STENCIL8 : z === Fl && (ce = i.DEPTH24_STENCIL8, vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : z === null || z === rs || z === ga ? ce = i.DEPTH_COMPONENT24 : z === ss ? ce = i.DEPTH_COMPONENT32F : z === Fl && (ce = i.DEPTH_COMPONENT16), ce;
    }
    function S(Z, z) {
      return w(Z) === true || Z.isFramebufferTexture && Z.minFilter !== Tn && Z.minFilter !== Ji ? Math.log2(Math.max(z.width, z.height)) + 1 : Z.mipmaps.length > 0 ? Z.mipmaps.length : Z.isCompressedTexture && Array.isArray(Z.image) ? z.mipmaps.length : 1;
    }
    function I(Z) {
      let z = new WeakRef(Z);
      n.get(Z).__ref = z, p.add(z), A.register(Z, z, z);
    }
    function P(Z) {
      let z = n.get(Z).__ref;
      z !== void 0 && (p.delete(z), A.unregister(z));
    }
    function k(Z) {
      F(Z.target);
    }
    function L(Z) {
      D(Z.target);
    }
    function F(Z) {
      Z.removeEventListener("dispose", k), P(Z), H(Z), Z.isVideoTexture && d.delete(Z), Z.isHTMLTexture && u.delete(Z);
    }
    function D(Z) {
      Z.removeEventListener("dispose", L), P(Z), Y(Z);
    }
    function U() {
      for (let Z of p) {
        let z = Z.deref();
        z !== void 0 && (z.isRenderTarget === true ? D(z) : F(z));
      }
      p.clear(), u.clear();
    }
    function H(Z) {
      let z = n.get(Z);
      if (z.__webglInit === void 0) return;
      let ce = Z.source, Fe = h.get(ce);
      if (Fe) {
        let ge = Fe[z.__cacheKey];
        ge.usedTimes--, ge.usedTimes === 0 && q(Z), Object.keys(Fe).length === 0 && h.delete(ce);
      }
      n.remove(Z);
    }
    function q(Z) {
      let z = n.get(Z);
      i.deleteTexture(z.__webglTexture);
      let ce = Z.source, Fe = h.get(ce);
      delete Fe[z.__cacheKey], o.memory.textures--;
    }
    function Y(Z) {
      let z = n.get(Z);
      z.__depthDisposeCallback && z.__depthDisposeCallback();
      let ce = Z.depthTexture;
      if (ce && ce.renderTarget === Z && F(ce), Z.isWebGLCubeRenderTarget) for (let ge = 0; ge < 6; ge++) {
        if (Array.isArray(z.__webglFramebuffer[ge])) for (let Ge = 0; Ge < z.__webglFramebuffer[ge].length; Ge++) i.deleteFramebuffer(z.__webglFramebuffer[ge][Ge]);
        else i.deleteFramebuffer(z.__webglFramebuffer[ge]);
        z.__webglDepthbuffer && i.deleteRenderbuffer(z.__webglDepthbuffer[ge]);
      }
      else {
        if (Array.isArray(z.__webglFramebuffer)) for (let ge = 0; ge < z.__webglFramebuffer.length; ge++) i.deleteFramebuffer(z.__webglFramebuffer[ge]);
        else i.deleteFramebuffer(z.__webglFramebuffer);
        if (z.__webglDepthbuffer && i.deleteRenderbuffer(z.__webglDepthbuffer), z.__webglMultisampledFramebuffer && i.deleteFramebuffer(z.__webglMultisampledFramebuffer), z.__webglColorRenderbuffer) for (let ge = 0; ge < z.__webglColorRenderbuffer.length; ge++) z.__webglColorRenderbuffer[ge] && i.deleteRenderbuffer(z.__webglColorRenderbuffer[ge]);
        z.__webglDepthRenderbuffer && i.deleteRenderbuffer(z.__webglDepthRenderbuffer);
      }
      let Fe = Z.textures;
      for (let ge = 0, Ge = Fe.length; ge < Ge; ge++) {
        let Ve = n.get(Fe[ge]);
        Ve.__webglTexture && (i.deleteTexture(Ve.__webglTexture), o.memory.textures--), n.remove(Fe[ge]);
      }
      n.remove(Z);
    }
    let X = 0;
    function se() {
      X = 0;
    }
    function le() {
      return X;
    }
    function ye(Z) {
      X = Z;
    }
    function Pe() {
      let Z = X;
      return Z >= s.maxTextures && vt("WebGLTextures: Trying to use " + (Z + 1) + " texture units while this GPU supports only " + s.maxTextures), X += 1, Z;
    }
    function _(Z) {
      let z = [];
      return z.push(Z.wrapS), z.push(Z.wrapT), z.push(Z.wrapR || 0), z.push(Z.magFilter), z.push(Z.minFilter), z.push(Z.anisotropy), z.push(Z.internalFormat), z.push(Z.format), z.push(Z.type), z.push(Z.generateMipmaps), z.push(Z.mipmapsAutoUpdate), z.push(Z.premultiplyAlpha), z.push(Z.flipY), z.push(Z.unpackAlignment), z.push(Z.colorSpace), z.join();
    }
    function re(Z, z) {
      let ce = n.get(Z);
      if (Z.isVideoTexture && Gi(Z), Z.isRenderTargetTexture === false && Z.isExternalTexture !== true && Z.version > 0 && ce.__version !== Z.version) {
        let Fe = Z.image;
        if (Fe === null) vt("WebGLRenderer: Texture marked for update but no image data found.");
        else if (Fe.complete === false) vt("WebGLRenderer: Texture marked for update but image is incomplete");
        else {
          oe(ce, Z, z);
          return;
        }
      } else Z.isExternalTexture && (ce.__webglTexture = Z.sourceTexture ? Z.sourceTexture : null);
      t.bindTexture(i.TEXTURE_2D, ce.__webglTexture, i.TEXTURE0 + z);
    }
    function Ce(Z, z) {
      let ce = n.get(Z);
      if (Z.isRenderTargetTexture === false && Z.version > 0 && ce.__version !== Z.version) {
        oe(ce, Z, z);
        return;
      } else Z.isExternalTexture && (ce.__webglTexture = Z.sourceTexture ? Z.sourceTexture : null);
      t.bindTexture(i.TEXTURE_2D_ARRAY, ce.__webglTexture, i.TEXTURE0 + z);
    }
    function me(Z, z) {
      let ce = n.get(Z);
      if (Z.isRenderTargetTexture === false && Z.version > 0 && ce.__version !== Z.version) {
        oe(ce, Z, z);
        return;
      }
      t.bindTexture(i.TEXTURE_3D, ce.__webglTexture, i.TEXTURE0 + z);
    }
    function Ae(Z, z) {
      let ce = n.get(Z);
      if (Z.version > 0 && ce.__version !== Z.version) {
        st(ce, Z, z);
        return;
      }
      t.bindTexture(i.TEXTURE_CUBE_MAP, ce.__webglTexture, i.TEXTURE0 + z);
    }
    let ne = { [Io]: i.REPEAT, [pr]: i.CLAMP_TO_EDGE, [Yd]: i.MIRRORED_REPEAT }, Oe = { [Tn]: i.NEAREST, [$2]: i.NEAREST_MIPMAP_NEAREST, [$c]: i.NEAREST_MIPMAP_LINEAR, [Ji]: i.LINEAR, [mh]: i.LINEAR_MIPMAP_NEAREST, [Ss]: i.LINEAR_MIPMAP_LINEAR }, pe = { [nx]: i.NEVER, [_p]: i.ALWAYS, [sx]: i.LESS, [Jp]: i.LEQUAL, [rx]: i.EQUAL, [Kp]: i.GEQUAL, [ox]: i.GREATER, [ax]: i.NOTEQUAL };
    function pt(Z, z) {
      if (z.type === ss && e.has("OES_texture_float_linear") === false && (z.magFilter === Ji || z.magFilter === mh || z.magFilter === $c || z.magFilter === Ss || z.minFilter === Ji || z.minFilter === mh || z.minFilter === $c || z.minFilter === Ss) && vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(Z, i.TEXTURE_WRAP_S, ne[z.wrapS]), i.texParameteri(Z, i.TEXTURE_WRAP_T, ne[z.wrapT]), (Z === i.TEXTURE_3D || Z === i.TEXTURE_2D_ARRAY) && i.texParameteri(Z, i.TEXTURE_WRAP_R, ne[z.wrapR]), i.texParameteri(Z, i.TEXTURE_MAG_FILTER, Oe[z.magFilter]), i.texParameteri(Z, i.TEXTURE_MIN_FILTER, Oe[z.minFilter]), z.compareFunction && (i.texParameteri(Z, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(Z, i.TEXTURE_COMPARE_FUNC, pe[z.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
        if (z.magFilter === Tn || z.minFilter !== $c && z.minFilter !== Ss || z.type === ss && e.has("OES_texture_float_linear") === false) return;
        if (z.anisotropy > 1 || n.get(z).__currentAnisotropy) {
          let ce = e.get("EXT_texture_filter_anisotropic");
          i.texParameterf(Z, ce.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(z.anisotropy, s.getMaxAnisotropy())), n.get(z).__currentAnisotropy = z.anisotropy;
        }
      }
    }
    function nt(Z, z) {
      let ce = false;
      Z.__webglInit === void 0 && (Z.__webglInit = true, z.addEventListener("dispose", k), I(z));
      let Fe = z.source, ge = h.get(Fe);
      ge === void 0 && (ge = {}, h.set(Fe, ge));
      let Ge = _(z);
      if (Ge !== Z.__cacheKey) {
        ge[Ge] === void 0 && (ge[Ge] = { texture: i.createTexture(), usedTimes: 0 }, o.memory.textures++, ce = true), ge[Ge].usedTimes++;
        let Ve = ge[Z.__cacheKey];
        Ve !== void 0 && (ge[Z.__cacheKey].usedTimes--, Ve.usedTimes === 0 && q(z)), Z.__cacheKey = Ge, Z.__webglTexture = ge[Ge].texture;
      }
      return ce;
    }
    function B(Z, z, ce) {
      return Math.floor(Math.floor(Z / ce) / z);
    }
    function de(Z, z, ce, Fe) {
      let Ge = Z.updateRanges;
      if (Ge.length === 0) t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, z.width, z.height, ce, Fe, z.data);
      else {
        Ge.sort((K, Re) => K.start - Re.start);
        let Ve = 0;
        for (let K = 1; K < Ge.length; K++) {
          let Re = Ge[Ve], we = Ge[K], Ze = Re.start + Re.count, He = B(we.start, z.width, 4), We = B(Re.start, z.width, 4);
          we.start <= Ze + 1 && He === We && B(we.start + we.count - 1, z.width, 4) === He ? Re.count = Math.max(Re.count, we.start + we.count - Re.start) : (++Ve, Ge[Ve] = we);
        }
        Ge.length = Ve + 1;
        let Ee = t.getParameter(i.UNPACK_ROW_LENGTH), ke = t.getParameter(i.UNPACK_SKIP_PIXELS), qe = t.getParameter(i.UNPACK_SKIP_ROWS);
        t.pixelStorei(i.UNPACK_ROW_LENGTH, z.width);
        for (let K = 0, Re = Ge.length; K < Re; K++) {
          let we = Ge[K], Ze = Math.floor(we.start / 4), He = Math.ceil(we.count / 4), We = Ze % z.width, mt = Math.floor(Ze / z.width), Ct = He, ze = 1;
          t.pixelStorei(i.UNPACK_SKIP_PIXELS, We), t.pixelStorei(i.UNPACK_SKIP_ROWS, mt), t.texSubImage2D(i.TEXTURE_2D, 0, We, mt, Ct, ze, ce, Fe, z.data);
        }
        Z.clearUpdateRanges(), t.pixelStorei(i.UNPACK_ROW_LENGTH, Ee), t.pixelStorei(i.UNPACK_SKIP_PIXELS, ke), t.pixelStorei(i.UNPACK_SKIP_ROWS, qe);
      }
    }
    function oe(Z, z, ce) {
      let Fe = i.TEXTURE_2D;
      (z.isDataArrayTexture || z.isCompressedArrayTexture) && (Fe = i.TEXTURE_2D_ARRAY), z.isData3DTexture && (Fe = i.TEXTURE_3D);
      let ge = nt(Z, z), Ge = z.source;
      t.bindTexture(Fe, Z.__webglTexture, i.TEXTURE0 + ce);
      let Ve = n.get(Ge);
      if (Ge.version !== Ve.__version || ge === true) {
        if (t.activeTexture(i.TEXTURE0 + ce), (typeof ImageBitmap < "u" && z.image instanceof ImageBitmap) === false) {
          let ze = Kt.getPrimaries(Kt.workingColorSpace), At = z.colorSpace === _r ? null : Kt.getPrimaries(z.colorSpace), Dt = z.colorSpace === _r || ze === At ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
          t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, z.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, z.premultiplyAlpha), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Dt);
        }
        t.pixelStorei(i.UNPACK_ALIGNMENT, z.unpackAlignment);
        let ke = b(z.image, false, s.maxTextureSize);
        ke = Qe(z, ke);
        let qe = r.convert(z.format, z.colorSpace), K = r.convert(z.type), Re = T(z.internalFormat, qe, K, z.normalized, z.colorSpace, z.isVideoTexture);
        pt(Fe, z);
        let we, Ze = z.mipmaps, He = z.isVideoTexture !== true, We = Ve.__version === void 0 || ge === true, mt = Ge.dataReady, Ct = S(z, ke);
        if (z.isDepthTexture) Re = v(z.format === Kr, z.type), We && (He ? t.texStorage2D(i.TEXTURE_2D, 1, Re, ke.width, ke.height) : t.texImage2D(i.TEXTURE_2D, 0, Re, ke.width, ke.height, 0, qe, K, null));
        else if (z.isDataTexture) if (Ze.length > 0) {
          He && We && t.texStorage2D(i.TEXTURE_2D, Ct, Re, Ze[0].width, Ze[0].height);
          for (let ze = 0, At = Ze.length; ze < At; ze++) we = Ze[ze], He ? mt && t.texSubImage2D(i.TEXTURE_2D, ze, 0, 0, we.width, we.height, qe, K, we.data) : t.texImage2D(i.TEXTURE_2D, ze, Re, we.width, we.height, 0, qe, K, we.data);
          z.generateMipmaps = false;
        } else He ? (We && t.texStorage2D(i.TEXTURE_2D, Ct, Re, ke.width, ke.height), mt && de(z, ke, qe, K)) : t.texImage2D(i.TEXTURE_2D, 0, Re, ke.width, ke.height, 0, qe, K, ke.data);
        else if (z.isCompressedTexture) if (z.isCompressedArrayTexture) {
          He && We && t.texStorage3D(i.TEXTURE_2D_ARRAY, Ct, Re, Ze[0].width, Ze[0].height, ke.depth);
          for (let ze = 0, At = Ze.length; ze < At; ze++) if (we = Ze[ze], z.format !== vs) if (qe !== null) if (He) {
            if (mt) if (z.layerUpdates.size > 0) {
              let Dt = am(we.width, we.height, z.format, z.type);
              for (let Ye of z.layerUpdates) {
                let _t = we.data.subarray(Ye * Dt / we.data.BYTES_PER_ELEMENT, (Ye + 1) * Dt / we.data.BYTES_PER_ELEMENT);
                t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, ze, 0, 0, Ye, we.width, we.height, 1, qe, _t);
              }
            } else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, ze, 0, 0, 0, we.width, we.height, ke.depth, qe, we.data);
          } else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, ze, Re, we.width, we.height, ke.depth, 0, we.data, 0, 0);
          else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
          else He ? mt && t.texSubImage3D(i.TEXTURE_2D_ARRAY, ze, 0, 0, 0, we.width, we.height, ke.depth, qe, K, we.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, ze, Re, we.width, we.height, ke.depth, 0, qe, K, we.data);
          z.layerUpdates.size > 0 && z.clearLayerUpdates();
        } else {
          He && We && t.texStorage2D(i.TEXTURE_2D, Ct, Re, Ze[0].width, Ze[0].height);
          for (let ze = 0, At = Ze.length; ze < At; ze++) we = Ze[ze], z.format !== vs ? qe !== null ? He ? mt && t.compressedTexSubImage2D(i.TEXTURE_2D, ze, 0, 0, we.width, we.height, qe, we.data) : t.compressedTexImage2D(i.TEXTURE_2D, ze, Re, we.width, we.height, 0, we.data) : vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : He ? mt && t.texSubImage2D(i.TEXTURE_2D, ze, 0, 0, we.width, we.height, qe, K, we.data) : t.texImage2D(i.TEXTURE_2D, ze, Re, we.width, we.height, 0, qe, K, we.data);
        }
        else if (z.isDataArrayTexture) if (He) {
          if (We && t.texStorage3D(i.TEXTURE_2D_ARRAY, Ct, Re, ke.width, ke.height, ke.depth), mt) if (z.layerUpdates.size > 0) {
            let ze = am(ke.width, ke.height, z.format, z.type);
            for (let At of z.layerUpdates) {
              let Dt = ke.data.subarray(At * ze / ke.data.BYTES_PER_ELEMENT, (At + 1) * ze / ke.data.BYTES_PER_ELEMENT);
              t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, At, ke.width, ke.height, 1, qe, K, Dt);
            }
            z.clearLayerUpdates();
          } else t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ke.width, ke.height, ke.depth, qe, K, ke.data);
        } else t.texImage3D(i.TEXTURE_2D_ARRAY, 0, Re, ke.width, ke.height, ke.depth, 0, qe, K, ke.data);
        else if (z.isData3DTexture) He ? (We && t.texStorage3D(i.TEXTURE_3D, Ct, Re, ke.width, ke.height, ke.depth), mt && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, ke.width, ke.height, ke.depth, qe, K, ke.data)) : t.texImage3D(i.TEXTURE_3D, 0, Re, ke.width, ke.height, ke.depth, 0, qe, K, ke.data);
        else if (z.isFramebufferTexture) {
          if (We) if (He) t.texStorage2D(i.TEXTURE_2D, Ct, Re, ke.width, ke.height);
          else {
            let ze = ke.width, At = ke.height;
            for (let Dt = 0; Dt < Ct; Dt++) t.texImage2D(i.TEXTURE_2D, Dt, Re, ze, At, 0, qe, K, null), ze >>= 1, At >>= 1;
          }
        } else if (z.isHTMLTexture) {
          if ("texElementImage2D" in i) {
            let ze = i.canvas;
            if (ze.hasAttribute("layoutsubtree") || ze.setAttribute("layoutsubtree", "true"), ke.parentNode !== ze) {
              ze.appendChild(ke), u.add(z), ze.onpaint = (At) => {
                let Dt = At.changedElements;
                for (let Ye of u) Dt.includes(Ye.image) && (Ye.needsUpdate = true);
              }, ze.requestPaint();
              return;
            }
            if (i.texElementImage2D.length === 3) i.texElementImage2D(i.TEXTURE_2D, i.RGBA8, ke);
            else {
              let Dt = i.RGBA, Ye = i.RGBA, _t = i.UNSIGNED_BYTE;
              i.texElementImage2D(i.TEXTURE_2D, 0, Dt, Ye, _t, ke);
            }
            i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE);
          }
        } else if (Ze.length > 0) {
          if (He && We) {
            let ze = yt(Ze[0]);
            t.texStorage2D(i.TEXTURE_2D, Ct, Re, ze.width, ze.height);
          }
          for (let ze = 0, At = Ze.length; ze < At; ze++) we = Ze[ze], He ? mt && t.texSubImage2D(i.TEXTURE_2D, ze, 0, 0, qe, K, we) : t.texImage2D(i.TEXTURE_2D, ze, Re, qe, K, we);
          z.generateMipmaps = false;
        } else if (He) {
          if (We) {
            let ze = yt(ke);
            t.texStorage2D(i.TEXTURE_2D, Ct, Re, ze.width, ze.height);
          }
          mt && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, qe, K, ke);
        } else t.texImage2D(i.TEXTURE_2D, 0, Re, qe, K, ke);
        w(z) && z.mipmapsAutoUpdate === true && y(Fe), Ve.__version = Ge.version, z.onUpdate && z.onUpdate(z);
      }
      Z.__version = z.version;
    }
    function st(Z, z, ce) {
      if (z.image.length !== 6) return;
      let Fe = nt(Z, z), ge = z.source;
      t.bindTexture(i.TEXTURE_CUBE_MAP, Z.__webglTexture, i.TEXTURE0 + ce);
      let Ge = n.get(ge);
      if (ge.version !== Ge.__version || Fe === true) {
        t.activeTexture(i.TEXTURE0 + ce);
        let Ve = Kt.getPrimaries(Kt.workingColorSpace), Ee = z.colorSpace === _r ? null : Kt.getPrimaries(z.colorSpace), ke = z.colorSpace === _r || Ve === Ee ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, z.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, z.premultiplyAlpha), t.pixelStorei(i.UNPACK_ALIGNMENT, z.unpackAlignment), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, ke);
        let qe = z.isCompressedTexture || z.image[0].isCompressedTexture, K = z.image[0] && z.image[0].isDataTexture, Re = [];
        for (let Ye = 0; Ye < 6; Ye++) !qe && !K ? Re[Ye] = b(z.image[Ye], true, s.maxCubemapSize) : Re[Ye] = K ? z.image[Ye].image : z.image[Ye], Re[Ye] = Qe(z, Re[Ye]);
        let we = Re[0], Ze = r.convert(z.format, z.colorSpace), He = r.convert(z.type), We = T(z.internalFormat, Ze, He, z.normalized, z.colorSpace), mt = z.isVideoTexture !== true, Ct = Ge.__version === void 0 || Fe === true, ze = ge.dataReady, At = S(z, we);
        pt(i.TEXTURE_CUBE_MAP, z);
        let Dt;
        if (z.isDepthTexture) {
          if (We = v(z.format === Kr, z.type), Ct) if (mt) t.texStorage2D(i.TEXTURE_CUBE_MAP, 1, We, we.width, we.height);
          else for (let Ye = 0; Ye < 6; Ye++) t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, 0, We, we.width, we.height, 0, Ze, He, null);
        } else if (qe) {
          mt && Ct && t.texStorage2D(i.TEXTURE_CUBE_MAP, At, We, we.width, we.height);
          for (let Ye = 0; Ye < 6; Ye++) {
            Dt = Re[Ye].mipmaps;
            for (let _t = 0; _t < Dt.length; _t++) {
              let Xi = Dt[_t];
              z.format !== vs ? Ze !== null ? mt ? ze && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, _t, 0, 0, Xi.width, Xi.height, Ze, Xi.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, _t, We, Xi.width, Xi.height, 0, Xi.data) : vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : mt ? ze && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, _t, 0, 0, Xi.width, Xi.height, Ze, He, Xi.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, _t, We, Xi.width, Xi.height, 0, Ze, He, Xi.data);
            }
          }
        } else {
          if (Dt = z.mipmaps, mt && Ct) {
            Dt.length > 0 && At++;
            let Ye = yt(Re[0]);
            t.texStorage2D(i.TEXTURE_CUBE_MAP, At, We, Ye.width, Ye.height);
          }
          for (let Ye = 0; Ye < 6; Ye++) if (K) {
            mt ? ze && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, 0, 0, 0, Re[Ye].width, Re[Ye].height, Ze, He, Re[Ye].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, 0, We, Re[Ye].width, Re[Ye].height, 0, Ze, He, Re[Ye].data);
            for (let _t = 0; _t < Dt.length; _t++) {
              let rr = Dt[_t].image[Ye].image;
              mt ? ze && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, _t + 1, 0, 0, rr.width, rr.height, Ze, He, rr.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, _t + 1, We, rr.width, rr.height, 0, Ze, He, rr.data);
            }
          } else {
            mt ? ze && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, 0, 0, 0, Ze, He, Re[Ye]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, 0, We, Ze, He, Re[Ye]);
            for (let _t = 0; _t < Dt.length; _t++) {
              let Xi = Dt[_t];
              mt ? ze && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, _t + 1, 0, 0, Ze, He, Xi.image[Ye]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, _t + 1, We, Ze, He, Xi.image[Ye]);
            }
          }
        }
        w(z) && z.mipmapsAutoUpdate === true && y(i.TEXTURE_CUBE_MAP), Ge.__version = ge.version, z.onUpdate && z.onUpdate(z);
      }
      Z.__version = z.version;
    }
    function gt(Z, z, ce, Fe, ge, Ge) {
      let Ve = r.convert(ce.format, ce.colorSpace), Ee = r.convert(ce.type), ke = T(ce.internalFormat, Ve, Ee, ce.normalized, ce.colorSpace), qe = n.get(z), K = n.get(ce);
      if (K.__renderTarget = z, !qe.__hasExternalTextures) {
        let Re = Math.max(1, z.width >> Ge), we = Math.max(1, z.height >> Ge);
        ge === i.TEXTURE_3D || ge === i.TEXTURE_2D_ARRAY ? t.texImage3D(ge, Ge, ke, Re, we, z.depth, 0, Ve, Ee, null) : t.texImage2D(ge, Ge, ke, Re, we, 0, Ve, Ee, null);
      }
      t.bindFramebuffer(i.FRAMEBUFFER, Z), Ne(z) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, Fe, ge, K.__webglTexture, 0, Lt(z)) : (ge === i.TEXTURE_2D || ge >= i.TEXTURE_CUBE_MAP_POSITIVE_X && ge <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, Fe, ge, K.__webglTexture, Ge), t.bindFramebuffer(i.FRAMEBUFFER, null);
    }
    function Qt(Z, z, ce) {
      if (i.bindRenderbuffer(i.RENDERBUFFER, Z), z.depthBuffer) {
        let Fe = z.depthTexture, ge = Fe && Fe.isDepthTexture ? Fe.type : null, Ge = v(z.stencilBuffer, ge), Ve = z.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        Ne(z) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Lt(z), Ge, z.width, z.height) : ce ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Lt(z), Ge, z.width, z.height) : i.renderbufferStorage(i.RENDERBUFFER, Ge, z.width, z.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, Ve, i.RENDERBUFFER, Z);
      } else {
        let Fe = z.textures;
        for (let ge = 0; ge < Fe.length; ge++) {
          let Ge = Fe[ge], Ve = r.convert(Ge.format, Ge.colorSpace), Ee = r.convert(Ge.type), ke = T(Ge.internalFormat, Ve, Ee, Ge.normalized, Ge.colorSpace);
          Ne(z) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Lt(z), ke, z.width, z.height) : ce ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Lt(z), ke, z.width, z.height) : i.renderbufferStorage(i.RENDERBUFFER, ke, z.width, z.height);
        }
      }
      i.bindRenderbuffer(i.RENDERBUFFER, null);
    }
    function Ft(Z, z, ce) {
      let Fe = z.isWebGLCubeRenderTarget === true;
      if (t.bindFramebuffer(i.FRAMEBUFFER, Z), !(z.depthTexture && z.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
      let ge = n.get(z.depthTexture);
      ge.__renderTarget = z;
      let Ge = Fe ? z.depthTexture.image[0] : z.depthTexture.image;
      (!ge.__webglTexture || Ge.width !== z.width || Ge.height !== z.height) && (Ge.width = z.width, Ge.height = z.height, z.depthTexture.needsUpdate = true), Fe ? Ae(z.depthTexture, 0) : re(z.depthTexture, 0);
      let Ve = ge.__webglTexture, Ee = Lt(z), ke = Fe ? i.TEXTURE_CUBE_MAP_POSITIVE_X + ce : i.TEXTURE_2D, qe = z.depthTexture.format === Kr ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
      if (z.depthTexture.format === Yr) Ne(z) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, qe, ke, Ve, 0, Ee) : i.framebufferTexture2D(i.FRAMEBUFFER, qe, ke, Ve, 0);
      else if (z.depthTexture.format === Kr) Ne(z) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, qe, ke, Ve, 0, Ee) : i.framebufferTexture2D(i.FRAMEBUFFER, qe, ke, Ve, 0);
      else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
    }
    function pi(Z) {
      let z = n.get(Z), ce = Z.isWebGLCubeRenderTarget === true;
      if (z.__boundDepthTexture !== Z.depthTexture) {
        let Fe = Z.depthTexture;
        if (z.__depthDisposeCallback && z.__depthDisposeCallback(), Fe) {
          let ge = () => {
            delete z.__boundDepthTexture, delete z.__depthDisposeCallback, Fe.removeEventListener("dispose", ge);
          };
          Fe.addEventListener("dispose", ge), z.__depthDisposeCallback = ge;
        }
        z.__boundDepthTexture = Fe;
      }
      if (Z.depthTexture && !z.__autoAllocateDepthBuffer) if (ce) for (let Fe = 0; Fe < 6; Fe++) Ft(z.__webglFramebuffer[Fe], Z, Fe);
      else Z.texture.mipmaps.length > 0 ? Ft(z.__webglFramebuffer[0], Z, 0) : Ft(z.__webglFramebuffer, Z, 0);
      else if (ce) {
        z.__webglDepthbuffer = [];
        for (let Fe = 0; Fe < 6; Fe++) if (t.bindFramebuffer(i.FRAMEBUFFER, z.__webglFramebuffer[Fe]), z.__webglDepthbuffer[Fe] === void 0) z.__webglDepthbuffer[Fe] = i.createRenderbuffer(), Qt(z.__webglDepthbuffer[Fe], Z, false);
        else {
          let ge = Z.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Ge = z.__webglDepthbuffer[Fe];
          i.bindRenderbuffer(i.RENDERBUFFER, Ge), i.framebufferRenderbuffer(i.FRAMEBUFFER, ge, i.RENDERBUFFER, Ge);
        }
      } else if (Z.texture.mipmaps.length > 0 ? t.bindFramebuffer(i.FRAMEBUFFER, z.__webglFramebuffer[0]) : t.bindFramebuffer(i.FRAMEBUFFER, z.__webglFramebuffer), z.__webglDepthbuffer === void 0) z.__webglDepthbuffer = i.createRenderbuffer(), Qt(z.__webglDepthbuffer, Z, false);
      else {
        let ge = Z.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Ge = z.__webglDepthbuffer;
        i.bindRenderbuffer(i.RENDERBUFFER, Ge), i.framebufferRenderbuffer(i.FRAMEBUFFER, ge, i.RENDERBUFFER, Ge);
      }
      t.bindFramebuffer(i.FRAMEBUFFER, null);
    }
    function xt(Z, z, ce) {
      let Fe = n.get(Z);
      z !== void 0 && gt(Fe.__webglFramebuffer, Z, Z.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), ce !== void 0 && pi(Z);
    }
    function si(Z) {
      let z = Z.texture, ce = n.get(Z), Fe = n.get(z);
      Z.addEventListener("dispose", L), I(Z);
      let ge = Z.textures, Ge = Z.isWebGLCubeRenderTarget === true, Ve = ge.length > 1;
      if (Ve || (Fe.__webglTexture === void 0 && (Fe.__webglTexture = i.createTexture()), Fe.__version = z.version, o.memory.textures++), Ge) {
        ce.__webglFramebuffer = [];
        for (let Ee = 0; Ee < 6; Ee++) if (z.mipmaps.length > 0) {
          ce.__webglFramebuffer[Ee] = [];
          for (let ke = 0; ke < z.mipmaps.length; ke++) ce.__webglFramebuffer[Ee][ke] = i.createFramebuffer();
        } else ce.__webglFramebuffer[Ee] = i.createFramebuffer();
      } else {
        if (z.mipmaps.length > 0) {
          ce.__webglFramebuffer = [];
          for (let Ee = 0; Ee < z.mipmaps.length; Ee++) ce.__webglFramebuffer[Ee] = i.createFramebuffer();
        } else ce.__webglFramebuffer = i.createFramebuffer();
        if (Ve) for (let Ee = 0, ke = ge.length; Ee < ke; Ee++) {
          let qe = n.get(ge[Ee]);
          qe.__webglTexture === void 0 && (qe.__webglTexture = i.createTexture(), o.memory.textures++);
        }
        if (Z.samples > 0 && Ne(Z) === false) {
          ce.__webglMultisampledFramebuffer = i.createFramebuffer(), ce.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, ce.__webglMultisampledFramebuffer);
          for (let Ee = 0; Ee < ge.length; Ee++) {
            let ke = ge[Ee];
            ce.__webglColorRenderbuffer[Ee] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, ce.__webglColorRenderbuffer[Ee]);
            let qe = r.convert(ke.format, ke.colorSpace), K = r.convert(ke.type), Re = T(ke.internalFormat, qe, K, ke.normalized, ke.colorSpace, Z.isXRRenderTarget === true), we = Lt(Z);
            i.renderbufferStorageMultisample(i.RENDERBUFFER, we, Re, Z.width, Z.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Ee, i.RENDERBUFFER, ce.__webglColorRenderbuffer[Ee]);
          }
          i.bindRenderbuffer(i.RENDERBUFFER, null), Z.depthBuffer && (ce.__webglDepthRenderbuffer = i.createRenderbuffer(), Qt(ce.__webglDepthRenderbuffer, Z, true)), t.bindFramebuffer(i.FRAMEBUFFER, null);
        }
      }
      if (Ge) {
        t.bindTexture(i.TEXTURE_CUBE_MAP, Fe.__webglTexture), pt(i.TEXTURE_CUBE_MAP, z);
        for (let Ee = 0; Ee < 6; Ee++) if (z.mipmaps.length > 0) for (let ke = 0; ke < z.mipmaps.length; ke++) gt(ce.__webglFramebuffer[Ee][ke], Z, z, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + Ee, ke);
        else gt(ce.__webglFramebuffer[Ee], Z, z, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + Ee, 0);
        w(z) ? y(i.TEXTURE_CUBE_MAP) : z.mipmaps.length > 0 && i.texParameteri(i.TEXTURE_CUBE_MAP, i.TEXTURE_MAX_LEVEL, z.mipmaps.length - 1), t.unbindTexture();
      } else if (Ve) {
        for (let Ee = 0, ke = ge.length; Ee < ke; Ee++) {
          let qe = ge[Ee], K = n.get(qe), Re = i.TEXTURE_2D;
          (Z.isWebGL3DRenderTarget || Z.isWebGLArrayRenderTarget) && (Re = Z.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(Re, K.__webglTexture), pt(Re, qe), gt(ce.__webglFramebuffer, Z, qe, i.COLOR_ATTACHMENT0 + Ee, Re, 0), w(qe) && y(Re);
        }
        t.unbindTexture();
      } else {
        let Ee = i.TEXTURE_2D;
        if ((Z.isWebGL3DRenderTarget || Z.isWebGLArrayRenderTarget) && (Ee = Z.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(Ee, Fe.__webglTexture), pt(Ee, z), z.mipmaps.length > 0) for (let ke = 0; ke < z.mipmaps.length; ke++) gt(ce.__webglFramebuffer[ke], Z, z, i.COLOR_ATTACHMENT0, Ee, ke);
        else gt(ce.__webglFramebuffer, Z, z, i.COLOR_ATTACHMENT0, Ee, 0);
        w(z) ? y(Ee) : z.mipmaps.length > 0 && i.texParameteri(Ee, i.TEXTURE_MAX_LEVEL, z.mipmaps.length - 1), t.unbindTexture();
      }
      Z.depthBuffer && pi(Z);
    }
    function Q(Z) {
      let z = Z.textures;
      for (let ce = 0, Fe = z.length; ce < Fe; ce++) {
        let ge = z[ce];
        if (w(ge) && ge.mipmapsAutoUpdate === true) {
          let Ge = g(Z), Ve = n.get(ge).__webglTexture;
          t.bindTexture(Ge, Ve), y(Ge), t.unbindTexture();
        }
      }
    }
    let zt = [];
    function Ot(Z) {
      if (Z.samples > 0) {
        if (Ne(Z) === false) {
          let z = Z.textures, ce = Z.width, Fe = Z.height, ge = i.COLOR_BUFFER_BIT, Ge = Z.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Ve = n.get(Z), Ee = z.length > 1;
          if (Ee) for (let qe = 0; qe < z.length; qe++) t.bindFramebuffer(i.FRAMEBUFFER, Ve.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + qe, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, Ve.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + qe, i.TEXTURE_2D, null, 0);
          t.bindFramebuffer(i.READ_FRAMEBUFFER, Ve.__webglMultisampledFramebuffer), Z.texture.mipmaps.length > 0 ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, Ve.__webglFramebuffer[0]) : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, Ve.__webglFramebuffer);
          for (let qe = 0; qe < z.length; qe++) {
            if (Z.resolveDepthBuffer && (Z.depthBuffer && (ge |= i.DEPTH_BUFFER_BIT), Z.stencilBuffer && Z.resolveStencilBuffer && (ge |= i.STENCIL_BUFFER_BIT)), Ee) {
              i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Ve.__webglColorRenderbuffer[qe]);
              let K = n.get(z[qe]).__webglTexture;
              i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, K, 0);
            }
            i.blitFramebuffer(0, 0, ce, Fe, 0, 0, ce, Fe, ge, i.NEAREST), f === true && (zt.length = 0, zt.push(i.COLOR_ATTACHMENT0 + qe), Z.depthBuffer && Z.storeMultisampledDepthBuffer === false && zt.push(Ge), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, zt));
          }
          if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), Ee) for (let qe = 0; qe < z.length; qe++) {
            t.bindFramebuffer(i.FRAMEBUFFER, Ve.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + qe, i.RENDERBUFFER, Ve.__webglColorRenderbuffer[qe]);
            let K = n.get(z[qe]).__webglTexture;
            t.bindFramebuffer(i.FRAMEBUFFER, Ve.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + qe, i.TEXTURE_2D, K, 0);
          }
          t.bindFramebuffer(i.DRAW_FRAMEBUFFER, Ve.__webglMultisampledFramebuffer);
        } else if (Z.depthBuffer && Z.storeMultisampledDepthBuffer === false && f) {
          let z = Z.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
          i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [z]);
        }
      }
    }
    function Lt(Z) {
      return Math.min(s.maxSamples, Z.samples);
    }
    function Ne(Z) {
      let z = n.get(Z);
      return Z.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && z.__useRenderToTexture !== false;
    }
    function Gi(Z) {
      let z = o.render.frame;
      d.get(Z) !== z && (d.set(Z, z), Z.update());
    }
    function Qe(Z, z) {
      let ce = Z.colorSpace, Fe = Z.format, ge = Z.type;
      return Z.isCompressedTexture === true || Z.isVideoTexture === true || ce !== Pc && ce !== _r && (Kt.getTransfer(ce) === mi ? (Fe !== vs || ge !== On) && vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : wt("WebGLTextures: Unsupported texture color space:", ce)), z;
    }
    function yt(Z) {
      return typeof HTMLImageElement < "u" && Z instanceof HTMLImageElement ? (c.width = Z.naturalWidth || Z.width, c.height = Z.naturalHeight || Z.height) : typeof VideoFrame < "u" && Z instanceof VideoFrame ? (c.width = Z.displayWidth, c.height = Z.displayHeight) : (c.width = Z.width, c.height = Z.height), c;
    }
    this.allocateTextureUnit = Pe, this.resetTextureUnits = se, this.getTextureUnits = le, this.setTextureUnits = ye, this.setTexture2D = re, this.setTexture2DArray = Ce, this.setTexture3D = me, this.setTextureCube = Ae, this.rebindTextures = xt, this.setupRenderTarget = si, this.updateRenderTargetMipmap = Q, this.updateMultisampleRenderTarget = Ot, this.setupDepthRenderbuffer = pi, this.setupFrameBufferTexture = gt, this.useMultisampledRTT = Ne, this.dispose = U;
  }
  function z4(i, e) {
    function t(n, s = _r) {
      let r, o = Kt.getTransfer(s);
      if (n === On) return i.UNSIGNED_BYTE;
      if (n === gh) return i.UNSIGNED_SHORT_4_4_4_4;
      if (n === xh) return i.UNSIGNED_SHORT_5_5_5_1;
      if (n === Yp) return i.UNSIGNED_INT_5_9_9_9_REV;
      if (n === Xp) return i.UNSIGNED_INT_10F_11F_11F_REV;
      if (n === qp) return i.BYTE;
      if (n === Zp) return i.SHORT;
      if (n === Fl) return i.UNSIGNED_SHORT;
      if (n === Ah) return i.INT;
      if (n === rs) return i.UNSIGNED_INT;
      if (n === ss) return i.FLOAT;
      if (n === Ts) return i.HALF_FLOAT;
      if (n === jp) return i.ALPHA;
      if (n === Qp) return i.RGB;
      if (n === vs) return i.RGBA;
      if (n === Yr) return i.DEPTH_COMPONENT;
      if (n === Kr) return i.DEPTH_STENCIL;
      if (n === No) return i.RED;
      if (n === ef) return i.RED_INTEGER;
      if (n === Uo) return i.RG;
      if (n === bh) return i.RG_INTEGER;
      if (n === yh) return i.RGBA_INTEGER;
      if (n === tf || n === nf || n === sf || n === rf) if (o === mi) if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
        if (n === tf) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
        if (n === nf) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
        if (n === sf) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
        if (n === rf) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
      } else return null;
      else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
        if (n === tf) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === nf) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === sf) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === rf) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
      if (n === vh || n === Mh || n === wh || n === Sh) if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
        if (n === vh) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === Mh) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === wh) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === Sh) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
      if (n === Th || n === Ch || n === Eh || n === kh || n === Rh || n === of || n === Ih) if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
        if (n === Th || n === Ch) return o === mi ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === Eh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
        if (n === kh) return r.COMPRESSED_R11_EAC;
        if (n === Rh) return r.COMPRESSED_SIGNED_R11_EAC;
        if (n === of) return r.COMPRESSED_RG11_EAC;
        if (n === Ih) return r.COMPRESSED_SIGNED_RG11_EAC;
      } else return null;
      if (n === Ph || n === Bh || n === Lh || n === Dh || n === Fh || n === Nh || n === Uh || n === zh || n === Oh || n === Gh || n === Vh || n === Hh || n === Wh || n === qh) if (r = e.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === Ph) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === Bh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === Lh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === Dh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === Fh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === Nh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === Uh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === zh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === Oh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === Gh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === Vh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === Hh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === Wh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === qh) return o === mi ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
      if (n === Zh || n === Yh || n === Xh) if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === Zh) return o === mi ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === Yh) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === Xh) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
      if (n === jh || n === Qh || n === af || n === Jh) if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
        if (n === jh) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === Qh) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === af) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Jh) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
      return n === ga ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
    }
    return { convert: t };
  }
  var O4 = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, G4 = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, Am = class {
    constructor() {
      this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
    }
    init(e, t) {
      if (this.texture === null) {
        let n = new Hc(e.texture);
        (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
      }
    }
    getMesh(e) {
      if (this.texture !== null && this.mesh === null) {
        let t = e.cameras[0].viewport, n = new Qn({ vertexShader: O4, fragmentShader: G4, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
        this.mesh = new ci(new jn(20, 20), n);
      }
      return this.mesh;
    }
    reset() {
      this.texture = null, this.mesh = null;
    }
    getDepthTexture() {
      return this.texture;
    }
  }, gm = class extends mr {
    constructor(e, t) {
      super();
      let n = this, s = null, r = 1, o = null, a = "local-floor", f = 1, c = null, d = null, u = null, l = null, h = null, p = null, A = typeof XRWebGLBinding < "u", m = new Am(), x = {}, b = t.getContextAttributes(), w = null, y = null, g = [], T = [], v = new Pt(), S = null, I = null, P = new bs();
      P.viewport = new Oi();
      let k = new bs();
      k.viewport = new Oi();
      let L = [P, k], F = new hh(), D = null, U = null;
      this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(_) {
        let re = g[_];
        return re === void 0 && (re = new Sl(), g[_] = re), re.getTargetRaySpace();
      }, this.getControllerGrip = function(_) {
        let re = g[_];
        return re === void 0 && (re = new Sl(), g[_] = re), re.getGripSpace();
      }, this.getHand = function(_) {
        let re = g[_];
        return re === void 0 && (re = new Sl(), g[_] = re), re.getHandSpace();
      };
      function H(_) {
        let re = T.indexOf(_.inputSource);
        if (re === -1) return;
        let Ce = g[re];
        Ce !== void 0 && (Ce.update(_.inputSource, _.frame, c || o), Ce.dispatchEvent({ type: _.type, data: _.inputSource }));
      }
      function q() {
        s.removeEventListener("select", H), s.removeEventListener("selectstart", H), s.removeEventListener("selectend", H), s.removeEventListener("squeeze", H), s.removeEventListener("squeezestart", H), s.removeEventListener("squeezeend", H), s.removeEventListener("end", q), s.removeEventListener("inputsourceschange", Y);
        for (let _ = 0; _ < g.length; _++) {
          let re = T[_];
          re !== null && (T[_] = null, g[_].disconnect(re));
        }
        D = null, U = null, m.reset();
        for (let _ in x) delete x[_];
        if (e.setRenderTarget(w), h = null, l = null, u = null, s = null, y = null, Pe.stop(), n.isPresenting = false, e.setPixelRatio(S), e.setSize(v.width, v.height, false), I !== null) {
          let _ = I.camera;
          _.fov = I.fov, _.zoom = I.zoom, _.updateProjectionMatrix(), I = null;
        }
        n.dispatchEvent({ type: "sessionend" });
      }
      this.setFramebufferScaleFactor = function(_) {
        r = _, n.isPresenting === true && vt("WebXRManager: Cannot change framebuffer scale while presenting.");
      }, this.setReferenceSpaceType = function(_) {
        a = _, n.isPresenting === true && vt("WebXRManager: Cannot change reference space type while presenting.");
      }, this.getReferenceSpace = function() {
        return c || o;
      }, this.setReferenceSpace = function(_) {
        c = _;
      }, this.getBaseLayer = function() {
        return l !== null ? l : h;
      }, this.getBinding = function() {
        return u === null && A && (u = new XRWebGLBinding(s, t)), u;
      }, this.getFrame = function() {
        return p;
      }, this.getSession = function() {
        return s;
      }, this.setSession = async function(_) {
        if (s = _, s !== null) {
          if (w = e.getRenderTarget(), s.addEventListener("select", H), s.addEventListener("selectstart", H), s.addEventListener("selectend", H), s.addEventListener("squeeze", H), s.addEventListener("squeezestart", H), s.addEventListener("squeezeend", H), s.addEventListener("end", q), s.addEventListener("inputsourceschange", Y), b.xrCompatible !== true && await t.makeXRCompatible(), S = e.getPixelRatio(), e.getSize(v), A && "createProjectionLayer" in XRWebGLBinding.prototype) {
            let Ce = null, me = null, Ae = null;
            b.depth && (Ae = b.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, Ce = b.stencil ? Kr : Yr, me = b.stencil ? ga : rs);
            let ne = { colorFormat: t.RGBA8, depthFormat: Ae, scaleFactor: r };
            u = this.getBinding(), l = u.createProjectionLayer(ne), s.updateRenderState({ layers: [l] }), e.setPixelRatio(1), e.setSize(l.textureWidth, l.textureHeight, false), y = new Rn(l.textureWidth, l.textureHeight, { format: vs, type: On, depthTexture: new Qs(l.textureWidth, l.textureHeight, me, void 0, void 0, void 0, void 0, void 0, void 0, Ce), stencilBuffer: b.stencil, colorSpace: e.outputColorSpace, samples: b.antialias ? 4 : 0, resolveDepthBuffer: l.ignoreDepthValues === false, resolveStencilBuffer: l.ignoreDepthValues === false, storeMultisampledDepthBuffer: l.ignoreDepthValues === false, storeMultisampledStencilBuffer: l.ignoreDepthValues === false });
          } else {
            let Ce = { antialias: b.antialias, alpha: true, depth: b.depth, stencil: b.stencil, framebufferScaleFactor: r };
            h = new XRWebGLLayer(s, t, Ce), s.updateRenderState({ baseLayer: h }), e.setPixelRatio(1), e.setSize(h.framebufferWidth, h.framebufferHeight, false), y = new Rn(h.framebufferWidth, h.framebufferHeight, { format: vs, type: On, colorSpace: e.outputColorSpace, stencilBuffer: b.stencil, resolveDepthBuffer: h.ignoreDepthValues === false, resolveStencilBuffer: h.ignoreDepthValues === false, storeMultisampledDepthBuffer: h.ignoreDepthValues === false, storeMultisampledStencilBuffer: h.ignoreDepthValues === false });
          }
          y.isXRRenderTarget = true, this.setFoveation(f), c = null, o = await s.requestReferenceSpace(a), Pe.setContext(s), Pe.start(), n.isPresenting = true, n.dispatchEvent({ type: "sessionstart" });
        }
      }, this.getEnvironmentBlendMode = function() {
        if (s !== null) return s.environmentBlendMode;
      }, this.getDepthTexture = function() {
        return m.getDepthTexture();
      };
      function Y(_) {
        for (let re = 0; re < _.removed.length; re++) {
          let Ce = _.removed[re], me = T.indexOf(Ce);
          me >= 0 && (T[me] = null, g[me].disconnect(Ce));
        }
        for (let re = 0; re < _.added.length; re++) {
          let Ce = _.added[re], me = T.indexOf(Ce);
          if (me === -1) {
            for (let ne = 0; ne < g.length; ne++) if (ne >= T.length) {
              T.push(Ce), me = ne;
              break;
            } else if (T[ne] === null) {
              T[ne] = Ce, me = ne;
              break;
            }
            if (me === -1) break;
          }
          let Ae = g[me];
          Ae && Ae.connect(Ce);
        }
      }
      function X(_, re) {
        re === null ? _.matrixWorld.copy(_.matrix) : _.matrixWorld.multiplyMatrices(re.matrixWorld, _.matrix), _.matrixWorldInverse.copy(_.matrixWorld).invert();
      }
      this.updateCamera = function(_) {
        if (s === null) return;
        let re = _.near, Ce = _.far;
        m.texture !== null && (m.depthNear > 0 && (re = m.depthNear), m.depthFar > 0 && (Ce = m.depthFar)), F.near = k.near = P.near = re, F.far = k.far = P.far = Ce, (D !== F.near || U !== F.far) && (s.updateRenderState({ depthNear: F.near, depthFar: F.far }), D = F.near, U = F.far), F.layers.mask = _.layers.mask | 6, P.layers.mask = F.layers.mask & -5, k.layers.mask = F.layers.mask & -3;
        let me = _.parent, Ae = F.cameras;
        X(F, me);
        for (let ne = 0; ne < Ae.length; ne++) X(Ae[ne], me);
        F.projectionMatrix.copy(P.projectionMatrix), F.projectionMatrixInverse.copy(P.projectionMatrixInverse), I === null && _.isPerspectiveCamera && (I = { camera: _, fov: _.fov, zoom: _.zoom }), se(_, F, me);
      };
      function se(_, re, Ce) {
        Ce === null ? _.matrix.copy(re.matrixWorld) : (_.matrix.copy(Ce.matrixWorld), _.matrix.invert(), _.matrix.multiply(re.matrixWorld)), _.matrix.decompose(_.position, _.quaternion, _.scale), _.updateMatrixWorld(true), _.projectionMatrix.copy(re.projectionMatrix), _.projectionMatrixInverse.copy(re.projectionMatrixInverse), _.isPerspectiveCamera && (_.fov = vl * 2 * Math.atan(1 / _.projectionMatrix.elements[5]), _.zoom = 1);
      }
      this.getCamera = function() {
        return F;
      }, this.getFoveation = function() {
        if (!(l === null && h === null)) return f;
      }, this.setFoveation = function(_) {
        f = _, l !== null && (l.fixedFoveation = _), h !== null && h.fixedFoveation !== void 0 && (h.fixedFoveation = _);
      }, this.hasDepthSensing = function() {
        return m.texture !== null;
      }, this.getDepthSensingMesh = function() {
        return m.getMesh(F);
      }, this.getCameraTexture = function(_) {
        return x[_];
      };
      let le = null;
      function ye(_, re) {
        if (d = re.getViewerPose(c || o), p = re, d !== null) {
          let Ce = d.views;
          h !== null && (e.setRenderTargetFramebuffer(y, h.framebuffer), e.setRenderTarget(y));
          let me = false;
          Ce.length !== F.cameras.length && (F.cameras.length = 0, me = true);
          for (let pe = 0; pe < Ce.length; pe++) {
            let pt = Ce[pe], nt = null;
            if (h !== null) nt = h.getViewport(pt);
            else {
              let de = u.getViewSubImage(l, pt);
              nt = de.viewport, pe === 0 && (e.setRenderTargetTextures(y, de.colorTexture, de.depthStencilTexture), e.setRenderTarget(y));
            }
            let B = L[pe];
            B === void 0 && (B = new bs(), B.layers.enable(pe), B.viewport = new Oi(), L[pe] = B), B.matrix.fromArray(pt.transform.matrix), B.matrix.decompose(B.position, B.quaternion, B.scale), B.projectionMatrix.fromArray(pt.projectionMatrix), B.projectionMatrixInverse.copy(B.projectionMatrix).invert(), B.viewport.set(nt.x, nt.y, nt.width, nt.height), pe === 0 && (F.matrix.copy(B.matrix), F.matrix.decompose(F.position, F.quaternion, F.scale)), me === true && F.cameras.push(B);
          }
          let Ae = s.enabledFeatures;
          if (Ae && Ae.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && A) {
            u = n.getBinding();
            let pe = u.getDepthInformation(Ce[0]);
            pe && pe.isValid && pe.texture && m.init(pe, s.renderState);
          }
          if (Ae && Ae.includes("camera-access") && A) {
            e.state.unbindTexture(), u = n.getBinding();
            for (let pe = 0; pe < Ce.length; pe++) {
              let pt = Ce[pe].camera;
              if (pt) {
                let nt = x[pt];
                nt || (nt = new Hc(), x[pt] = nt);
                let B = u.getCameraImage(pt);
                nt.sourceTexture = B;
              }
            }
          }
        }
        for (let Ce = 0; Ce < g.length; Ce++) {
          let me = T[Ce], Ae = g[Ce];
          me !== null && Ae !== void 0 && Ae.update(me, re, c || o);
        }
        le && le(_, re), re.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: re }), p = null;
      }
      let Pe = new Wx();
      Pe.setAnimationLoop(ye), this.setAnimationLoop = function(_) {
        le = _;
      }, this.dispose = function() {
      };
    }
  }, V4 = new St(), $x = new Rt();
  $x.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
  function H4(i, e) {
    function t(m, x) {
      m.matrixAutoUpdate === true && m.updateMatrix(), x.value.copy(m.matrix);
    }
    function n(m, x) {
      x.color.getRGB(m.fogColor.value, sm(i)), x.isFog ? (m.fogNear.value = x.near, m.fogFar.value = x.far) : x.isFogExp2 && (m.fogDensity.value = x.density);
    }
    function s(m, x, b, w, y) {
      x.isNodeMaterial ? x.uniformsNeedUpdate = false : x.isMeshBasicMaterial ? r(m, x) : x.isMeshLambertMaterial ? (r(m, x), x.envMap && (m.envMapIntensity.value = x.envMapIntensity)) : x.isMeshToonMaterial ? (r(m, x), u(m, x)) : x.isMeshPhongMaterial ? (r(m, x), d(m, x), x.envMap && (m.envMapIntensity.value = x.envMapIntensity)) : x.isMeshStandardMaterial ? (r(m, x), l(m, x), x.isMeshPhysicalMaterial && h(m, x, y)) : x.isMeshMatcapMaterial ? (r(m, x), p(m, x)) : x.isMeshDepthMaterial ? r(m, x) : x.isMeshDistanceMaterial ? (r(m, x), A(m, x)) : x.isMeshNormalMaterial ? r(m, x) : x.isLineBasicMaterial ? (o(m, x), x.isLineDashedMaterial && a(m, x)) : x.isPointsMaterial ? f(m, x, b, w) : x.isSpriteMaterial ? c(m, x) : x.isShadowMaterial ? (m.color.value.copy(x.color), m.opacity.value = x.opacity) : x.isShaderMaterial && (x.uniformsNeedUpdate = false);
    }
    function r(m, x) {
      m.opacity.value = x.opacity, x.color && m.diffuse.value.copy(x.color), x.emissive && m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity), x.map && (m.map.value = x.map, t(x.map, m.mapTransform)), x.alphaMap && (m.alphaMap.value = x.alphaMap, t(x.alphaMap, m.alphaMapTransform)), x.bumpMap && (m.bumpMap.value = x.bumpMap, t(x.bumpMap, m.bumpMapTransform), m.bumpScale.value = x.bumpScale, x.side === Jn && (m.bumpScale.value *= -1)), x.normalMap && (m.normalMap.value = x.normalMap, t(x.normalMap, m.normalMapTransform), m.normalScale.value.copy(x.normalScale), x.side === Jn && m.normalScale.value.negate()), x.displacementMap && (m.displacementMap.value = x.displacementMap, t(x.displacementMap, m.displacementMapTransform), m.displacementScale.value = x.displacementScale, m.displacementBias.value = x.displacementBias), x.emissiveMap && (m.emissiveMap.value = x.emissiveMap, t(x.emissiveMap, m.emissiveMapTransform)), x.specularMap && (m.specularMap.value = x.specularMap, t(x.specularMap, m.specularMapTransform)), x.alphaTest > 0 && (m.alphaTest.value = x.alphaTest);
      let b = e.get(x), w = b.envMap, y = b.envMapRotation;
      w && (m.envMap.value = w, m.envMapRotation.value.setFromMatrix4(V4.makeRotationFromEuler(y)).transpose(), w.isCubeTexture && w.isRenderTargetTexture === false && m.envMapRotation.value.premultiply($x), m.reflectivity.value = x.reflectivity, m.ior.value = x.ior, m.refractionRatio.value = x.refractionRatio), x.lightMap && (m.lightMap.value = x.lightMap, m.lightMapIntensity.value = x.lightMapIntensity, t(x.lightMap, m.lightMapTransform)), x.aoMap && (m.aoMap.value = x.aoMap, m.aoMapIntensity.value = x.aoMapIntensity, t(x.aoMap, m.aoMapTransform));
    }
    function o(m, x) {
      m.diffuse.value.copy(x.color), m.opacity.value = x.opacity, x.map && (m.map.value = x.map, t(x.map, m.mapTransform));
    }
    function a(m, x) {
      m.dashSize.value = x.dashSize, m.totalSize.value = x.dashSize + x.gapSize, m.scale.value = x.scale;
    }
    function f(m, x, b, w) {
      m.diffuse.value.copy(x.color), m.opacity.value = x.opacity, m.size.value = x.size * b, m.scale.value = w * 0.5, x.map && (m.map.value = x.map, t(x.map, m.uvTransform)), x.alphaMap && (m.alphaMap.value = x.alphaMap, t(x.alphaMap, m.alphaMapTransform)), x.alphaTest > 0 && (m.alphaTest.value = x.alphaTest);
    }
    function c(m, x) {
      m.diffuse.value.copy(x.color), m.opacity.value = x.opacity, m.rotation.value = x.rotation, x.map && (m.map.value = x.map, t(x.map, m.mapTransform)), x.alphaMap && (m.alphaMap.value = x.alphaMap, t(x.alphaMap, m.alphaMapTransform)), x.alphaTest > 0 && (m.alphaTest.value = x.alphaTest);
    }
    function d(m, x) {
      m.specular.value.copy(x.specular), m.shininess.value = Math.max(x.shininess, 1e-4);
    }
    function u(m, x) {
      x.gradientMap && (m.gradientMap.value = x.gradientMap);
    }
    function l(m, x) {
      m.metalness.value = x.metalness, x.metalnessMap && (m.metalnessMap.value = x.metalnessMap, t(x.metalnessMap, m.metalnessMapTransform)), m.roughness.value = x.roughness, x.roughnessMap && (m.roughnessMap.value = x.roughnessMap, t(x.roughnessMap, m.roughnessMapTransform)), x.envMap && (m.envMapIntensity.value = x.envMapIntensity);
    }
    function h(m, x, b) {
      m.ior.value = x.ior, x.diffuseRoughness > 0 && (m.diffuseRoughness.value = x.diffuseRoughness, x.diffuseRoughnessMap && (m.diffuseRoughnessMap.value = x.diffuseRoughnessMap, t(x.diffuseRoughnessMap, m.diffuseRoughnessMapTransform))), x.sheen > 0 && (m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen), m.sheenRoughness.value = x.sheenRoughness, x.sheenColorMap && (m.sheenColorMap.value = x.sheenColorMap, t(x.sheenColorMap, m.sheenColorMapTransform)), x.sheenRoughnessMap && (m.sheenRoughnessMap.value = x.sheenRoughnessMap, t(x.sheenRoughnessMap, m.sheenRoughnessMapTransform))), x.clearcoat > 0 && (m.clearcoat.value = x.clearcoat, m.clearcoatRoughness.value = x.clearcoatRoughness, x.clearcoatMap && (m.clearcoatMap.value = x.clearcoatMap, t(x.clearcoatMap, m.clearcoatMapTransform)), x.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = x.clearcoatRoughnessMap, t(x.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), x.clearcoatNormalMap && (m.clearcoatNormalMap.value = x.clearcoatNormalMap, t(x.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale), x.side === Jn && m.clearcoatNormalScale.value.negate())), x.dispersion > 0 && (m.dispersion.value = x.dispersion), x.retroreflectivity > 0 && (m.retroreflectivity.value = x.retroreflectivity), x.iridescence > 0 && (m.iridescence.value = x.iridescence, m.iridescenceIOR.value = x.iridescenceIOR, m.iridescenceThicknessMinimum.value = x.iridescenceThicknessMinimum, m.iridescenceThicknessMaximum.value = x.iridescenceThicknessMaximum, x.iridescenceMap && (m.iridescenceMap.value = x.iridescenceMap, t(x.iridescenceMap, m.iridescenceMapTransform)), x.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = x.iridescenceThicknessMap, t(x.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), x.transmission > 0 && (m.transmission.value = x.transmission, m.transmissionSamplerMap.value = b.texture, m.transmissionSamplerSize.value.set(b.width, b.height), x.transmissionMap && (m.transmissionMap.value = x.transmissionMap, t(x.transmissionMap, m.transmissionMapTransform)), m.thickness.value = x.thickness, x.thicknessMap && (m.thicknessMap.value = x.thicknessMap, t(x.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = x.attenuationDistance, m.attenuationColor.value.copy(x.attenuationColor)), x.anisotropy > 0 && (m.anisotropyVector.value.set(x.anisotropy * Math.cos(x.anisotropyRotation), x.anisotropy * Math.sin(x.anisotropyRotation)), x.anisotropyMap && (m.anisotropyMap.value = x.anisotropyMap, t(x.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = x.specularIntensity, m.specularColor.value.copy(x.specularColor), x.specularColorMap && (m.specularColorMap.value = x.specularColorMap, t(x.specularColorMap, m.specularColorMapTransform)), x.specularIntensityMap && (m.specularIntensityMap.value = x.specularIntensityMap, t(x.specularIntensityMap, m.specularIntensityMapTransform));
    }
    function p(m, x) {
      x.matcap && (m.matcap.value = x.matcap);
    }
    function A(m, x) {
      let b = e.get(x).light;
      m.referencePosition.value.setFromMatrixPosition(b.matrixWorld), m.nearDistance.value = b.shadow.camera.near, m.farDistance.value = b.shadow.camera.far;
    }
    return { refreshFogUniforms: n, refreshMaterialUniforms: s };
  }
  function W4(i, e, t, n) {
    let s = {}, r = {};
    function o(b, w) {
      let y = w.program;
      n.uniformBlockBinding(b, y, s[b.id]);
    }
    function a(b, w) {
      let y = s[b.id];
      y === void 0 && (p(b), y = f(b), s[b.id] = y, b.addEventListener("dispose", m));
      let g = w.program;
      n.updateUBOMapping(b, g);
      let T = e.render.frame;
      r[b.id] !== T && (c(b), r[b.id] = T);
    }
    function f(b) {
      let w = i.createBuffer(), y = b.__size, g = b.usage;
      return i.bindBuffer(i.UNIFORM_BUFFER, w), i.bufferData(i.UNIFORM_BUFFER, y, g), i.bindBuffer(i.UNIFORM_BUFFER, null), w;
    }
    function c(b) {
      let w = s[b.id], y = b.uniforms, g = b.__cache;
      i.bindBuffer(i.UNIFORM_BUFFER, w);
      for (let T = 0, v = y.length; T < v; T++) {
        let S = y[T];
        if (Array.isArray(S)) for (let I = 0, P = S.length; I < P; I++) d(S[I], T, I, g);
        else d(S, T, 0, g);
      }
      i.bindBuffer(i.UNIFORM_BUFFER, null);
    }
    function d(b, w, y, g) {
      if (l(b, w, y, g) === true) {
        let T = b.__offset, v = b.value;
        if (Array.isArray(v)) {
          let S = 0;
          for (let I = 0; I < v.length; I++) {
            let P = v[I], k = A(P, true);
            u(P, b.__data, S), S += k.storage / Float32Array.BYTES_PER_ELEMENT;
          }
        } else u(v, b.__data, 0);
        i.bufferSubData(i.UNIFORM_BUFFER, T, b.__data);
      }
    }
    function u(b, w, y) {
      typeof b == "number" || typeof b == "boolean" ? w[y] = b : b.isMatrix3 ? (w[y] = b.elements[0], w[y + 1] = b.elements[1], w[y + 2] = b.elements[2], w[y + 3] = 0, w[y + 4] = b.elements[3], w[y + 5] = b.elements[4], w[y + 6] = b.elements[5], w[y + 7] = 0, w[y + 8] = b.elements[6], w[y + 9] = b.elements[7], w[y + 10] = b.elements[8], w[y + 11] = 0) : ArrayBuffer.isView(b) ? w.set(b.subarray(0, w.length - y), y) : b.toArray(w, y);
    }
    function l(b, w, y, g) {
      let T = b.value, v = w + "_" + y;
      if (Array.isArray(T)) {
        g[v] === void 0 && (g[v] = []);
        let S = g[v], I = false;
        for (let P = 0; P < T.length; P++) h(T[P], S, P) === true && (I = true);
        return I;
      }
      return h(T, g, v);
    }
    function h(b, w, y) {
      if (w[y] === void 0) return typeof b == "number" || typeof b == "boolean" ? w[y] = b : ArrayBuffer.isView(b) ? w[y] = b.slice() : w[y] = b.clone(), true;
      {
        let g = w[y];
        if (typeof b == "number" || typeof b == "boolean") {
          if (g !== b) return w[y] = b, true;
        } else {
          if (ArrayBuffer.isView(b)) return true;
          if (g.equals(b) === false) return g.copy(b), true;
        }
      }
      return false;
    }
    function p(b) {
      let w = b.uniforms, y = 0, g = 16;
      for (let v = 0, S = w.length; v < S; v++) {
        let I = Array.isArray(w[v]) ? w[v] : [w[v]];
        for (let P = 0, k = I.length; P < k; P++) {
          let L = I[P], F = Array.isArray(L.value) ? L.value : [L.value], D = Array.isArray(w[v]) || Array.isArray(L.value), U = y;
          for (let q = 0, Y = F.length; q < Y; q++) {
            let X = F[q], se = A(X, D), le = y % g, ye = le % se.boundary, Pe = le + ye;
            y += ye, Pe !== 0 && g - Pe < se.storage && (y += g - Pe), q === 0 && (U = y), y += se.storage;
          }
          let H = L.type === "int" ? Int32Array : L.type === "uint" ? Uint32Array : Float32Array;
          L.__data = new H((y - U) / Float32Array.BYTES_PER_ELEMENT), L.__offset = U;
        }
      }
      let T = y % g;
      return T > 0 && (y += g - T), b.__size = y, b.__cache = {}, this;
    }
    function A(b, w) {
      let y = { boundary: 0, storage: 0 };
      return typeof b == "number" || typeof b == "boolean" ? (y.boundary = 4, y.storage = 4) : b.isVector2 ? (y.boundary = 8, y.storage = 8) : b.isVector3 || b.isColor ? (y.boundary = 16, y.storage = 12) : b.isVector4 ? (y.boundary = 16, y.storage = 16) : b.isMatrix3 ? (y.boundary = 16, y.storage = 48) : b.isMatrix4 ? (y.boundary = 16, y.storage = 64) : b.isTexture ? vt("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(b) ? (y.boundary = 16, y.storage = b.byteLength) : vt("WebGLRenderer: Unsupported uniform value type.", b), w === true && (y.boundary = 16, y.storage = Math.ceil(y.storage / 16) * 16), y;
    }
    function m(b) {
      let w = b.target;
      w.removeEventListener("dispose", m), i.deleteBuffer(s[w.id]), delete s[w.id], delete r[w.id];
    }
    function x() {
      for (let b in s) i.deleteBuffer(s[b]);
      s = {}, r = {};
    }
    return { bind: o, update: a, dispose: x };
  }
  var q4 = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]), br = null;
  function Z4() {
    return br === null && (br = new ns(q4, 16, 16, Uo, Ts), br.name = "DFG_LUT", br.minFilter = Ji, br.magFilter = Ji, br.wrapS = pr, br.wrapT = pr, br.generateMipmaps = false, br.needsUpdate = true), br;
  }
  var t0 = class {
    constructor(e = {}) {
      let { canvas: t = cx(), context: n = null, depth: s = true, stencil: r = false, alpha: o = false, antialias: a = false, premultipliedAlpha: f = true, preserveDrawingBuffer: c = false, powerPreference: d = "default", failIfMajorPerformanceCaveat: u = false, reversedDepthBuffer: l = false, outputBufferType: h = On } = e;
      this.isWebGLRenderer = true;
      let p;
      if (n !== null) {
        if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
        p = n.getContextAttributes().alpha;
      } else p = o;
      let A = h, m = /* @__PURE__ */ new Set([yh, bh, ef]), x = /* @__PURE__ */ new Set([On, rs, Fl, ga, gh, xh]), b = new Uint32Array(4), w = new Int32Array(4), y = { textures: [], min: [], max: [], resolution: [] }, g = null, T = null, v = [], S = [], I = null;
      this.domElement = t, this.debug = { checkShaderErrors: true, diagnostics: { keywords: false }, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = xr, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
      let P = this, k = false, L = null, F = null, D = null, U = null;
      this._outputColorSpace = Sn;
      let H = 0, q = 0, Y = null, X = -1, se = null, le = new Oi(), ye = new Oi(), Pe = null, _ = new et(0), re = 0, Ce = t.width, me = t.height, Ae = 1, ne = null, Oe = null, pe = new Oi(0, 0, Ce, me), pt = new Oi(0, 0, Ce, me), nt = false, B = new jr(), de = new Uc(), oe = false, st = false, gt = new St(), Qt = new ie(), Ft = new Oi(), pi = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, xt = false;
      function si() {
        return Y === null ? Ae : 1;
      }
      let Q = n;
      function zt(O, ee) {
        return t.getContext(O, ee);
      }
      let Ot, Lt, Ne, Gi, Qe, yt, Z, z, ce, Fe, ge, Ge, Ve, Ee, ke, qe, K, Re, we, Ze, He, We, mt;
      try {
        let O = { alpha: true, depth: s, stencil: r, antialias: a, premultipliedAlpha: f, preserveDrawingBuffer: c, powerPreference: d, failIfMajorPerformanceCaveat: u };
        if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${"187"}`), t.addEventListener("webglcontextlost", At, false), t.addEventListener("webglcontextrestored", Dt, false), t.addEventListener("webglcontextcreationerror", Ye, false), Q === null) {
          let ee = "webgl2";
          if (Q = zt(ee, O), Q === null) throw zt(ee) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
        }
        Ct();
      } catch (O) {
        throw t.removeEventListener("webglcontextlost", At, false), t.removeEventListener("webglcontextrestored", Dt, false), t.removeEventListener("webglcontextcreationerror", Ye, false), wt("WebGLRenderer: " + O.message), O;
      }
      function Ct() {
        Ot = new iS(Q), Ot.init(), He = new z4(Q, Ot), Lt = new Z5(Q, Ot, e, He), Ne = new N4(Q, Ot), Lt.reversedDepthBuffer && l && Ne.buffers.depth.setReversed(true), F = Q.createFramebuffer(), D = Q.createFramebuffer(), U = Q.createFramebuffer(), Gi = new rS(Q), Qe = new M4(), yt = new U4(Q, Ot, Ne, Qe, Lt, He, Gi), Z = new tS(P), z = new aM(Q), We = new W5(Q, z), ce = new nS(Q, z, Gi, We), Fe = new aS(Q, ce, z, We, Gi), Re = new oS(Q, Lt, yt), ke = new Y5(Qe), ge = new v4(P, Z, Ot, Lt, We, ke), Ge = new H4(P, Qe), Ve = new S4(), Ee = new I4(Ot), K = new H5(P, Z, Ne, Fe, p, f), qe = new F4(P, Fe, Lt), mt = new W4(Q, Gi, Lt, Ne), we = new q5(Q, Ot, Gi), Ze = new sS(Q, Ot, Gi), Gi.programs = ge.programs, P.capabilities = Lt, P.extensions = Ot, P.properties = Qe, P.renderLists = Ve, P.shadowMap = qe, P.state = Ne, P.info = Gi;
      }
      A !== On && (I = new cS(A, t.width, t.height, a, s, r));
      let ze = new gm(P, Q);
      this.xr = ze, this.getContext = function() {
        return Q;
      }, this.getContextAttributes = function() {
        return Q.getContextAttributes();
      }, this.forceContextLoss = function() {
        let O = Ot.get("WEBGL_lose_context");
        O && O.loseContext();
      }, this.forceContextRestore = function() {
        let O = Ot.get("WEBGL_lose_context");
        O && O.restoreContext();
      }, this.getPixelRatio = function() {
        return Ae;
      }, this.setPixelRatio = function(O) {
        O !== void 0 && (Ae = O, this.setSize(Ce, me, false));
      }, this.getSize = function(O) {
        return O.set(Ce, me);
      }, this.setSize = function(O, ee, ve = true) {
        if (ze.isPresenting) {
          vt("WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        Ce = O, me = ee, t.width = Math.floor(O * Ae), t.height = Math.floor(ee * Ae), ve === true && (t.style.width = O + "px", t.style.height = ee + "px"), I !== null && I.setSize(t.width, t.height), this.setViewport(0, 0, O, ee);
      }, this.getDrawingBufferSize = function(O) {
        return O.set(Ce * Ae, me * Ae).floor();
      }, this.setDrawingBufferSize = function(O, ee, ve) {
        Ce = O, me = ee, Ae = ve, t.width = Math.floor(O * ve), t.height = Math.floor(ee * ve), this.setViewport(0, 0, O, ee);
      }, this.setEffects = function(O) {
        if (A === On) {
          wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
          return;
        }
        if (O) {
          for (let ee = 0; ee < O.length; ee++) if (O[ee].isOutputPass === true) {
            vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
            break;
          }
        }
        I.setEffects(O || []);
      }, this.getCurrentViewport = function(O) {
        return O.copy(le);
      }, this.getViewport = function(O) {
        return O.copy(pe);
      }, this.setViewport = function(O, ee, ve, he) {
        O.isVector4 ? pe.set(O.x, O.y, O.z, O.w) : pe.set(O, ee, ve, he), Ne.viewport(le.copy(pe).multiplyScalar(si()).round());
      }, this.getScissor = function(O) {
        return O.copy(pt);
      }, this.setScissor = function(O, ee, ve, he) {
        O.isVector4 ? pt.set(O.x, O.y, O.z, O.w) : pt.set(O, ee, ve, he), Ne.scissor(ye.copy(pt).multiplyScalar(si()).round());
      }, this.getScissorTest = function() {
        return nt;
      }, this.setScissorTest = function(O) {
        Ne.setScissorTest(nt = O);
      }, this.setOpaqueSort = function(O) {
        ne = O;
      }, this.setTransparentSort = function(O) {
        Oe = O;
      }, this.getClearColor = function(O) {
        return O.copy(K.getClearColor());
      }, this.setClearColor = function() {
        K.setClearColor(...arguments);
      }, this.getClearAlpha = function() {
        return K.getClearAlpha();
      }, this.setClearAlpha = function() {
        K.setClearAlpha(...arguments);
      }, this.clear = function(O = true, ee = true, ve = true) {
        let he = 0;
        if (O) {
          let ue = false;
          if (Y !== null) {
            let Xe = Y.texture.format;
            ue = m.has(Xe);
          }
          if (ue) {
            let Xe = Y.texture.type, ot = x.has(Xe), je = K.getClearColor(), _e = K.getClearAlpha(), dt = je.r, kt = je.g, Gt = je.b;
            ot ? (b[0] = dt, b[1] = kt, b[2] = Gt, b[3] = _e, Q.clearBufferuiv(Q.COLOR, 0, b)) : (w[0] = dt, w[1] = kt, w[2] = Gt, w[3] = _e, Q.clearBufferiv(Q.COLOR, 0, w));
          } else he |= Q.COLOR_BUFFER_BIT;
        }
        ee && (he |= Q.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(true)), ve && (he |= Q.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), he !== 0 && Q.clear(he);
      }, this.clearColor = function() {
        this.clear(true, false, false);
      }, this.clearDepth = function() {
        this.clear(false, true, false);
      }, this.clearStencil = function() {
        this.clear(false, false, true);
      }, this.setNodesHandler = function(O) {
        O.setRenderer(this), L = O;
      }, this.dispose = function() {
        t.removeEventListener("webglcontextlost", At, false), t.removeEventListener("webglcontextrestored", Dt, false), t.removeEventListener("webglcontextcreationerror", Ye, false), K.dispose(), Ve.dispose(), Ee.dispose(), yt.dispose(), Qe.dispose(), Z.dispose(), Fe.dispose(), ce.dispose(), We.dispose(), mt.dispose(), ge.dispose(), ze.dispose(), ze.removeEventListener("sessionstart", Rf), ze.removeEventListener("sessionend", Ho), Lr.stop();
      };
      function At(O) {
        O.preventDefault(), em("WebGLRenderer: Context Lost."), k = true;
      }
      function Dt() {
        em("WebGLRenderer: Context Restored."), k = false;
        let O = Gi.autoReset, ee = qe.enabled, ve = qe.autoUpdate, he = qe.needsUpdate, ue = qe.type;
        Ct(), Gi.autoReset = O, qe.enabled = ee, qe.autoUpdate = ve, qe.needsUpdate = he, qe.type = ue;
      }
      function Ye(O) {
        wt("WebGLRenderer: A WebGL context could not be created. Reason: ", O.statusMessage);
      }
      function _t(O) {
        let ee = O.target;
        ee.removeEventListener("dispose", _t), Xi(ee);
      }
      function Xi(O) {
        rr(O), Qe.remove(O);
      }
      function rr(O) {
        let ee = Qe.get(O).programs;
        ee !== void 0 && (ee.forEach(function(ve) {
          ge.releaseProgram(ve);
        }), O.isShaderMaterial && ge.releaseShaderCache(O));
      }
      this.renderBufferDirect = function(O, ee, ve, he, ue, Xe) {
        ee === null && (ee = pi);
        let ot = ue.isMesh && ue.matrixWorld.determinantAffine() < 0, je = J0(O, ee, ve, he, ue);
        Ne.setMaterial(he, ot);
        let _e = ve.index, dt = 1;
        if (he.wireframe === true) {
          if (_e = ce.getWireframeAttribute(ve), _e === void 0) return;
          dt = 2;
        }
        let kt = ve.drawRange, Gt = ve.attributes.position, ct = kt.start * dt, Xt = (kt.start + kt.count) * dt;
        Xe !== null && (ct = Math.max(ct, Xe.start * dt), Xt = Math.min(Xt, (Xe.start + Xe.count) * dt)), _e !== null ? (ct = Math.max(ct, 0), Xt = Math.min(Xt, _e.count)) : Gt != null && (ct = Math.max(ct, 0), Xt = Math.min(Xt, Gt.count));
        let qi = Xt - ct;
        if (qi < 0 || qi === 1 / 0) return;
        We.setup(ue, he, je, ve, _e);
        let bi, Ai = we;
        if (_e !== null && (bi = z.get(_e), Ai = Ze, Ai.setIndex(bi)), ue.isMesh) he.wireframe === true ? (Ne.setLineWidth(he.wireframeLinewidth * si()), Ai.setMode(Q.LINES)) : Ai.setMode(Q.TRIANGLES);
        else if (ue.isLine) {
          let kn = he.linewidth;
          kn === void 0 && (kn = 1), Ne.setLineWidth(kn * si()), ue.isLineSegments ? Ai.setMode(Q.LINES) : ue.isLineLoop ? Ai.setMode(Q.LINE_LOOP) : Ai.setMode(Q.LINE_STRIP);
        } else ue.isPoints ? Ai.setMode(Q.POINTS) : ue.isSprite && Ai.setMode(Q.TRIANGLES);
        if (ue.isBatchedMesh) if (Ot.get("WEBGL_multi_draw")) Ai.renderMultiDraw(ue._multiDrawStarts, ue._multiDrawCounts, ue._multiDrawCount);
        else {
          let kn = ue._multiDrawStarts, M = ue._multiDrawCounts, E = ue._multiDrawCount, C = _e ? z.get(_e).bytesPerElement : 1, R = Qe.get(he).currentProgram.getUniforms();
          for (let N = 0; N < E; N++) R.setValue(Q, "_gl_DrawID", N), Ai.render(kn[N] / C, M[N]);
        }
        else if (ue.isInstancedMesh) Ai.renderInstances(ct, qi, ue.count);
        else if (ve.isInstancedBufferGeometry) {
          let kn = ve._maxInstanceCount !== void 0 ? ve._maxInstanceCount : 1 / 0, M = Math.min(ve.instanceCount, kn);
          Ai.renderInstances(ct, qi, M);
        } else Ai.render(ct, qi);
      };
      function Ca(O, ee, ve, he) {
        L !== null && O.isNodeMaterial && L.setObject(he, O), oe === true && ke.setState(O, ve, false), O.transparent === true && O.side === pn && O.forceSinglePass === false ? (O.side = Jn, O.needsUpdate = true, qo(O, ee, he), O.side = Fo, O.needsUpdate = true, qo(O, ee, he), O.side = pn) : qo(O, ee, he);
      }
      this.compile = function(O, ee, ve = null) {
        ve === null && (ve = O), L !== null && L.renderStart(O, ee, ve), T = Ee.get(ve), T.init(ee), S.push(T), ve.traverseVisible(function(ue) {
          ue.isLight && ue.layers.test(ee.layers) && (T.pushLight(ue), ue.castShadow && T.pushShadow(ue));
        }), O !== ve && O.traverseVisible(function(ue) {
          ue.isLight && ue.layers.test(ee.layers) && (T.pushLight(ue), ue.castShadow && T.pushShadow(ue));
        }), T.setupLights(), L !== null && L.updateLights(T.state.lightsArray), st = this.localClippingEnabled, oe = ke.init(this.clippingPlanes, st), oe === true && ke.setGlobalState(this.clippingPlanes, ee), L !== null && qe.render(T.state.shadowsArray, ve, ee);
        let he = /* @__PURE__ */ new Set();
        return O.traverse(function(ue) {
          if (!(ue.isMesh || ue.isPoints || ue.isLine || ue.isSprite)) return;
          let Xe = ue.material;
          if (Xe) if (Array.isArray(Xe)) for (let ot = 0; ot < Xe.length; ot++) {
            let je = Xe[ot];
            Ca(je, ve, ee, ue), he.add(je);
          }
          else Ca(Xe, ve, ee, ue), he.add(Xe);
        }), T = S.pop(), L !== null && L.renderEnd(), he;
      }, this.compileAsync = function(O, ee, ve = null) {
        let he = this.compile(O, ee, ve);
        return new Promise((ue) => {
          function Xe() {
            if (he.forEach(function(ot) {
              let _e = Qe.get(ot).currentProgram;
              (_e === void 0 || _e.isReady()) && he.delete(ot);
            }), he.size === 0) {
              ue(O);
              return;
            }
            setTimeout(Xe, 10);
          }
          Ot.get("KHR_parallel_shader_compile") !== null ? Xe() : setTimeout(Xe, 10);
        });
      };
      let Ea = null;
      function Vo(O) {
        Ea && Ea(O);
      }
      function Rf() {
        Lr.stop();
      }
      function Ho() {
        Lr.start();
      }
      let Lr = new Wx();
      Lr.setAnimationLoop(Vo), typeof self < "u" && Lr.setContext(self), this.setAnimationLoop = function(O) {
        Ea = O, ze.setAnimationLoop(O), O === null ? Lr.stop() : Lr.start();
      }, ze.addEventListener("sessionstart", Rf), ze.addEventListener("sessionend", Ho), this.render = function(O, ee) {
        if (ee !== void 0 && ee.isCamera !== true) {
          wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          return;
        }
        if (k === true) return;
        L !== null && L.renderStart(O, ee);
        let ve = ze.enabled === true && ze.isPresenting === true, he = I !== null && (Y === null || ve) && I.begin(P, Y);
        if (O.matrixWorldAutoUpdate === true && O.updateMatrixWorld(), ee.parent === null && ee.matrixWorldAutoUpdate === true && ee.updateMatrixWorld(), ze.enabled === true && ze.isPresenting === true && (I === null || I.isCompositing() === false) && (ze.cameraAutoUpdate === true && ze.updateCamera(ee), ee = ze.getCamera()), O.isScene === true && O.onBeforeRender(P, O, ee, Y), T = Ee.get(O, S.length), T.init(ee), T.state.textureUnits = yt.getTextureUnits(), S.push(T), gt.multiplyMatrices(ee.projectionMatrix, ee.matrixWorldInverse), ee.isArrayCamera ? de.setFromArrayCamera(ee) : B.setFromProjectionMatrix(gt, Ds, ee.reversedDepth), st = this.localClippingEnabled, oe = ke.init(this.clippingPlanes, st), g = Ve.get(O, v.length), g.init(), v.push(g), this.info.render.frame++, ze.enabled === true && ze.isPresenting === true) {
          let ot = P.xr.getDepthSensingMesh();
          ot !== null && ka(ot, ee, -1 / 0, P.sortObjects);
        }
        ka(O, ee, 0, P.sortObjects), g.finish(), L !== null && L.updateLights(T.state.lightsArray), P.sortObjects === true && g.sort(ne, Oe), xt = ze.enabled === false || ze.isPresenting === false || ze.hasDepthSensing() === false, xt && K.addToRenderList(g, O), this.info.autoReset === true && this.info.reset(), oe === true && ke.beginShadows();
        let ue = T.state.shadowsArray;
        if (qe.render(ue, O, ee), oe === true && ke.endShadows(), (he && I.hasRenderPass()) === false) {
          let ot = g.opaque, je = g.transmissive;
          if (T.setupLights(), ee.isArrayCamera) {
            let _e = ee.cameras;
            if (je.length > 0) for (let dt = 0, kt = _e.length; dt < kt; dt++) {
              let Gt = _e[dt];
              Wo(ot, je, O, Gt);
            }
            xt && K.render(O);
            for (let dt = 0, kt = _e.length; dt < kt; dt++) {
              let Gt = _e[dt];
              Ql(g, O, Gt, Gt.viewport);
            }
          } else je.length > 0 && Wo(ot, je, O, ee), xt && K.render(O), Ql(g, O, ee);
        }
        Y !== null && q === 0 && (yt.updateMultisampleRenderTarget(Y), yt.updateRenderTargetMipmap(Y)), he && I.end(P), O.isScene === true && O.onAfterRender(P, O, ee), We.resetDefaultState(), X = -1, se = null, S.pop(), S.length > 0 ? (T = S[S.length - 1], yt.setTextureUnits(T.state.textureUnits), oe === true && ke.setGlobalState(P.clippingPlanes, T.state.camera)) : T = null, v.pop(), v.length > 0 ? g = v[v.length - 1] : g = null, L !== null && L.renderEnd();
      };
      function ka(O, ee, ve, he) {
        if (O.visible === false) return;
        if (O.layers.test(ee.layers)) {
          if (O.isGroup) ve = O.renderOrder;
          else if (O.isLOD) O.autoUpdate === true && O.update(ee);
          else if (O.isLight) T.pushLight(O), O.castShadow && T.pushShadow(O);
          else if (O.isSprite) {
            let ot = ee.isArrayCamera ? de : B;
            if (!O.frustumCulled || O.intersectsFrustum(ot)) {
              he && Ft.setFromMatrixPosition(O.matrixWorld).applyMatrix4(gt);
              let je = Fe.update(O), _e = O.material;
              _e.visible && g.push(O, je, _e, ve, Ft.z, null, ee);
            }
          } else if (O.isMesh || O.isLine || O.isPoints) {
            let ot = ee.isArrayCamera ? de : B;
            if (!O.frustumCulled || O.intersectsFrustum(ot)) {
              let je = Fe.update(O), _e = O.material;
              if (he && (O.boundingSphere !== void 0 ? (O.boundingSphere === null && O.computeBoundingSphere(), Ft.copy(O.boundingSphere.center)) : (je.boundingSphere === null && je.computeBoundingSphere(), Ft.copy(je.boundingSphere.center)), Ft.applyMatrix4(O.matrixWorld).applyMatrix4(gt)), Array.isArray(_e)) {
                let dt = je.groups;
                for (let kt = 0, Gt = dt.length; kt < Gt; kt++) {
                  let ct = dt[kt], Xt = _e[ct.materialIndex];
                  Xt && Xt.visible && g.push(O, je, Xt, ve, Ft.z, ct, ee);
                }
              } else _e.visible && g.push(O, je, _e, ve, Ft.z, null, ee);
            }
          }
        }
        let Xe = O.children;
        for (let ot = 0, je = Xe.length; ot < je; ot++) ka(Xe[ot], ee, ve, he);
      }
      function Ql(O, ee, ve, he) {
        let { opaque: ue, transmissive: Xe, transparent: ot } = O;
        T.setupLightsView(ve), oe === true && ke.setGlobalState(P.clippingPlanes, ve), he && Ne.viewport(le.copy(he)), ue.length > 0 && Ra(ue, ee, ve), Xe.length > 0 && Ra(Xe, ee, ve), ot.length > 0 && Ra(ot, ee, ve), Ne.buffers.depth.setTest(true), Ne.buffers.depth.setMask(true), Ne.buffers.color.setMask(true), Ne.setPolygonOffset(false);
      }
      function Wo(O, ee, ve, he) {
        if ((ve.isScene === true ? ve.overrideMaterial : null) !== null) return;
        if (T.state.transmissionRenderTarget[he.id] === void 0) {
          let ct = Ot.has("EXT_color_buffer_half_float") || Ot.has("EXT_color_buffer_float");
          T.state.transmissionRenderTarget[he.id] = new Rn(1, 1, { generateMipmaps: true, type: ct ? Ts : On, minFilter: Ss, samples: Math.max(4, Lt.samples), stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, colorSpace: Kt.workingColorSpace });
        }
        let Xe = T.state.transmissionRenderTarget[he.id], ot = he.viewport || le;
        Xe.setSize(ot.z * P.transmissionResolutionScale, ot.w * P.transmissionResolutionScale);
        let je = P.getRenderTarget(), _e = P.getActiveCubeFace(), dt = P.getActiveMipmapLevel();
        P.setRenderTarget(Xe), P.getClearColor(_), re = P.getClearAlpha(), re < 1 && P.setClearColor(16777215, 0.5), P.clear(), xt && K.render(ve);
        let kt = P.toneMapping;
        P.toneMapping = xr;
        let Gt = he.viewport;
        if (he.viewport !== void 0 && (he.viewport = void 0), T.setupLightsView(he), oe === true && ke.setGlobalState(P.clippingPlanes, he), Ra(O, ve, he), yt.updateMultisampleRenderTarget(Xe), yt.updateRenderTargetMipmap(Xe), Ot.has("WEBGL_multisampled_render_to_texture") === false) {
          let ct = false;
          for (let Xt = 0, qi = ee.length; Xt < qi; Xt++) {
            let bi = ee[Xt], { object: Ai, geometry: kn, material: M, group: E } = bi;
            if (M.side === pn && Ai.layers.test(he.layers)) {
              let C = M.side;
              M.side = Jn, M.needsUpdate = true, fs(Ai, ve, he, kn, M, E), M.side = C, M.needsUpdate = true, ct = true;
            }
          }
          ct === true && (yt.updateMultisampleRenderTarget(Xe), yt.updateRenderTargetMipmap(Xe));
        }
        P.setRenderTarget(je, _e, dt), P.setClearColor(_, re), Gt !== void 0 && (he.viewport = Gt), P.toneMapping = kt;
      }
      function Ra(O, ee, ve) {
        let he = ee.isScene === true ? ee.overrideMaterial : null;
        for (let ue = 0, Xe = O.length; ue < Xe; ue++) {
          let ot = O[ue], { object: je, geometry: _e, group: dt } = ot, kt = ot.material;
          kt.allowOverride === true && he !== null && (kt = he), je.layers.test(ve.layers) && fs(je, ee, ve, _e, kt, dt);
        }
      }
      function fs(O, ee, ve, he, ue, Xe) {
        L !== null && ue.isNodeMaterial && L.setObject(O, ue), O.onBeforeRender(P, ee, ve, he, ue, Xe), O.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse, O.matrixWorld), O.normalMatrix.getNormalMatrix(O.modelViewMatrix), ue.onBeforeRender(P, ee, ve, he, O, Xe), ue.transparent === true && ue.side === pn && ue.forceSinglePass === false ? (ue.side = Jn, ue.needsUpdate = true, P.renderBufferDirect(ve, ee, he, ue, O, Xe), ue.side = Fo, ue.needsUpdate = true, P.renderBufferDirect(ve, ee, he, ue, O, Xe), ue.side = pn) : P.renderBufferDirect(ve, ee, he, ue, O, Xe), O.onAfterRender(P, ee, ve, he, ue, Xe);
      }
      function If(O) {
        let ee = 0;
        for (let ve of O) ve.texture !== null && ee++;
        return ee;
      }
      function qo(O, ee, ve) {
        ee.isScene !== true && (ee = pi);
        let he = Qe.get(O), ue = T.state.lights, Xe = T.state.shadowsArray, ot = ue.state.version, je = ge.getParameters(O, ue.state, Xe, ee, ve, T.state.lightProbeGridArray), _e = ge.getProgramCacheKey(je), dt = he.programs;
        he.environment = O.isMeshStandardMaterial || O.isMeshLambertMaterial || O.isMeshPhongMaterial ? ee.environment : null, he.fog = ee.fog;
        let kt = O.isMeshStandardMaterial || O.isMeshLambertMaterial && !O.envMap || O.isMeshPhongMaterial && !O.envMap;
        he.envMap = Z.get(O.envMap || he.environment, kt), he.envMapRotation = he.environment !== null && O.envMap === null ? ee.environmentRotation : O.envMapRotation, dt === void 0 && (O.addEventListener("dispose", _t), dt = /* @__PURE__ */ new Map(), he.programs = dt, he.programVariants = /* @__PURE__ */ new Map());
        let Gt = dt.get(_e);
        if (Gt !== void 0) {
          if (he.currentProgram === Gt && he.lightsStateVersion === ot) return Ia(O, je), Gt;
        } else je.uniforms = ge.getUniforms(O), L !== null && O.isNodeMaterial && L.build(O, ve, je), O.onBeforeCompile(je, P), Gt = ge.acquireProgram(je, _e), dt.set(_e, Gt), he.uniforms = je.uniforms;
        let ct = he.uniforms;
        return (!O.isShaderMaterial && !O.isRawShaderMaterial || O.clipping === true) && (ct.clippingPlanes = ke.uniform), Ia(O, je), he.needsLights = Jl(O), he.lightsStateVersion = ot, he.needsLights && (ct.ambientLightColor.value = ue.state.ambient, ct.lightProbe.value = ue.state.probe, ct.sunLights.value = ue.state.sun, ct.sunLightShadows.value = ue.state.sunShadow, ct.directionalLights.value = ue.state.directional, ct.directionalLightShadows.value = ue.state.directionalShadow, ct.spotLights.value = ue.state.spot, ct.spotLightShadows.value = ue.state.spotShadow, ct.rectAreaLights.value = ue.state.rectArea, ct.ltc_1.value = ue.state.rectAreaLTC1, ct.ltc_2.value = ue.state.rectAreaLTC2, ct.pointLights.value = ue.state.point, ct.pointLightShadows.value = ue.state.pointShadow, ct.hemisphereLights.value = ue.state.hemi, ct.sunShadowMatrix.value = ue.state.sunShadowMatrix, ct.sunShadowCascade.value = ue.state.sunShadowCascade, ct.directionalShadowMatrix.value = ue.state.directionalShadowMatrix, ct.spotLightMatrix.value = ue.state.spotLightMatrix, ct.spotLightMap.value = ue.state.spotLightMap, ct.pointShadowMatrix.value = ue.state.pointShadowMatrix), he.numLightProbeGrids = If(T.state.lightProbeGridArray), he.currentProgram = Gt, he.uniformsList = null, Gt;
      }
      function Rs(O, ee, ve, he, ue) {
        let Xe = Qe.get(O), ot = Xe.currentProgram.id + "," + he + "," + ue, je = Xe.programVariants.get(ot);
        return je === void 0 ? (je = qo(O, ee, ve), Xe.programVariants.set(ot, je)) : (Xe.currentProgram = je, Xe.uniformsList = null, Xe.outputColorSpace = he, Xe.toneMapping = ue), je;
      }
      function Pf(O) {
        if (O.uniformsList === null) {
          let ee = O.currentProgram.getUniforms();
          O.uniformsList = Ol.seqWithValue(ee.seq, O.uniforms);
        }
        return O.uniformsList;
      }
      function Ia(O, ee) {
        let ve = Qe.get(O);
        ve.outputColorSpace = ee.outputColorSpace, ve.batching = ee.batching, ve.batchingColor = ee.batchingColor, ve.instancing = ee.instancing, ve.instancingColor = ee.instancingColor, ve.instancingMorph = ee.instancingMorph, ve.skinning = ee.skinning, ve.morphTargets = ee.morphTargets, ve.morphNormals = ee.morphNormals, ve.morphColors = ee.morphColors, ve.morphTargetsCount = ee.morphTargetsCount, ve.numClippingPlanes = ee.numClippingPlanes, ve.numIntersection = ee.numClipIntersection, ve.vertexAlphas = ee.vertexAlphas, ve.vertexTangents = ee.vertexTangents, ve.toneMapping = ee.toneMapping;
      }
      function J0(O, ee, ve, he, ue) {
        ee.isScene !== true && (ee = pi), yt.resetTextureUnits();
        let Xe = ee.fog, ot = he.isMeshStandardMaterial || he.isMeshLambertMaterial || he.isMeshPhongMaterial ? ee.environment : null, je = Y === null ? P.outputColorSpace : Y.isXRRenderTarget === true ? Y.texture.colorSpace : Kt.workingColorSpace, _e = he.isMeshStandardMaterial || he.isMeshLambertMaterial && !he.envMap || he.isMeshPhongMaterial && !he.envMap, dt = Z.get(he.envMap || ot, _e), kt = he.vertexColors === true && !!ve.attributes.color && ve.attributes.color.itemSize === 4, Gt = !!ve.attributes.tangent && (!!he.normalMap || he.anisotropy > 0), ct = !!ve.morphAttributes.position, Xt = !!ve.morphAttributes.normal, qi = !!ve.morphAttributes.color, bi = xr;
        he.toneMapped && (Y === null || Y.isXRRenderTarget === true) && (bi = P.toneMapping);
        let Ai = ve.morphAttributes.position || ve.morphAttributes.normal || ve.morphAttributes.color, kn = Ai !== void 0 ? Ai.length : 0, M = Qe.get(he), E = T.state.lights;
        if (oe === true && (st === true || O !== se)) {
          let fe = O === se && he.id === X;
          ke.setState(he, O, fe);
        }
        let C = false, R = false;
        he.version === M.__version ? M.needsLights && M.lightsStateVersion !== E.state.version || ue.isBatchedMesh && M.batching === false || !ue.isBatchedMesh && M.batching === true || ue.isBatchedMesh && M.batchingColor === true && ue._colorsTexture === null || ue.isBatchedMesh && M.batchingColor === false && ue._colorsTexture !== null || ue.isInstancedMesh && M.instancing === false || !ue.isInstancedMesh && M.instancing === true || ue.isSkinnedMesh && M.skinning === false || !ue.isSkinnedMesh && M.skinning === true || ue.isInstancedMesh && M.instancingColor === true && ue.instanceColor === null || ue.isInstancedMesh && M.instancingColor === false && ue.instanceColor !== null || ue.isInstancedMesh && M.instancingMorph === true && ue.morphTexture === null || ue.isInstancedMesh && M.instancingMorph === false && ue.morphTexture !== null || M.envMap !== dt || he.fog === true && M.fog !== Xe || M.numClippingPlanes !== void 0 && (M.numClippingPlanes !== ke.numPlanes || M.numIntersection !== ke.numIntersection) || M.vertexAlphas !== kt || M.vertexTangents !== Gt || M.morphTargets !== ct || M.morphNormals !== Xt || M.morphColors !== qi || M.morphTargetsCount !== kn || M.numLightProbeGrids !== If(T.state.lightProbeGridArray) ? C = true : (M.outputColorSpace !== je || M.toneMapping !== bi) && (R = true) : (C = true, M.__version = he.version);
        let N = M.currentProgram;
        (C === true || R === true) && (N = R === true ? Rs(he, ee, ue, je, bi) : qo(he, ee, ue), L && he.isNodeMaterial && L.onUpdateProgram(he, N, M));
        let W = false, G = false, V = false, J = N.getUniforms(), j = M.uniforms;
        if (Ne.useProgram(N.program) && (W = true, G = true, V = true), he.id !== X && (X = he.id, G = true), W || se !== O) {
          Ne.buffers.depth.getReversed() && O.reversedDepth !== true && (O._reversedDepth = true, O.updateProjectionMatrix()), J.setValue(Q, "projectionMatrix", O.projectionMatrix), J.setValue(Q, "viewMatrix", O.matrixWorldInverse);
          let Ue = J.map.cameraPosition;
          Ue !== void 0 && Ue.setValue(Q, Qt.setFromMatrixPosition(O.matrixWorld)), Lt.logarithmicDepthBuffer && J.setValue(Q, "logDepthBufFC", 2 / (Math.log(O.far + 1) / Math.LN2)), (he.isMeshPhongMaterial || he.isMeshToonMaterial || he.isMeshLambertMaterial || he.isMeshBasicMaterial || he.isMeshStandardMaterial || he.isShaderMaterial) && J.setValue(Q, "isOrthographic", O.isOrthographicCamera === true), se !== O && (se = O, G = true, V = true);
        }
        if (M.needsLights && (E.state.sunShadowMap.length > 0 && J.setValue(Q, "sunShadowMap", E.state.sunShadowMap, yt), E.state.directionalShadowMap.length > 0 && J.setValue(Q, "directionalShadowMap", E.state.directionalShadowMap, yt), E.state.spotShadowMap.length > 0 && J.setValue(Q, "spotShadowMap", E.state.spotShadowMap, yt), E.state.pointShadowMap.length > 0 && J.setValue(Q, "pointShadowMap", E.state.pointShadowMap, yt)), ue.isSkinnedMesh) {
          J.setOptional(Q, ue, "bindMatrix"), J.setOptional(Q, ue, "bindMatrixInverse");
          let fe = ue.skeleton;
          fe && (fe.boneTexture === null && fe.computeBoneTexture(), J.setValue(Q, "boneTexture", fe.boneTexture, yt));
        }
        ue.isBatchedMesh && (J.setOptional(Q, ue, "batchingTexture"), J.setValue(Q, "batchingTexture", ue._matricesTexture, yt), J.setOptional(Q, ue, "batchingIdTexture"), J.setValue(Q, "batchingIdTexture", ue._indirectTexture, yt), J.setOptional(Q, ue, "batchingColorTexture"), ue._colorsTexture !== null && J.setValue(Q, "batchingColorTexture", ue._colorsTexture, yt));
        let ae = ve.morphAttributes;
        if ((ae.position !== void 0 || ae.normal !== void 0 || ae.color !== void 0) && Re.update(ue, ve, N), (G || M.receiveShadow !== ue.receiveShadow) && (M.receiveShadow = ue.receiveShadow, J.setValue(Q, "receiveShadow", ue.receiveShadow)), (he.isMeshStandardMaterial || he.isMeshLambertMaterial || he.isMeshPhongMaterial) && he.envMap === null && ee.environment !== null && (j.envMapIntensity.value = ee.environmentIntensity), j.dfgLUT !== void 0 && (j.dfgLUT.value = Z4()), G) {
          if (J.setValue(Q, "toneMappingExposure", P.toneMappingExposure), M.needsLights && or(j, V), Xe && he.fog === true && Ge.refreshFogUniforms(j, Xe), Ge.refreshMaterialUniforms(j, he, Ae, me, T.state.transmissionRenderTarget[O.id]), M.needsLights && M.numLightProbeGrids > 0) {
            let fe = y, Ue = 0;
            for (let rt of T.state.lightProbeGridArray) rt.texture !== null && (fe.textures[Ue] = rt.texture, fe.min[Ue] = rt.boundingBox.min, fe.max[Ue] = rt.boundingBox.max, fe.resolution[Ue] = rt.resolution, Ue++);
            for (let rt in fe) fe[rt].length = Ue;
            j.probesSH.value = fe.textures, j.probesMin.value = fe.min, j.probesMax.value = fe.max, j.probesResolution.value = fe.resolution;
          }
          Ol.upload(Q, Pf(M), j, yt);
        }
        if (he.isShaderMaterial && he.uniformsNeedUpdate === true && (Ol.upload(Q, Pf(M), j, yt), he.uniformsNeedUpdate = false), he.isSpriteMaterial && J.setValue(Q, "center", ue.center), J.setValue(Q, "modelViewMatrix", ue.modelViewMatrix), J.setValue(Q, "normalMatrix", ue.normalMatrix), J.setValue(Q, "modelMatrix", ue.matrixWorld), he.uniformsGroups !== void 0) {
          let fe = he.uniformsGroups;
          for (let Ue = 0, rt = fe.length; Ue < rt; Ue++) {
            let ii = fe[Ue];
            mt.update(ii, N), mt.bind(ii, N);
          }
        }
        return N;
      }
      function or(O, ee) {
        O.ambientLightColor.needsUpdate = ee, O.lightProbe.needsUpdate = ee, O.sunLights.needsUpdate = ee, O.sunLightShadows.needsUpdate = ee, O.directionalLights.needsUpdate = ee, O.directionalLightShadows.needsUpdate = ee, O.pointLights.needsUpdate = ee, O.pointLightShadows.needsUpdate = ee, O.spotLights.needsUpdate = ee, O.spotLightShadows.needsUpdate = ee, O.rectAreaLights.needsUpdate = ee, O.hemisphereLights.needsUpdate = ee;
      }
      function Jl(O) {
        return O.isMeshLambertMaterial || O.isMeshToonMaterial || O.isMeshPhongMaterial || O.isMeshStandardMaterial || O.isShadowMaterial || O.isShaderMaterial && O.lights === true;
      }
      this.getActiveCubeFace = function() {
        return H;
      }, this.getActiveMipmapLevel = function() {
        return q;
      }, this.getRenderTarget = function() {
        return Y;
      }, this.setRenderTargetTextures = function(O, ee, ve) {
        let he = Qe.get(O);
        he.__autoAllocateDepthBuffer = O.resolveDepthBuffer === false, he.__autoAllocateDepthBuffer === false && (he.__useRenderToTexture = false), Qe.get(O.texture).__webglTexture = ee, Qe.get(O.depthTexture).__webglTexture = he.__autoAllocateDepthBuffer ? void 0 : ve, he.__hasExternalTextures = true;
      }, this.setRenderTargetFramebuffer = function(O, ee) {
        let ve = Qe.get(O);
        ve.__webglFramebuffer = ee, ve.__useDefaultFramebuffer = ee === void 0;
      }, this.setRenderTarget = function(O, ee = 0, ve = 0) {
        Y = O, H = ee, q = ve;
        let he = null, ue = false, Xe = false;
        if (O) {
          let je = Qe.get(O);
          if (je.__useDefaultFramebuffer !== void 0) {
            Ne.bindFramebuffer(Q.FRAMEBUFFER, je.__webglFramebuffer), le.copy(O.viewport), ye.copy(O.scissor), Pe = O.scissorTest, Ne.viewport(le), Ne.scissor(ye), Ne.setScissorTest(Pe), X = -1;
            return;
          } else if (je.__webglFramebuffer === void 0) yt.setupRenderTarget(O);
          else if (je.__hasExternalTextures) yt.rebindTextures(O, Qe.get(O.texture).__webglTexture, Qe.get(O.depthTexture).__webglTexture);
          else if (O.depthBuffer) {
            let kt = O.depthTexture;
            if (je.__boundDepthTexture !== kt) {
              if (kt !== null && Qe.has(kt) && (O.width !== kt.image.width || O.height !== kt.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
              yt.setupDepthRenderbuffer(O);
            }
          }
          let _e = O.texture;
          (_e.isData3DTexture || _e.isDataArrayTexture || _e.isCompressedArrayTexture) && (Xe = true);
          let dt = Qe.get(O).__webglFramebuffer;
          O.isWebGLCubeRenderTarget ? (Array.isArray(dt[ee]) ? he = dt[ee][ve] : he = dt[ee], ue = true) : O.samples > 0 && yt.useMultisampledRTT(O) === false ? he = Qe.get(O).__webglMultisampledFramebuffer : Array.isArray(dt) ? he = dt[ve] : he = dt, le.copy(O.viewport), ye.copy(O.scissor), Pe = O.scissorTest;
        } else le.copy(pe).multiplyScalar(Ae).floor(), ye.copy(pt).multiplyScalar(Ae).floor(), Pe = nt;
        if (ve !== 0 && (he = F), Ne.bindFramebuffer(Q.FRAMEBUFFER, he) && Ne.drawBuffers(O, he), Ne.viewport(le), Ne.scissor(ye), Ne.setScissorTest(Pe), ue) {
          let je = Qe.get(O.texture);
          Q.framebufferTexture2D(Q.FRAMEBUFFER, Q.COLOR_ATTACHMENT0, Q.TEXTURE_CUBE_MAP_POSITIVE_X + ee, je.__webglTexture, ve);
        } else if (Xe) {
          let je = ee;
          for (let _e = 0; _e < O.textures.length; _e++) {
            let dt = Qe.get(O.textures[_e]);
            Q.framebufferTextureLayer(Q.FRAMEBUFFER, Q.COLOR_ATTACHMENT0 + _e, dt.__webglTexture, ve, je);
          }
        } else if (O !== null && ve !== 0) {
          let je = Qe.get(O.texture);
          Q.framebufferTexture2D(Q.FRAMEBUFFER, Q.COLOR_ATTACHMENT0, Q.TEXTURE_2D, je.__webglTexture, ve);
        }
        X = -1;
      };
      function Pa(O) {
        let ee = Qe.get(O);
        return (ee.__readFormat !== O.format || ee.__readType !== O.type) && (ee.__readFormat = O.format, ee.__readType = O.type, ee.__formatReadable = Lt.textureFormatReadable(O.format), ee.__typeReadable = Lt.textureTypeReadable(O.type)), ee;
      }
      this.readRenderTargetPixels = function(O, ee, ve, he, ue, Xe, ot, je = 0) {
        if (!(O && O.isWebGLRenderTarget)) {
          wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          return;
        }
        let _e = Qe.get(O).__webglFramebuffer;
        if (O.isWebGLCubeRenderTarget && ot !== void 0 && (_e = _e[ot], Array.isArray(_e) && (_e = _e[0])), _e) {
          Ne.bindFramebuffer(Q.FRAMEBUFFER, _e);
          try {
            let dt = O.textures[je], kt = dt.format, Gt = dt.type;
            O.textures.length > 1 && Q.readBuffer(Q.COLOR_ATTACHMENT0 + je);
            let ct = Pa(dt);
            if (ct.__formatReadable === false) {
              wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
              return;
            }
            if (ct.__typeReadable === false) {
              wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
              return;
            }
            ee >= 0 && ee <= O.width - he && ve >= 0 && ve <= O.height - ue && Q.readPixels(ee, ve, he, ue, He.convert(kt), He.convert(Gt), Xe);
          } finally {
            let dt = Y !== null ? Qe.get(Y).__webglFramebuffer : null;
            Ne.bindFramebuffer(Q.FRAMEBUFFER, dt);
          }
        }
      }, this.readRenderTargetPixelsAsync = async function(O, ee, ve, he, ue, Xe, ot, je = 0) {
        if (!(O && O.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        let _e = Qe.get(O).__webglFramebuffer;
        if (O.isWebGLCubeRenderTarget && ot !== void 0 && (_e = _e[ot], Array.isArray(_e) && (_e = _e[0])), _e) if (ee >= 0 && ee <= O.width - he && ve >= 0 && ve <= O.height - ue) {
          Ne.bindFramebuffer(Q.FRAMEBUFFER, _e);
          let dt = O.textures[je], kt = dt.format, Gt = dt.type;
          O.textures.length > 1 && Q.readBuffer(Q.COLOR_ATTACHMENT0 + je);
          let ct = Pa(dt);
          if (ct.__formatReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (ct.__typeReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          let Xt = Q.createBuffer();
          Q.bindBuffer(Q.PIXEL_PACK_BUFFER, Xt), Q.bufferData(Q.PIXEL_PACK_BUFFER, Xe.byteLength, Q.STREAM_READ), Q.readPixels(ee, ve, he, ue, He.convert(kt), He.convert(Gt), 0), Q.bindBuffer(Q.PIXEL_PACK_BUFFER, null);
          let qi = Y !== null ? Qe.get(Y).__webglFramebuffer : null;
          Ne.bindFramebuffer(Q.FRAMEBUFFER, qi);
          let bi = Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return Q.flush(), await dx(Q, bi, 4), Q.bindBuffer(Q.PIXEL_PACK_BUFFER, Xt), Q.getBufferSubData(Q.PIXEL_PACK_BUFFER, 0, Xe), Q.bindBuffer(Q.PIXEL_PACK_BUFFER, null), Q.deleteBuffer(Xt), Q.deleteSync(bi), Xe;
        } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }, this.copyFramebufferToTexture = function(O, ee = null, ve = 0) {
        let he = Math.pow(2, -ve), ue = Math.floor(O.image.width * he), Xe = Math.floor(O.image.height * he), ot = ee !== null ? ee.x : 0, je = ee !== null ? ee.y : 0;
        yt.setTexture2D(O, 0), Q.copyTexSubImage2D(Q.TEXTURE_2D, ve, 0, 0, ot, je, ue, Xe), Ne.unbindTexture();
      }, this.copyTextureToTexture = function(O, ee, ve = null, he = null, ue = 0, Xe = 0) {
        let ot, je, _e, dt, kt, Gt, ct, Xt, qi, bi = O.isCompressedTexture ? O.mipmaps[Xe] : O.image;
        if (ve !== null) ot = ve.max.x - ve.min.x, je = ve.max.y - ve.min.y, _e = ve.isBox3 ? ve.max.z - ve.min.z : 1, dt = ve.min.x, kt = ve.min.y, Gt = ve.isBox3 ? ve.min.z : 0;
        else {
          let J = Math.pow(2, -ue);
          ot = Math.floor(bi.width * J), je = Math.floor(bi.height * J), O.isDataArrayTexture ? _e = bi.depth : O.isData3DTexture ? _e = Math.floor(bi.depth * J) : _e = 1, dt = 0, kt = 0, Gt = 0;
        }
        he !== null ? (ct = he.x, Xt = he.y, qi = he.z) : (ct = 0, Xt = 0, qi = 0);
        let Ai = He.convert(ee.format), kn = He.convert(ee.type), M;
        ee.isData3DTexture ? (yt.setTexture3D(ee, 0), M = Q.TEXTURE_3D) : ee.isDataArrayTexture || ee.isCompressedArrayTexture ? (yt.setTexture2DArray(ee, 0), M = Q.TEXTURE_2D_ARRAY) : (yt.setTexture2D(ee, 0), M = Q.TEXTURE_2D), Ne.activeTexture(Q.TEXTURE0), Ne.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL, ee.flipY), Ne.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL, ee.premultiplyAlpha), Ne.pixelStorei(Q.UNPACK_ALIGNMENT, ee.unpackAlignment);
        let E = Ne.getParameter(Q.UNPACK_ROW_LENGTH), C = Ne.getParameter(Q.UNPACK_IMAGE_HEIGHT), R = Ne.getParameter(Q.UNPACK_SKIP_PIXELS), N = Ne.getParameter(Q.UNPACK_SKIP_ROWS), W = Ne.getParameter(Q.UNPACK_SKIP_IMAGES);
        Ne.pixelStorei(Q.UNPACK_ROW_LENGTH, bi.width), Ne.pixelStorei(Q.UNPACK_IMAGE_HEIGHT, bi.height), Ne.pixelStorei(Q.UNPACK_SKIP_PIXELS, dt), Ne.pixelStorei(Q.UNPACK_SKIP_ROWS, kt), Ne.pixelStorei(Q.UNPACK_SKIP_IMAGES, Gt);
        let G = O.isDataArrayTexture || O.isData3DTexture, V = ee.isDataArrayTexture || ee.isData3DTexture;
        if (O.isDepthTexture) {
          let J = Qe.get(O), j = Qe.get(ee), ae = Qe.get(J.__renderTarget), fe = Qe.get(j.__renderTarget);
          Ne.bindFramebuffer(Q.READ_FRAMEBUFFER, ae.__webglFramebuffer), Ne.bindFramebuffer(Q.DRAW_FRAMEBUFFER, fe.__webglFramebuffer);
          for (let Ue = 0; Ue < _e; Ue++) G && (Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER, Q.COLOR_ATTACHMENT0, Qe.get(O).__webglTexture, ue, Gt + Ue), Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER, Q.COLOR_ATTACHMENT0, Qe.get(ee).__webglTexture, Xe, qi + Ue)), Q.blitFramebuffer(dt, kt, dt + ot, kt + je, ct, Xt, ct + ot, Xt + je, Q.DEPTH_BUFFER_BIT, Q.NEAREST);
          Ne.bindFramebuffer(Q.READ_FRAMEBUFFER, null), Ne.bindFramebuffer(Q.DRAW_FRAMEBUFFER, null);
        } else if (ue !== 0 || O.isRenderTargetTexture || Qe.has(O)) {
          let J = Qe.get(O), j = Qe.get(ee);
          Ne.bindFramebuffer(Q.READ_FRAMEBUFFER, D), Ne.bindFramebuffer(Q.DRAW_FRAMEBUFFER, U);
          for (let ae = 0; ae < _e; ae++) G ? Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER, Q.COLOR_ATTACHMENT0, J.__webglTexture, ue, Gt + ae) : Q.framebufferTexture2D(Q.READ_FRAMEBUFFER, Q.COLOR_ATTACHMENT0, Q.TEXTURE_2D, J.__webglTexture, ue), V ? Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER, Q.COLOR_ATTACHMENT0, j.__webglTexture, Xe, qi + ae) : Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER, Q.COLOR_ATTACHMENT0, Q.TEXTURE_2D, j.__webglTexture, Xe), ue !== 0 ? Q.blitFramebuffer(dt, kt, dt + ot, kt + je, ct, Xt, ct + ot, Xt + je, Q.COLOR_BUFFER_BIT, Q.NEAREST) : V ? Q.copyTexSubImage3D(M, Xe, ct, Xt, qi + ae, dt, kt, ot, je) : Q.copyTexSubImage2D(M, Xe, ct, Xt, dt, kt, ot, je);
          Ne.bindFramebuffer(Q.READ_FRAMEBUFFER, null), Ne.bindFramebuffer(Q.DRAW_FRAMEBUFFER, null);
        } else V ? O.isDataTexture || O.isData3DTexture ? Q.texSubImage3D(M, Xe, ct, Xt, qi, ot, je, _e, Ai, kn, bi.data) : ee.isCompressedArrayTexture ? Q.compressedTexSubImage3D(M, Xe, ct, Xt, qi, ot, je, _e, Ai, bi.data) : Q.texSubImage3D(M, Xe, ct, Xt, qi, ot, je, _e, Ai, kn, bi) : O.isDataTexture ? Q.texSubImage2D(Q.TEXTURE_2D, Xe, ct, Xt, ot, je, Ai, kn, bi.data) : O.isCompressedTexture ? Q.compressedTexSubImage2D(Q.TEXTURE_2D, Xe, ct, Xt, bi.width, bi.height, Ai, bi.data) : Q.texSubImage2D(Q.TEXTURE_2D, Xe, ct, Xt, ot, je, Ai, kn, bi);
        Ne.pixelStorei(Q.UNPACK_ROW_LENGTH, E), Ne.pixelStorei(Q.UNPACK_IMAGE_HEIGHT, C), Ne.pixelStorei(Q.UNPACK_SKIP_PIXELS, R), Ne.pixelStorei(Q.UNPACK_SKIP_ROWS, N), Ne.pixelStorei(Q.UNPACK_SKIP_IMAGES, W), Xe === 0 && ee.generateMipmaps === true && ee.mipmapsAutoUpdate === true && Q.generateMipmap(M), Ne.unbindTexture();
      }, this.initRenderTarget = function(O) {
        Qe.get(O).__webglFramebuffer === void 0 && yt.setupRenderTarget(O);
      }, this.initTexture = function(O) {
        O.isCubeTexture ? yt.setTextureCube(O, 0) : O.isData3DTexture ? yt.setTexture3D(O, 0) : O.isDataArrayTexture || O.isCompressedArrayTexture ? yt.setTexture2DArray(O, 0) : yt.setTexture2D(O, 0), Ne.unbindTexture();
      }, this.resetState = function() {
        H = 0, q = 0, Y = null, Ne.reset(), We.reset();
      }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
    }
    get coordinateSystem() {
      return Ds;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(e) {
      this._outputColorSpace = e;
      let t = this.getContext();
      t.drawingBufferColorSpace = Kt._getDrawingBufferColorSpace(e), t.unpackColorSpace = Kt._getUnpackColorSpace();
    }
  };
  // The material of the troops is made in 03z-clarity.js.
  var xm = /* @__PURE__ */ new Map(), e3 = /* @__PURE__ */ new WeakMap(), t3 = /* @__PURE__ */ new Map(), i3 = /* @__PURE__ */ new Map(), l0 = /* @__PURE__ */ new WeakMap(), ut = Math.PI, eo = 2 * ut, xe = [-1, 1], X4 = [1.5, 5.6, 6.9, 4], Ke = 4344923, tt = 9743293, hi = 14739943, Kn = 2235428, Te = 15249220, Ii = 16770976, xi = 9852458, bt = 16772042, ft = 6435873, oi = 3482663, ui = 9654573, ki = 12880467, j4 = /* @__PURE__ */ new Set([Ke, tt, hi, Te, xi]), zo = new ie(), r0 = new ie();
  function s0(i) {
    return xm.has(i) || xm.set(i, new et(i)), xm.get(i);
  }
  var vr = class {
    constructor() {
      this.vertices = [], this.colors = [], this.normals = [], this.frame = new St();
    }
    point(e, t, n) {
      return new ie(e, t, n).applyMatrix4(this.frame);
    }
    tri(e, t, n, s) {
      zo.subVectors(n, t).cross(r0.subVectors(s, t)).normalize(), this.vertices.push(t.x, t.y, t.z, n.x, n.y, n.z, s.x, s.y, s.z);
      const finish=this.cvMetal&&this.missileAt==null?this.cvMetal.get(e):undefined
      let { r, g: o, b: a } = s0(finish??e), c = finish!=null||j4.has(e)||e===forgeBlue||e===forgeIron||e===forgeEdge||e===forgeGold||e===cvSteel ? 1 : 0, d = Math.min(t.y, n.y, s.y), u = Math.min(0.016, 0.16 / Math.max(1, Math.max(t.y, n.y, s.y) - d));
      this.base ??= [];
      for (let l of [t, n, s]) this.base.push(r, o, a, c, (l.y - d) * u, zo.x, zo.y, zo.z);
    }
    bake() {
      let B = this.base || [], N = B.length / 8, V = this.vertices, G = /* @__PURE__ */ new Map(), q = (v) => Math.round(V[v * 3] * 40) + "," + Math.round(V[v * 3 + 1] * 40) + "," + Math.round(V[v * 3 + 2] * 40);
      for (let v = 0; v < N; v++) {
        let k = q(v), g = G.get(k);
        g ? g.push(v) : G.set(k, [v]);
      }
      let C = new Array(N * 3), M = new Array(N * 3);
      for (let v = 0; v < N; v++) {
        let b = v * 8, x = B[b + 5], y = B[b + 6], z = B[b + 7], sx2 = 0, sy2 = 0, sz = 0;
        for (let w of G.get(q(v))) {
          let c7 = w * 8, X = B[c7 + 5], Y = B[c7 + 6], Z = B[c7 + 7];
          x * X + y * Y + z * Z > 0.42 && (sx2 += X, sy2 += Y, sz += Z);
        }
        let L = Math.hypot(sx2, sy2, sz) || 1;
        sx2 /= L, sy2 /= L, sz /= L, L || (sx2 = x, sy2 = y, sz = z);
        let [r, o, a, m, hh2] = [B[b], B[b + 1], B[b + 2], B[b + 3], B[b + 4]], f = 0.93 + sy2 * 0.13, c = m ? Math.pow(Math.max(0, sx2 * 0.63 + sz * 0.69 + sy2 * 0.35), 8) : 0, h = f + hh2;
        if(this.noInk){
          // Keep bright dyes, with contact shade along lower edges of each band.
          const tone=(m?.81:.86)+.16*sy2+hh2*1.22, scale=m?79:104;
          C[v*3]=Math.min(255,Math.round(255*tone*r));
          C[v*3+1]=Math.min(255,Math.round(255*tone*o));
          C[v*3+2]=Math.min(255,Math.round(255*(tone+.045)*a));
          M[v*3]=Math.round(sx2*scale);M[v*3+1]=Math.round(sy2*scale);M[v*3+2]=Math.round(sz*scale);
          continue
        }
        C[v * 3] = Math.min(255, Math.round(255 * (h * r + c * 0.23))), C[v * 3 + 1] = Math.min(255, Math.round(255 * (h * o + c * 0.21))), C[v * 3 + 2] = Math.min(255, Math.round(255 * ((h + 0.03) * a + c * 0.18))), M[v * 3] = Math.round(sx2 * 127), M[v * 3 + 1] = Math.round(sy2 * 127), M[v * 3 + 2] = Math.round(sz * 127);
      }
      this.colors = C, this.normals = M;
      if (this.noInk || !N) return;
      let O = /* @__PURE__ */ new Map();
      for (let [k, g] of G) {
        let sx2 = 0, sy2 = 0, sz = 0;
        for (let w of g) {
          let c = w * 8;
          sx2 += B[c + 5], sy2 += B[c + 6], sz += B[c + 7];
        }
        let L = Math.hypot(sx2, sy2, sz);
        O.set(k, L > 1e-6 ? [sx2 / L, sy2 / L, sz / L] : [0, 0, 0]);
      }
      let T = this.ink ?? 1.15, cut = [...new Set([0, this.splitAt, this.missileAt, N].filter((v) => v != null))].sort((a, b) => a - b), nv2 = [], nc2 = [], nm2 = [], map = /* @__PURE__ */ new Map();
      for (let j = 0; j + 1 < cut.length; j++) {
        let a = cut[j], b = cut[j + 1];
        map.set(a, nv2.length / 3);
        for (let v = a; v < b; v++) nv2.push(V[v * 3], V[v * 3 + 1], V[v * 3 + 2]), nc2.push(C[v * 3], C[v * 3 + 1], C[v * 3 + 2]), nm2.push(M[v * 3], M[v * 3 + 1], M[v * 3 + 2]);
        for (let v = a; v + 2 < b; v += 3) for (let w of [v, v + 2, v + 1]) {
          let o = O.get(q(w));
          nv2.push(V[w * 3] + o[0] * T, V[w * 3 + 1] + o[1] * T, V[w * 3 + 2] + o[2] * T), nc2.push(24, 19, 17), nm2.push(-Math.round(o[0] * 127), -Math.round(o[1] * 127), -Math.round(o[2] * 127));
        }
      }
      map.set(N, nv2.length / 3);
      this.splitAt != null && (this.splitAt = map.get(this.splitAt));
      this.missileAt != null && (this.missileAt = map.get(this.missileAt));
      this.vertices = nv2, this.colors = nc2, this.normals = nm2;
    }
    scale(e, t, n, s) {
      let r = this.frame;
      this.frame = r.clone().scale(new ie(e, t, n)), s(), this.frame = r;
    }
    at(e, t, n, s, r, o, a) {
      let f = this.frame;
      this.frame = f.clone().multiply(new St().makeRotationFromEuler(new Ei(s, r, o, "YXZ")).setPosition(e, t, n)), a(), this.frame = f;
    }
    panel(e, t, n = 0, s = 0) {
      let r = e3.get(t);
      if (!r) {
        let f = t.map(([c, d]) => new Pt(c, d));
        r = { reverse: Rl.isClockWise(f), triangles: Rl.triangulateShape(f, []) }, e3.set(t, r);
      }
      let o = t.map(([f, c]) => this.point(f, c, n));
      for (let [f, c, d] of r.triangles) this.tri(e, o[f], o[c], o[d]);
      if (!s) return;
      let a = t.map(([f, c]) => this.point(f, c, n - s));
      for (let [f, c, d] of r.triangles) this.tri(e, a[f], a[d], a[c]);
      for (let f = 0; f < o.length; f++) {
        let c = (f + 1) % o.length, d = r.reverse ? c : f, u = r.reverse ? f : c;
        this.tri(e, o[d], a[d], a[u]), this.tri(e, o[d], a[u], o[u]);
      }
    }
    shape(e, t, n, s, r, o = 8) {
      if(this.small){
        if(o>4)o=r.length===2?4:r.length===3&&!r[0][1]?4:o>=12?8:6
      }else if(this.noInk && o>=6 && o<12 && r.length>=3){
        let width=0
        for(const row of r)width=Math.max(width,row[1])
        if(width>=5 && r[0][1] && r.at(-1)[1])o=Math.min(12,o+(width>=13?4:2))
      }
      let a;
      for (let [c, d, u = d, l = e, h = 0, p = 0] of r) {
        let A = [];
        for (let m = 0; m < o; m++) {
          let x = (m + 0.5) * eo / o;
          A.push(this.point(t + p + d * Math.sin(x), n + c, s + h + u * Math.cos(x)));
        }
        if (a) for (let m = 0; m < o; m++) {
          let x = (m + 1) % o;
          a[m].distanceToSquared(a[x]) > 1e-6 && this.tri(l, a[m], a[x], A[x]), (d || u) && this.tri(l, a[m], A[x], A[m]);
        }
        else if (d || u) for (let m = 2; m < o; m++) this.tri(e, A[0], A[m], A[m - 1]);
        a = A;
      }
      let f = r.at(-1);
      if (f[1]) for (let c = 2; c < o; c++) this.tri(f[3] ?? e, a[0], a[c - 1], a[c]);
    }
    box(e, t, n, s, r, o, a) {
      this.shape(e, t, n, s, [[-o / 2, r / Math.SQRT2, a / Math.SQRT2], [o / 2, r / Math.SQRT2, a / Math.SQRT2]], 4);
    }
    rod(e, t, n, s, r = s, o = 6) {
      let a = new ie(...n).sub(new ie(...t)), f = a.length(), c = this.frame;
      this.frame = c.clone().multiply(new St().makeRotationFromQuaternion(new Cn().setFromUnitVectors(new ie(0, 1, 0), a.normalize())).setPosition(...t)), this.shape(e, 0, 0, 0, [[0, s], [f, r]], o), this.frame = c;
    }
    gem(e, t, n, s, r, o = r, a = r, f = 6) {
      this.shape(e, t, n, s, [[-o, 0], [0, r, a], [o, 0]], f);
    }
    geometry() {
      this.bake();
      let e = new li();
      return e.setAttribute("position", new qt(this.vertices, 3)), e.setAttribute("color", new Xr(this.colors, 3, true)), e.setAttribute("normal", new Ar(this.normals, 3, true)), this.splitAt && (e.userData.splitAt = this.splitAt), this.missileAt && (e.userData.missileAt = this.missileAt), e.computeBoundingSphere(), e;
    }
    mesh(e, t, n = 0, s = 0, r = 0) {
      return Hl(e, t, this.geometry(), n, s, r);
    }
  };