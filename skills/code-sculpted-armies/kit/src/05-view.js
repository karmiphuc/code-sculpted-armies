  var so = /* @__PURE__ */ new Map(), Bm = /* @__PURE__ */ new Map(), X3 = { value: 0 };
  function M6() {
    let e = new Uint8Array(16384), t = 401, n = () => (t = 1664525 * t + 1013904223 >>> 0) / 4294967296 - 0.5, s = (c, d) => {
      let u = Array.from({ length: c * d }, n), l = (h, p) => u[p % d * c + h % c];
      return (h, p) => {
        let A = h * c / 128, m = p * d / 128, x = Math.floor(A), b = Math.floor(m), w = (y) => l(x, y) * (1 - A + x) + l(x + 1, y) * (A - x);
        return w(b) * (1 - m + b) + w(b + 1) * (m - b);
      };
    }, r = s(6, 7), o = s(31, 72), a = s(13, 31);
    for (let c = 0; c < 128; c++) for (let d = 0; d < 128; d++) {
      let u = 143 + 106 * r(d, c) + 79 * o(d, c) + 73 * a(d, c) + 60 * n();
      e[c * 128 + d] = Math.min(255, Math.max(0, u));
    }
    let f = new ns(e, 128, 128, No);
    return f.wrapS = f.wrapT = Io, f.generateMipmaps = true, f.minFilter = Ss, f.magFilter = Ji, f.needsUpdate = true, f;
  }
  var w6 = M6();
  function b0(i, e = 0) {
    let t = i + "/" + e;
    if (Bm.has(t)) return Bm.get(t);
    let n = new Ms({ vertexColors: true, side: pn });
    return n.onBeforeCompile = (s) => {
      s.uniforms.bannerTime = X3, s.uniforms.scorch = { value: e / 3 }, s.uniforms.dye = { value: new et(i) }, s.uniforms.wash = { value: w6 }, s.vertexShader = `attribute vec4 flutter; uniform float bannerTime; uniform vec3 dye; varying vec2 grain;
` + s.vertexShader.replace("#include <begin_vertex>", `
        #include <begin_vertex>
        vColor.rgb *= vColor.rgb*2.0*mix(vec3(1.0), dye, flutter.w);
        vec3 planes=abs(normal);
        grain=(planes.y>max(planes.x,planes.z)?position.xz:vec2(planes.x>planes.z?position.z:position.x,position.y))*0.74;
        if (flutter.z > 0.0) {
          float gust = sin(bannerTime*3.65 - flutter.z*9.0 + modelMatrix[3].x + 0.6*modelMatrix[3].z);
          transformed.xz += flutter.xy*gust*0.15;
          transformed.y += flutter.z*0.042*gust;
        }
      `), s.fragmentShader = `uniform sampler2D wash; uniform float scorch; varying vec2 grain;
` + s.fragmentShader.replace("#include <color_fragment>", `
        #include <color_fragment>
        float fleck = texture2D(wash, grain).r;
        diffuseColor.rgb *= mix(vec3(0.48,0.46,0.48),vec3(1.35,1.3,1.23),fleck);
        if (scorch > 0.0) {
          float soot = texture2D(wash, grain * 0.28).r + 0.28*(fleck-0.5);
          float edge = 0.31 + scorch*0.36;
          float burn = 1.0 - smoothstep(edge-0.09,edge+0.09,soot);
          diffuseColor.rgb *= mix(vec3(1.),vec3(0.24,0.18,0.17),burn*(0.68+0.32*scorch));
        }
      `);
    }, Bm.set(t, n), n;
  }
  var Mt = Math.PI / 2, di = 2 * Math.PI, be = [-1, 1], lt = 15049786, jt = 16766839, Li = 16773061, Di = 4804696, Ci = 3155242, kr = 16760402, Lm = 16741929, Yt = 10775356, no = 11817529, S6 = { japan: { plaster: 16775655, timber: 2695978, wood: 7360580, rock: 6579562, stone: 12105388, trim: 13157550, tiles: [5326915, 4539986, 3291204, 2371136] }, france: { plaster: 16772821, timber: 6503474, wood: 10910038, rock: 9667701, stone: 15721161, trim: 14988650, tiles: [6908033, 5268110, 3164289, 2176362] }, spain: { plaster: 16772042, timber: 7222822, wood: 11361847, rock: 12028252, stone: 14989947, trim: 16767902, tiles: [11953466, 14377002, 13519139, 13189409] }, rome: { plaster: 16768684, timber: 7549484, wood: 11229502, rock: 9982268, stone: 15648146, trim: 14919757, tiles: [8928568, 10171942, 8923171, 7808038] } };
  function Zl(i, e, t = 1, n = "#2871c4", s = 0, r = 0, o = "", civicKeep = false) { i=twBooks.any?.[i]?i:Me[i]?.lcModel||i;if(Me[i]?.wk)return wkModel(i,e,n);
    let a = i === "house" ? twBooks[e]?.twins ? s < 6 ? s : (Math.imul(s, 0x9e3779b1) >>> 16) % 6 : s % 3 : (i === "wall" || i === "palisade") && s % 5 === 0 ? 1 : 0, c = i === "wall" || i === "palisade" || i === "gate" ? r & 1023 | r >> 4 & 15 : 0, d = [i, e, t, a, c].join("/")+(civicKeep?"/civicKeep":"");
    so.has(d) || so.set(d, twMake(i, e, t, a, c, civicKeep, d));
    let u = so.get(d).clone();
    if (i === "tower" && (o === "bombard" || o === "arrows") || i === "keep" && (o === "ballista" || o === "catapult")) {
      let l = ["crown", e, o].join("/");
      so.has(l) || so.set(l, twMake(o, e, 3, 0, 0, false, l));
      let h = so.get(l).children[0].clone();
      h.name = "crown", h.position.set(0, i === "tower" ? 3.6 : 4.25, i === "tower" ? 0 : -0.63), u.add(h), u.userData.height = Math.max(u.userData.height, h.position.y + h.geometry.boundingBox.max.y);
    }
    u.userData.dye = n, u.userData.scorch = 0;
    for (let l of u.children) l.material = twPaint(n), l.userData.tw && (l.raycast = twRay);
    return u;
  }
  function j3(i, e = "#bc8338", t = 0) {
    let n = ["borough", i, t].join("/");
    so.has(n) || so.set(n, twMake("borough", "vale", 2, t, 0, false, n, i));
    let s = so.get(n).clone();
    for (const l of s.children) l.material = twPaint(e), l.userData.tw && (l.raycast = twRay);
    return s;
  }
  function y0(i, e, t = false, n = 0, s = 1) {
    X3.value = e;
    let r = s < 0.28 ? 3 : s < 0.55 ? 2 : s < 0.9 ? 1 : 0;
    if (i.userData.scorch !== r && i.userData.dye != null) {
      i.userData.scorch = r;
      let u = twPaint(i.userData.dye, r);
      for (let l of i.children) l.material = u;
    }
    i.userData.near !== twNear && !i.userData.cut && (i.userData.near = twNear, twShow(i));
    let o = i.children[1];
    if (o?.name === "crown" && (o.rotation.y = n), o?.name === "sails" && (o.rotation.z = 0.55 + e * 0.53), o?.name !== "grille") return;
    let a = i.userData;
    t && (a.admitUntil = e + 0.48);
    let f = a.admitUntil > e, c = Math.max(0, e - (a.at ?? e - 1));
    a.at = e;
    let d = a.lift ?? 0;
    a.lift = f ? Math.min(1, d + c * 3.5) : Math.max(0, d - c * 1.65), o.scale.y = 1 - 0.98 * a.lift, o.position.y = 2.13 * (1 - o.scale.y), o.visible = a.lift < 1;
  }
  function Dm(i, e, t, n, s, r, civicKeep = false) {
    let o = new et(1, 1, 1);
    o.dyed = true;
    let a = t === 1, f = t >= 3, c = t === 4, d = { hall: 1.5, house: 1.5, mill: 1.5, farm: 4 / 3, market: 4 / 3, camp: 1.5, mine: 1.5, smith: 1.5, barracks: 4 / 3, range: 4 / 3, stable: 4 / 3, abbey: 4 / 3, workshop: 4 / 3, tower: 1.5, keep: 5 / 3 }[i] || 1, u = i === "tower" ? 3.6 / 2.6 : i === "keep" ? 4.25 / 2.8 : i === "farm" ? 1 : i === "hall" ? 1.32 : i === "mill" ? d : d === 1 ? 1 : d * (0.837 + t * 0.045), l = e === "fjord", h = e === "jade", p = e === "dune", A = e === "japan", m = e === "france", x = e === "spain", b = e === "rome", w = S6[e], y = w?.plaster ?? (l ? 11962206 : h ? 16047799 : p ? 15384452 : 16180935), g = w?.timber ?? (l ? 5059630 : h ? 9057579 : p ? 7816499 : 5649963), T = w?.wood ?? (l ? 11368011 : h ? 12735287 : p ? 12286286 : 10907206), v = w?.rock ?? (p ? 11962468 : l ? 7698554 : 9209209), S = w?.stone ?? (p ? 16177305 : l ? 12105644 : c ? 15129283 : 13156010), I = n === 1 ? l ? 9921350 : 12681542 : n === 2 ? 14792821 : l ? 12093779 : h ? 12690525 : p ? 15449975 : 13868113, P = n === 1 && !a ? l ? 6896951 : h ? 4614238 : p ? 3449507 : f ? 5399410 : 9585198 : a ? h ? 4292194 : I : l ? f ? 9580325 : 10964012 : p ? f ? 2328455 : 5677980 : h ? f ? 2190173 : 5864802 : c ? 2706555 : f ? 4678010 : 11687479, k = w?.tiles[t - 1] ?? P, L = a ? 10643522 : c ? 14922857 : l ? 14193490 : h ? 13072700 : p ? 16768420 : 12026967, F = w?.trim ?? L, D = new zn();
    D.userData.smoke = [];
    let U = [], H = [], q = [], Y = [], X = false, se = 0, le = 0, ye = 0, Pe = 8761 + n * 97, _ = /* @__PURE__ */ new Map(), re = () => (Pe = 1664525 * Pe + 1013904223 >>> 0) / 4294967296;
    function Ce(M) {
      return M.isColor ? M : (_.has(M) || _.set(M, new et(M)), _.get(M));
    }
    function me(M, E) {
      let C = Ce(M).clone().multiplyScalar(E);
      return M.dyed && (C.dyed = true), C;
    }
    function Ae(M, E) {
      return [se + M * Math.cos(ye) + E * Math.sin(ye), le + E * Math.cos(ye) - M * Math.sin(ye)];
    }
    function ne(M, E, C, R) {
      let N = se, W = le, G = ye;
      [se, le] = Ae(M, E), ye += C, R(), se = N, le = W, ye = G;
    }
    function Oe(M, E, C) {
      for (let R = 0; R < 4; R++) {
        let N = R % 2 ? E : M;
        ne(0, 0, R * Mt, () => ne(0, (R % 2 ? M : E) / 2, 0, () => C(N, R)));
      }
    }
    function pe(M, ...E) {
      let C = Ce(M), R = U.length / 3;
      for (let [N, W, G] of E) {
        let [V, J] = Ae(N, G), j = 0.45 + 0.55 * Math.min(1, Math.max(0, W + (D.children.length ? 2 : 0)) / 0.55);
        U.push(V, W, J);
        let ae = X ? Math.min(127, Math.abs(N) * 127) : 0;
        Y.push(ae * Math.sin(ye), ae * Math.cos(ye), ae, C.dyed ? 127 : 0), q.push(C.r * j, C.g * j, C.b * j);
      }
      for (let N = 2; N < E.length; N++) H.push(R, R + N - 1, R + N);
    }
    function pt() {
      let M = new li();
      M.setAttribute("position", new qt(U, 3));
      let E = Uint8Array.from(q, (R) => Math.round(Math.sqrt(Math.min(R * 0.5, 1)) * 255));
      M.setAttribute("color", new Xr(E, 3, true)), M.setAttribute("flutter", new Ar(Y, 4, true)), M.setIndex(H), M.computeVertexNormals(), M.setAttribute("normal", new Ar(Int8Array.from(M.attributes.normal.array, (R) => Math.round(R * 127)), 3, true)), M.computeBoundingBox(), M.computeBoundingSphere();
      let C = new ci(M, b0("#2871c4"));
      return C.scale.set(d, u, d), C.castShadow = C.receiveShadow = true, U = [], H = [], q = [], Y = [], C;
    }
    function nt(M, E, C, R = 0) {
      for (let N = 0; N < M.length; N++) {
        let W = (N + 1) % M.length;
        pe(R ? me(C, 1 + R * (re() - 0.5)) : C, M[N], M[W], E[W], E[N]);
      }
    }
    function B(M, E, C, R, N, W, G, V = R, J = W) {
      let j = (Ue, rt, ii) => [[M - Ue / 2, ii, C + rt / 2], [M + Ue / 2, ii, C + rt / 2], [M + Ue / 2, ii, C - rt / 2], [M - Ue / 2, ii, C - rt / 2]], ae = j(R, W, E - N / 2), fe = j(V, J, E + N / 2);
      nt(ae, fe, G), pe(G, ...fe), pe(G, ...ae.reverse());
    }
    function de(M, E, C, R, N = C) {
      let W = new ie(...E).sub(new ie(...M)).normalize(), G = new ie(Math.abs(W.z) > 0.98 ? 1 : 0, 0, 1).cross(W).normalize(), V = W.clone().cross(G).multiplyScalar(N / 2);
      G.multiplyScalar(C / 2);
      let J = (fe) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([Ue, rt]) => new ie(...fe).addScaledVector(G, Ue).addScaledVector(V, rt).toArray()), j = J(M), ae = J(E);
      nt(j, ae, R), pe(R, ...ae), pe(R, ...j.reverse());
    }
    function oe(M, E, C, R, N, W, G = R, V = 10) {
      let J = (fe, Ue) => Array.from({ length: V }, (rt, ii) => [M + Ue * Math.sin((ii + 0.5) * di / V), fe, C + Ue * Math.cos((ii + 0.5) * di / V)]), j = J(E - N / 2, R), ae = J(E + N / 2, G);
      if (G) nt(j, ae, W, 0.13), pe(W, ...ae);
      else for (let fe = 0; fe < V; fe++) pe(W, j[fe], j[(fe + 1) % V], [M, E + N / 2, C]);
      pe(W, ...j.reverse());
    }
    function st(M, E, C, R, N, W = 12) {
      pe(N, ...Array.from({ length: W }, (G, V) => [M + R * Math.sin(V * di / W), E + R * Math.cos(V * di / W), C]));
    }
    function gt(M, E, C, R, N = o, W = false) {
      let G = (J, j, ae) => W ? [M + R * J, E + ae * (i === "keep" ? 0.11 : 1), C - R * j] : [M + R * J, E + R * j, C + ae], V = (J, j, ae, fe = 0, Ue = 0) => pe(ae, ...Array.from({ length: 16 }, (rt, ii) => G(fe + J * Math.cos(ii * di / 16), Ue + J * Math.sin(ii * di / 16), j)));
      if (V(1, 0, lt), V(0.88, 8e-3, N), A) {
        for (let J = 0; J < 3; J++) V(0.304, 0.016, jt, Math.sin(J * di / 3) * 0.399, Math.cos(J * di / 3) * 0.399);
        return;
      }
      if (m) {
        pe(jt, G(0, 0.805, 0.018), G(0.179, 0.34, 0.018), G(0, -0.72, 0.018), G(-0.179, 0.34, 0.018));
        for (let J of be) {
          let j = (ae, fe) => G(ae * J, fe, 0.016);
          pe(jt, j(0.058, -0.198), j(0.244, 0.212), j(0.464, 0.327), j(0.65, 0.177), j(0.351, 0.089)), pe(jt, j(0.464, 0.327), j(0.65, 0.177), j(0.531, -0.122), j(0.412, 0.132)), pe(jt, j(0.083, -0.183), j(0.395, -0.479), j(0.189, -0.471));
        }
        pe(Li, G(-0.35, -0.243, 0.02), G(0.35, -0.243, 0.02), G(0.35, -0.103, 0.02), G(-0.35, -0.103, 0.02));
        return;
      }
      if (x) {
        for (let J of [-1, 0, 1]) {
          let j = J * 0.391, ae = J ? 0.35 : 0.637;
          pe(jt, G(j - 0.139, -0.46, 0.016), G(j + 0.139, -0.46, 0.016), G(j + 0.139, ae, 0.016), G(j - 0.139, ae, 0.016));
        }
        pe(jt, G(-0.53, -0.46, 0.018), G(0.53, -0.46, 0.018), G(0.53, 0.089, 0.018), G(-0.53, 0.089, 0.018)), pe(N, G(-0.132, -0.469, 0.02), G(0.132, -0.469, 0.02), G(0.132, -0.181, 0.02), G(0, -0.086, 0.02), G(-0.132, -0.181, 0.02));
        return;
      }
      if (b) {
        for (let J of be) {
          let j = (ae, fe) => G(ae * J, fe, 0.016);
          pe(jt, j(0, -0.314), j(0, 0.159), j(0.166, 0.541), j(0.373, 0.511), j(0.166, 0.352));
          for (let ae = 0; ae < 3; ae++) {
            let fe = 0.377 - ae * 0.222, Ue = 0.729 - ae * 0.055;
            pe(jt, j(0.093, 0.134 - ae * 0.125), j(Ue, fe), j(Ue - 0.061, fe - 0.168), j(0.074, -0.283));
          }
          pe(jt, j(0, -0.136), j(0.356, -0.553), j(0, -0.678));
        }
        V(0.164, 0.021, Li);
        return;
      }
      if (p) {
        V(0.613, 0.015, jt), V(0.529, 0.02, N, 0.219, 0.141), pe(Li, G(0.4, 0.21, 0.025), G(0.55, 0.012, 0.025), G(0.4, -0.17, 0.025), G(0.26, 0.012, 0.025));
        return;
      }
      if (l) {
        let J = (j, ae, fe, Ue) => pe(jt, G(j - 0.081, ae, 0.016), G(j + 0.081, ae, 0.016), G(fe + 0.081, Ue, 0.016), G(fe - 0.081, Ue, 0.016));
        J(0, -0.758, 0, 0.758);
        for (let j of be) J(0, 0.681, j * 0.478, 0.126), J(j * 0.478, 0.126, 0, -0.331);
        return;
      }
      if (h) {
        for (let J of be) pe(jt, G(0, -0.47, 0.015), G(0.56 * J, -0.191, 0.015), G(0.694 * J, 0.362, 0.015), G(0.218 * J, 0.115, 0.015)), pe(jt, G(0.12 * J, -0.525, 0.015), G(0.578 * J, -0.444, 0.015), G(0.734 * J, -0.211, 0.015));
        pe(Li, G(0, -0.442, 0.02), G(0.261, 0.104, 0.02), G(0, 0.712, 0.02), G(-0.261, 0.104, 0.02));
        return;
      }
      for (let J = 0; J < 8; J++) {
        let j = J * di / 8, ae = (fe, Ue) => G(fe * Math.sin(Ue), fe * Math.cos(Ue), 0.015);
        pe(jt, ae(0.82, j), ae(0.32, j - 0.4), ae(0.32, j + 0.4));
      }
      V(0.36, 0.02, Li);
    }
    function Qt(M, E, C, R, N = 0.52, W = 1) {
      ne(M, C, N, () => {
        B(0, E + R * 0.5, 0, 0.031, R, 0.031, g), oe(0, E + R, 0, 0.051, 0.11, jt, 0, 6), X = true;
        let G = (V, J) => [-R * 0.308 * V * W, E + R * (0.94 - 0.46 * J + 0.04 * Math.sin(V * 2)), 0.058 * Math.sin(V * 2)];
        for (let V = 0; V < 3; V++) pe(me(o, 1.1 - V * 0.1), G(V, 0), G(V + 1, 0), G(V + 1, V === 2 ? 0.5 : 1), G(V, 1)), pe(jt, G(V, 0), G(V + 1, 0), G(V + 1, 0.09), G(V, 0.09));
        gt(-R * 0.29 * W, E + R * 0.73, 0.064, R * 0.157), X = false;
      });
    }
    function Ft(M, E, C, R, N) {
      B(M, E, C, R * 1.28, 0.043, 0.055, lt);
      for (let [W, G] of [[1, lt], [0.89, o]]) {
        let V = R * W / 2, J = E - N * W, j = C + 0.01 / W * 5;
        pe(G, [M - V, E, j], [M + V, E, j], [M + V, J + 0.12 * N, j], [M, J, j], [M - V, J + 0.12 * N, j]);
      }
      gt(M, E - 0.33 * N, C + 0.065, R * 0.34);
    }
    function pi(M, E, C, R, N, W) {
      let G = R / 2, V = E + N - G, J = [[M - G, E, C], [M + G, E, C]];
      for (let j = 0; j <= 8; j++) J.push([M + G * Math.cos(j * Math.PI / 8), V + G * Math.sin(j * Math.PI / 8), C]);
      pe(W, ...J);
    }
    function xt(M, E, C, R, N = R * 0.52, W = kr) {
      if (A || h) {
        B(M, E + R / 2, C + 0.018, N + 0.056, R + 0.052, 0.042, g), B(M, E + R / 2, C + 0.042, N, R, 0.011, A && W === kr ? 16772542 : W), B(M, E + R / 2, C + 0.051, 0.022, R, 0.016, g);
        for (let G of [0.33, 0.67]) B(M, E + R * G, C + 0.051, N, 0.015, 0.017, g);
        return;
      }
      if (a && R > 0.26) {
        B(M, E + R * 0.42, C + 0.023, N + 0.075, R * 0.86, 0.052, g), B(M, E + R * 0.44, C + 0.054, N, R * 0.69, 0.018, Ci), B(M, E + R * 0.51, C + 0.067, N * 0.67, R * 0.304, 0.012, me(W, 0.64)), B(M, E + R * 0.44, C + 0.076, 0.026, R * 0.72, 0.026, Yt), B(M, E + R * 0.018, C + 0.062, N + 0.134, 0.052, 0.122, T);
        return;
      }
      pi(M, E, C + 8e-3, N + 0.083, R + 0.046, g), pi(M, E, C + 0.013, N, R, Ci), pi(M, E + 0.026, C + 0.017, N * 0.78, R - 0.065, W), B(M, E + R * 0.44, C + 0.023, 0.022, R * 0.87, 0.023, g), B(M, E + R * 0.55, C + 0.025, N, 0.02, 0.023, g), B(M, E, C + 0.031, N + 0.117, 0.048, 0.106, F);
    }
    function si(M, E, C, R, N) {
      if (A || h) {
        B(M, E + N * 0.5, C + 0.017, R + 0.142, N + 0.042, 0.069, g), B(M, E + N, C + 0.044, R + 0.236, 0.101, 0.109, h ? lt : g);
        for (let W of be) {
          B(M + W * R * 0.251, E + N * 0.49, C + 0.053, R * 0.462, N * 0.908, 0.041, h ? 12464160 : T);
          for (let G of [0.158, 0.782]) B(M + W * R * 0.251, E + N * G, C + 0.077, R * 0.463, 0.036, 0.017, g);
          st(M + W * 0.069, E + N * 0.47, C + 0.081, 0.042, jt, 8);
        }
        B(M, E + 0.025, C + 0.083, R + 0.17, 0.053, 0.21, S);
        return;
      }
      pi(M, E, C + 0.012, R + 0.18, N + 0.09, g), pi(M, E, C + 0.02, R + 0.085, N + 0.04, F), pi(M, E, C + 0.027, R, N, Ci), pi(M, E, C + 0.033, R * 0.9, N - 0.048, Yt);
      for (let W = -3; W <= 3; W++) {
        let G = N - 0.08 - R * (W * W) * 0.014;
        B(M + W * R * 0.116, E + G / 2, C + 0.041, 0.014, G, 0.014, g);
      }
      for (let W of be) {
        for (let G of [0.19, 0.6]) B(M + W * R * 0.267, E + N * G, C + 0.047, R * 0.34, 0.04, 0.024, Di);
        st(M + W * 0.063, E + N * 0.41, C + 0.064, 0.035, lt, 8);
      }
      B(M, E + 0.025, C + 0.083, R + 0.17, 0.053, 0.21, S);
    }
    function Q(M, E, C, R = 0.27) {
      B(M, E - 0.45, C, R, 0.9, R, v);
      for (let G of [0, 1, 2]) B(M, E - 0.08 - G * 0.124, C, R + 0.04, G === 0 ? 0.094 : 0.034, R + 0.04, S);
      B(M, E, C, R * 0.75, 0.019, R * 0.75, Ci);
      let [N, W] = Ae(M, C);
      D.userData.smoke.push([N, E, W]);
    }
    function zt(M, E, C = 1, R = 0) {
      let N = 0.149 * C;
      oe(M, R + 0.09 * C, E, N, 0.18 * C, Yt, N * 1.13, 9), oe(M, R + 0.27 * C, E, N * 1.13, 0.18 * C, T, N, 9);
      for (let W of [0.06, 0.285, 0.355]) oe(M, R + W * C, E, N * (W > 0.3 ? 1.04 : 1.12), 0.03 * C, Di, void 0, 9);
      oe(M, R + 0.368 * C, E, N * 0.89, 0.013 * C, F, void 0, 9);
    }
    function Ot(M, E, C = 0.32, R = 0) {
      ne(M, E, 0.17, () => {
        B(0, R + C * 0.5, 0, C, C, C, Yt), Oe(C, C, () => {
          B(0, R + C * 0.94, 0, C, 0.046, 0.047, F), de([-C * 0.43, R + 0.025, 0.02], [C * 0.43, R + C - 0.025, 0.02], 0.042, T);
        });
      });
    }
    function Lt(M, E, C, R = 0, N = 0.42) {
      ne(M, E, R, () => {
        if (f && i !== "farm") {
          let G = Math.ceil(C / 0.27);
          B(0, N * 0.38, 0, C, 0.71 * N, 0.116, v);
          for (let V = 0; V < G; V++) B(C * ((V + 0.5) / G - 0.5), 0.78 * N, 0, C / G - 0.01, 0.18 * N, 0.161, me(S, 0.79 + re() * 0.33));
          for (let V of be) B(C * 0.466 * V, N * 0.5, 0, 0.137, N, 0.155, S), B(C * 0.466 * V, N, 0, 0.162, 0.054, 0.168, c ? lt : v);
          return;
        }
        for (let G of [0.32, 0.75]) B(0, N * G, 0, C, 0.056, 0.048, T);
        let W = Math.ceil(C / 0.66);
        for (let G = 0; G <= W; G++) B(-C / 2 + C * G / W, N * 0.5, 0, 0.08, N, 0.078, g, 0.055, 0.061);
      });
    }
    function Ne(M, E, C = 0.19) {
      if (a && !p) {
        B(0, C * 0.46, 0, M + 0.074, C * 0.94, E + 0.074, me(v, 0.74), M, E), B(0, C, 0, M + 0.108, 0.081, E + 0.108, g), Oe(M, E, (R) => {
          for (let N = 0; N < Math.floor(R / 0.32); N++) {
            let W = -R * 0.5 + 0.17 + N * 0.32;
            B(W, 0.42 * C, 0.021, 0.267 + re() * 0.048, C * 0.63, 0.103, me(v, 0.92 + re() * 0.62), 0.204, 0.087);
          }
        });
        return;
      }
      B(0, C * 0.5, 0, M + 0.07, C, E + 0.07, v, M, E), Oe(M, E, (R) => {
        let N = Math.ceil(R / 0.33);
        for (let W = 0; W < N; W++) B(-R * 0.5 + R * (W + 0.5) / N, C * 0.54, 8e-3, R / N - 0.012, C * 0.83, 0.045, me(S, 0.67 + 0.34 * re()));
      }), B(0, C, 0, M + 0.077, 0.057, E + 0.077, S);
    }
    function Gi(M, E, C, R = 0) {
      let N = Math.max(2, Math.ceil(C / 0.173)), W = C / N, G = Math.ceil(M / 0.33);
      for (let V = 0; V < N; V++) {
        let J = E + (V + 1) * W - 9e-3, j = E + V * W + 2e-3, ae = -M / 2;
        for (let fe = 1; fe <= G + V % 2; fe++) {
          let Ue = Math.min(M / 2, M * ((fe - V % 2 * 0.5) / G - 0.5)), rt = me(b && V % 3 !== 0 ? no : S, 0.74 + re() * 0.374);
          pe(rt, [ae + 5e-3, j, R], [Ue - 5e-3, j, R], [Ue - 5e-3, J, R], [ae + 5e-3, J, R]), pe(me(rt, 1.186), [ae + 5e-3, J - 0.011, R + 1e-3], [Ue - 5e-3, J - 0.011, R + 1e-3], [Ue - 5e-3, J, R + 1e-3], [ae + 5e-3, J, R + 1e-3]), ae = Ue;
        }
      }
    }
    function Qe(M, E, C, R, N = 3, W = false) {
      if (!W && (A || h || x)) {
        B(0, C + R / 2, 0, M, R, E, y), B(0, C + 0.053, 0, M + 0.096, 0.106, E + 0.096, f ? S : g), B(0, C + R - 0.05, 0, M + 0.121, 0.103, E + 0.121, g), Oe(M, E, (G) => {
          let V = Math.max(1, Math.round(N * G / Math.max(M, E)));
          if (x) {
            B(-G / 2, C + R * 0.5, 0, 0.151, R, 0.151, S), R > 0.715 && O(G, C + R - 0.04, V, 0.043);
            return;
          }
          for (let J = 0; J < V; J++) {
            let j = G * (J / V - 0.5);
            B(j, C + R * 0.5, 0, 0.099, R, 0.095, g), h && (B(j, C + R - 0.138, 0.043, 0.179, 0.073, 0.141, lt), B(j, C + R - 0.066, 0.055, 0.246, 0.081, 0.204, T));
          }
        }), (x || h) && B(0, C + R - 0.023, 0, M + 0.128, 0.064, E + 0.128, x ? 2316673 : lt);
        return;
      }
      W || B(0, C + R / 2, 0, M, R, E, f ? v : a && !p ? g : y);
      for (let G of [0.042, R - 0.056]) (!W || G > 0.1) && B(0, C + G, 0, M + 0.102, 0.091, E + 0.102, g);
      Oe(M, E, (G) => {
        let V = Math.max(1, Math.round(N * G / Math.max(M, E))), J = G / V;
        if (!W && a && !p) {
          let j = Math.ceil(R / 0.114);
          for (let ae = 0; ae < j; ae++) {
            let fe = C + ae * R / j + 4e-3, Ue = C + (ae + 1) * R / j - 5e-3, rt = me(l ? T : Yt, 0.787 + 0.408 * re());
            pe(rt, [-G / 2, fe, 3e-3], [G / 2, fe, 3e-3], [G / 2, Ue, 3e-3], [-G / 2, Ue, 3e-3]);
          }
        }
        !W && f && Gi(G, C, R, 3e-3);
        for (let j = 0; j <= V; j++) {
          let ae = -G * 0.5 + j * J;
          if (f && !W) {
            if (j === 0 || j === V) {
              B(ae, C + R / 2, 0, 0.116, R, 0.137, S);
              for (let fe = 0; fe < R / 0.28 - 1; fe++) B(ae, C + 0.118 + fe * 0.28, 0, 0.153, 0.134, 0.157, me(S, 0.906));
            }
            continue;
          }
          if (B(ae, C + R / 2, 0, 0.082, R, 0.087, g), j < V && J > 0.38) for (let fe of be) {
            let Ue = ae + J * (fe + 1) / 2;
            de([Ue, C + R * 0.59, 7e-3], [Ue - fe * Math.min(J * 0.43, R * 0.28), C + R - 0.069, 7e-3], 0.057, g);
          }
        }
      }), B(0, C + R - 0.084, 0, M + 0.108, f ? 0.069 : 0.035, E + 0.108, c ? lt : f ? S : F), c && R > 0.59 && Oe(M, E, (G) => {
        let V = Math.ceil(G / 0.183);
        for (let J = 0; J < V; J++) B(-G * 0.5 + G * (J + 0.5) / V, C + R - 0.185, 0.027, 0.073, 0.142, 0.117, S, 0.102, 0.124);
      });
    }
    function yt(M, E, C, R, N, W = k) {
      let G = 0, V = 0.94;
      for (let [J, j] of [[1, 0.2], [0.92, 0.46], [0.71, 0.67], [0.33, 0.86], [0.018, 1]]) oe(M, E + N * (j + G) / 2, C, V * R, (j - G) * N, W, J * R, 16), G = j, V = J;
      oe(M, E + 0.027, C, R * 1.015, 0.082, lt, void 0, 16), oe(M, E + N + 0.056, C, 0.061, 0.147, jt, 0, 8);
    }
    function Z(M, E, C) {
      let R = E > 0.48 ? 12 : 8, N = M + C * 0.449;
      oe(0, M + C * 0.224, 0, E * 0.901, C * 0.45, no, void 0, R), oe(0, M + C * 0.049, 0, E * 0.966, C * 0.106, S, void 0, R);
      for (let G = 0; G < R; G++) ne(0, 0, G * di / R, () => {
        let V = E * 0.902 * Math.cos(Math.PI / R);
        pi(0, M + 0.094 * C, V + 2e-3, E * 0.299, C * 0.294, y), pi(0, M + 0.108 * C, V + 5e-3, E * 0.161, C * 0.218, Ci);
      });
      oe(0, N - C * 0.028, 0, E, C * 0.061, o, void 0, R);
      let W = (G, V) => [E * Math.sin(G * di / R) * Math.cos(V), N + C * 0.55 * Math.sin(V), E * Math.cos(G * di / R) * Math.cos(V)];
      for (let G = 0; G < R; G++) {
        let V = me(E > 0.46 ? 16234290 : 14254136, G % 2 ? 0.84 : 1.02);
        for (let J = 0; J < 4; J++) {
          let j = Mt * J / 4, ae = Mt * (J + 1) / 4;
          J === 3 ? pe(V, W(G, j), W(G + 1, j), W(G, ae)) : pe(V, W(G, j), W(G + 1, j), W(G + 1, ae), W(G, ae)), E > 0.46 && de(W(G, j), W(G, ae), E * 0.035, jt);
        }
      }
      oe(0, M + C, 0, 0.123 * E, 0.125 * C, lt, 0.042 * E, 8);
    }
    function z(M, E, C) {
      let R = E * 0.737, N = E * 0.656, W = M + C * 0.41;
      B(0, M, 0, E * 2, E * 0.105, E * 2, g), B(0, M + C * 0.177, 0, E * 2, C * 0.36, E * 2, k, R * 2, N * 2), B(0, W - C * 0.049, 0, R * 2, C * 0.135, N * 2, y);
      for (let G of be) {
        let V = N * G;
        pe(y, [-R, W, V], [R, W, V], [0, M + C, V]), B(0, W, V, R * 2, C * 0.072, E * 0.065, g), E > 0.44 && ne(0, V, G === 1 ? 0 : Math.PI, () => gt(0, W + C * 0.222, 0.027, C * 0.164)), pe(k, [G * R * 1.09, W, -N * 1.17], [G * R * 1.09, W, N * 1.17], [0, M + C, N * 1.17], [0, M + C, -N * 1.17]);
        for (let J of be) de([G * R * 1.11, W, J * N * 1.17], [0, M + C, J * N * 1.17], E * 0.091, y), de([G * E, M, J * E], [G * R, W, J * N], E * 0.053, 6910075);
        E > 0.42 && de([0, M + C, G * E * 0.652], [0, M + C * 1.127, G * E * 0.846], E * 0.064, lt);
      }
      B(0, M + C, 0, E * 0.147, E * 0.111, E * 1.63, k);
    }
    function ce(M, E, C, R = k, N = 8) {
      if (p) return yt(0, M, 0, E, C * 0.82, R);
      if (b) return Z(M, E, C);
      if (A && i !== "mill") return z(M, N === 4 ? E * 0.812 : E * 0.916, C);
      if (m && (N = 10, i !== "mill" && (oe(0, M, 0, E * 0.9, C * 0.156, o, E, N), oe(0, M + C * 0.066, 0, E * 1.049, C * 0.115, k, E * 0.774, N), E *= 0.816)), x && i !== "mill") {
        let G = E * (N === 4 ? 1.487 : 1.68);
        B(0, M + C * 0.178, 0, G * 0.808, C * 0.367, G * 0.808, y), B(0, M + C * 0.258, 0, G * 0.823, C * 0.147, G * 0.823, o), B(0, M + C * 0.367, 0, G, C * 0.078, G, F), B(0, M + C * 0.693, 0, G * 1.028, C * 0.604, G * 1.028, R, G * 0.211, G * 0.211);
        for (let V of be) for (let J of be) de([V * G * 0.519, M + C * 0.383, J * G * 0.519], [V * G * 0.098, M + C, J * G * 0.098], G * 0.058, 16751452);
        oe(0, M + C, 0, G * 0.141, C * 0.189, lt, 0, 6);
        return;
      }
      oe(0, M, 0, E, 0.097, g, void 0, N), oe(0, M + 0.055, 0, E * 1.025, 0.045, F, void 0, N);
      let W = h ? 3 : Math.max(3, Math.ceil(C / 0.164));
      for (let G = 0; G < W; G++) {
        let V = 1 - G / W, J = 1 - (G + 1) / W;
        oe(0, M + 0.061 + C * (G + 0.5) / W, 0, E * (V + (G && h ? 0.19 : 0.036)), C / W, me(R, 0.89 + 0.29 * re()), E * J, N);
      }
      oe(0, M + C + 0.057, 0, 0.046, 0.145, jt, 0.022, 7);
    }
    function Fe(M, E, C, R, N = false) {
      let W = M * 0.5 + 0.139, G = E * 0.5 + 0.124, V = R * (l ? 1.096 : h ? 0.852 : 1), J = N ? Math.max(0.064, G - W * 0.611) : G;
      if (!N) for (let ae of be) {
        let fe = ae * E * 0.5;
        pe(p ? y : Yt, [-W, C, fe], [W, C, fe], [0, C + V, fe]), B(0, C + V * 0.43, fe, 0.063, V * 0.86, 0.078, g);
        for (let Ue of be) de([M * Ue * 0.346, C, fe], [0, C + 0.72 * V, fe], 0.044, g);
        B(0, C, fe, M + 0.054, 0.101, 0.084, g);
      }
      function j(ae, fe, Ue, rt, ii) {
        let Fi = ($i, It, Pn = 0) => [$i * (ae + (fe - ae) * It), C + It * V + 0.048 * Math.sin(It * Math.PI) + (h ? 0.131 : l ? 0.073 : 0.033) * $i * $i * (1 - It) + Pn, Ue - It * rt], Ni = Math.max(5, Math.ceil(2 * ae / 0.087)), _i = Math.max(2, Math.ceil(Math.hypot(W, V) / 0.411));
        for (let $i = 0; $i < _i; $i++) {
          let It = $i / _i, Pn = ($i + 1) / _i;
          for (let oo = 0; oo < Ni; oo++) {
            let yi = 2 * oo / Ni - 1, vi = 2 * (oo + 1) / Ni - 1, en = Fi(yi, It, 0.048), Bn = Fi(vi, It, 0.048), Yo = me(I, 0.807 + re() * 0.43 + 0.06 * It);
            fe === 0 && Pn === 1 ? pe(Yo, en, Bn, Fi(0, Pn)) : pe(Yo, en, Bn, Fi(vi, Pn), Fi(yi, Pn));
            let Ba = 0.051 + re() * 0.069;
            if (pe(me(Yo, 0.52), en, Bn, Fi(vi, It, 0.048 - Ba), Fi(yi, It, 0.048 - Ba)), fe !== 0 || Pn !== 1) {
              let ar = yi + (vi - yi) * re() * 0.58, ao = It + (Pn - It) * (0.32 + re() * 0.58);
              pe(me(Yo, re() > 0.5 ? 1.37 : 0.69), Fi(ar, It, 0.052), Fi(ar + 0.021 / ae, It, 0.052), Fi(ar, ao, 0.054 * (Pn - ao) / (Pn - It) + 1e-3));
            }
          }
        }
        let Zo = h || l ? 5 : 3;
        for (let $i = 0; $i < Zo; $i++) {
          let It = -1 + 2 * $i / Zo, Pn = It + 2 / Zo;
          de(Fi(It, 0, -0.072), Fi(Pn, 0, -0.072), 0.082, g), R > 0.453 && de(Fi(It, 0.154, 0.058), Fi(Pn, 0.154, 0.058), 0.028, 8413500);
        }
        if (!ii) for (let $i of be) de(Fi($i, 0, 0.05), Fi($i, 0.53, 0.042), 0.067, g), de(Fi($i, 0.53, 0.042), Fi($i, 1, 0.026), 0.067, g);
      }
      for (let ae of be) ne(0, 0, ae * Mt, () => j(G, J, W, W, false)), N && ne(0, 0, ae === 1 ? 0 : Math.PI, () => j(W, 0, G, G - J, true));
      if (B(0, C + V + 0.011, 0, 0.115, 0.088, J * 2 + 0.173, g), R > 0.475) {
        for (let ae of be) if (B(0, C + V + 0.017, ae * J * 0.74, 0.139, 0.109, 0.081, o), l || h) for (let fe of be) de([fe * 0.117, C + V - 0.099, ae * J], [-fe * 0.12, C + V + 0.183, ae * (J + 0.083)], 0.059, T);
      }
    }
    function ge(M, E, C, R, N = k, W = h, G = i !== "hall") {
      if (a && !w && !h && (!p || N !== k)) return Fe(M, E, C, R, W);
      if (p && N === k) {
        if (B(0, C, 0, M + 0.15, 0.107, E + 0.15, g), B(0, C + 0.085, 0, M + 0.19, 0.094, E + 0.19, S), B(0, C + 0.132, 0, M - 0.08, 0.03, E - 0.08, v), Oe(M, E, (Ni) => {
          B(0, C + 0.155, 0, Ni + 0.09, 0.115, 0.127, y), B(0, C + 0.21, 0, Ni + 0.127, 0.032, 0.145, Li);
          for (let _i of be) B(_i * Ni * 0.42, C + 0.207, 0, 0.094, 0.205, 0.132, S);
        }), a) {
          B(0, C + 0.242, 0, M * 0.905, 0.068, E * 0.89, I);
          for (let Ni of be) B(Ni * M * 0.325, C + 0.286, 0, 0.086, 0.039, E * 0.93, o);
        } else R > 0.42 && yt(0, C + 0.18, 0, Math.min(M, E) * 0.42, R * 0.81);
        return;
      }
      let V = h ? R * 0.88 : x ? R * 0.78 : R, J = h ? 0.18 : A ? 0.158 : 0.115, j = M / 2 + J, ae = E / 2 + J, fe = W ? Math.max(0, ae - j * 0.77) : ae, Ue = Math.max(2, Math.ceil(Math.hypot(j, V) / (h ? 0.197 : 0.16))), rt = (w || h) && G && R > 0.47 && M > 0.9, ii = R > 0.54 ? 0.075 : 0.05;
      if (!W) for (let Ni of be) {
        let _i = Ni * E / 2;
        if (pe(y, [-j, C, _i], [j, C, _i], [0, C + V, _i]), B(0, C + 0.47 * V, _i, 0.064, 0.94 * V, 0.085, g), !x && !b && !A) for (let Zo of be) de([Zo * M * 0.32, C, _i], [0, C + 0.64 * V, _i], 0.052, g);
        B(0, C, _i, M + 0.097, 0.109, 0.115, g);
      }
      let Fi = (Ni, _i, Zo, $i) => {
        let It = (yi, vi, en = 0) => [yi * (Ni + (_i - Ni) * vi), C + vi * V + (h ? (0.17 * yi * yi - 0.09 * Math.sin(vi * Math.PI)) * (1 - vi) : 0) + en, Zo - vi * $i], Pn = Math.ceil(2 * Ni / (h ? 0.214 : 0.164));
        for (let yi = 0; yi < Ue; yi++) {
          let vi = yi / Ue, en = (yi + 1) / Ue, Bn = -1, Yo = x || A ? 0 : yi % 2;
          for (let Ba = 0; Ba < Pn + Yo; Ba++) {
            let ar = Math.min(1, -1 + (Ba + 1 - Yo * 0.5) * 2 / Pn), ao = 0.021 + re() * 0.019, Bf = me(rt && yi === 1 ? o : N, (0.726 + 0.47 * re() + 0.237 * vi) * (yi === 0 ? 0.78 : 1)), Lf = It(Bn, vi, ao), Df = It(ar, vi, ao);
            if (_i === 0 && en === 1 ? pe(Bf, Lf, Df, It(0, en)) : pe(Bf, Lf, Df, It(ar, en), It(Bn, en)), pe(me(N, 0.48), Lf, Df, It(ar, vi, -5e-3), It(Bn, vi, -5e-3)), (x || A) && (_i || en < 1)) {
              let DA = Bn + 0.244 * (ar - Bn);
              pe(me(Bf, 1.42), It(Bn, vi, ao + 2e-3), It(DA, vi, ao + 0.012), It(DA, en, 0.011), It(Bn, en, 2e-3));
            } else re() > 0.57 && pe(me(Bf, 1.36), Lf, Df, It((Bn + ar) * 0.5, vi + (en - vi) * 0.17, ao * 0.85));
            Bn = ar;
          }
        }
        for (let yi of be) if (!W) de(It(yi, 0, 0.011), It(yi, 1, 0.011), ii * 1.28, A ? y : F, ii);
        else if ($i === j) {
          let vi = It(yi, 0, 0.024);
          for (let en of [0.3, 0.68, 1]) {
            let Bn = It(yi, en, 0.024);
            de(vi, Bn, ii, h ? lt : F), vi = Bn;
          }
          h && de(It(yi, 0.03, 0.02), It(yi * 1.06, 0, 0.146), 0.049, jt);
        }
        let oo = h ? 4 : 1;
        for (let yi = 0; yi < oo; yi++) {
          let vi = -1 + yi * 2 / oo, en = vi + 2 / oo;
          de(It(vi, 0, -0.049), It(en, 0, -0.049), 0.106, g, 0.083), de(It(vi, 0, -0.066), It(en, 0, -0.066), 0.025, F, 0.09), c && R > 0.442 && de(It(vi, 0.141, 0.039), It(en, 0.141, 0.039), 0.027, lt);
        }
      };
      for (let Ni of be) ne(0, 0, Ni * Mt, () => Fi(ae, fe, j, j)), W && ne(0, 0, Ni === 1 ? 0 : Math.PI, () => Fi(j, 0, ae, ae - fe));
      B(0, C + V + 0.014, 0, ii * 1.45, ii * 1.2, fe * 2 + 0.08, A ? k : F);
      for (let Ni of be) if (l) for (let _i of be) de([-_i * 0.079, C + V - 0.093, Ni * fe], [_i * 0.134, C + V + 0.18, Ni * (fe + 0.091)], 0.052, lt);
      else R > 0.44 && oe(0, C + V + 0.076, Ni * fe, 0.042, 0.129, jt, 0.012, 6);
    }
    function Ge(M, E, C, R) {
      p || x || A || h || b || ne(M, C, R, () => {
        let N = E;
        B(0, N - 0.03, -0.08, 0.369, 0.32, 0.33, y), xt(0, N - 0.082, 0.086, 0.226, 0.144), ge(0.393, 0.257, N + 0.14, 0.189, k, false);
      });
    }
    function Ve(M, E, C = 0.416) {
      oe(M, C * 0.224, E, 0.191, C * 0.448, I, 0.102, 8), oe(M, C * 0.686, E, 0.101, C * 0.496, I, 0.155, 8), oe(M, C * 0.517, E, 0.13, 0.058, g, 0.128, 8);
      for (let R = 0; R < 8; R++) {
        let N = R * di / 8;
        oe(M + 0.099 * Math.sin(N), C * 0.926, E + 0.099 * Math.cos(N), 0.067, 0.079 + re() * 0.142, me(I, 1.46), 0.022, 5);
      }
    }
    function Ee() {
      ne(-0.115, -0.144, 0, () => {
        if (Ne(1.251, 1.354, 0.139), Qe(1.251, 1.354, 0.144, 0.652, 2), Oe(1.251, 1.354, (M, E) => {
          if (E === 0) si(0.166, 0.112, 0.046, 0.465, 0.65);
          else for (let C of be) xt(M * 0.249 * C, 0.316, 9e-3, 0.318, 0.178);
        }), p) ge(1.307, 1.397, 0.831, 0.842), ne(0.124, 0.721, 0, () => Rs(0.711, 0.297, 0.838, o));
        else if (ge(1.301, 1.384, 0.817, n === 1 ? 0.806 : 0.937, k, h || n === 2), !h && (!w || n !== 2) && (gt(0, 1.241, 0.755, 0.175), !w)) for (let M of be) de([M * 0.451, 0.78, 0.714], [0, 1.574, 0.714], 0.056, T);
        for (let M of be) {
          let E = M * 0.624;
          de([E * 1.283, 0.038, 0.524], [E, 0.835, 0.524], 0.077, g), de([E * 1.283, 0.038, -0.524], [E, 0.835, -0.524], 0.077, g);
        }
        Q(n === 1 ? 0.37 : -0.316, p ? 1.286 : n === 1 ? 1.55 : 1.696, -0.319, 0.187), n === 1 && !p && ne(0.11, 0.72, 0, () => Rs(0.766, 0.256, 0.846, o)), Ft(-0.468, 0.728, 0.695, 0.223, 0.365);
      }), Lt(0.907, -0.181, 1.159, Mt, 0.363), zt(0.612, 0.698, 0.934), Ve(-0.713, 0.722);
      for (let M = 0; M < 3; M++) B(0.056, 0.033, 0.636 + M * 0.131, 0.533 - M * 0.04, 0.064 - M * 0.016, 0.112, me(v, 1.3));
    }
    function ke() {
      if (a) return Ee();
      ne(-0.12, -0.16, 0, () => {
        Ne(1.31, 1.27), Qe(1.31, 1.27, 0.186, 0.856, 2), Oe(1.31, 1.27, (E, C) => {
          if (C === 0) si(0.284, 0.155, 0.046, 0.406, 0.677), xt(-0.32, 0.449, 0.046, 0.395, 0.212);
          else for (let R of be) xt(0.317 * R, 0.432, 0, 0.39, 0.206);
        });
        let M = n === 2 ? c ? 0.43 : 0 : c ? 0.64 : f ? 0.454 : 0;
        if (M && (B(0, 1.059, 0, 1.497, 0.089, 1.478, g), B(0, 1.083 + M * 0.5, 0, 1.436, M, 1.394, c ? S : y), Oe(1.436, 1.394, (E, C) => {
          for (let R of [-0.467, 0, 0.467]) xt(R, 1.137, 0, M * 0.677, 0.154), B(R - 0.232, 1.068 + M * 0.5, 0, 0.063, M, 0.061, c ? v : g), de([R - 0.228, 0.891, -0.064], [R - 0.228, 1.069, 0.067], 0.066, g);
          B(0, 1.052 + M, 0.013, E + 0.044, 0.063, 0.107, g);
        })), ge(M ? 1.482 : 1.36, M ? 1.419 : 1.32, 1.07 + M, n === 1 ? 0.818 : 0.716, k, n === 1 || h), n !== 1 ? Ge(0.567, 1.296 + M, 0.147, Mt) : p || Ge(0.08, 1.34 + M, 0.56, 0), Q(n === 2 ? 0.334 : -0.45, 1.808 + M, -0.207, 0.234), n === 1 && ne(0, 0.693, 0, () => Rs(1.13, 0.302, 1.037, o)), n === 2) {
          for (let E of [-0.57, 0.56]) B(E, 0.481, 0.884, 0.06, 0.96, 0.059, g);
          ne(0, 0.785, 0, () => ge(1.26, 0.566, 0.914, 0.262, k, true));
        }
        if (!h && !p && (!w || n !== 1) && gt(0, 1.279 + M, 0.749, 0.136), c && n === 0 && ne(0.675, -0.562, 0, () => {
          oe(0, 0.875, 0, 0.213, 1.707, S, 0.207, 8), oe(0, 1.645, 0, 0.253, 0.124, o, 0.238, 8), ce(1.739, 0.297, 0.544);
        }), (h || p || w) && Ft(-0.62, 0.971, 0.644, 0.208, 0.429), h) for (let E of be) or(E * 0.592, 1.07 + M, 0.707);
      }), zt(-0.77, 0.65, 0.88), Ot(0.641, 0.626, 0.301);
      for (let M = 0; M < 3; M++) B(0.16, 0.028, 0.66 + M * 0.124, 0.438 - M * 0.042, 0.064 - M * 8e-3, 0.114, S);
      Lt(0.883, -0.306, 0.94, Mt, 0.319);
    }
    function qe(M, E, C, R) {
      st(M, E, C, R * 1.14, g, 20), st(M, E, C + 0.012, R * 1.05, lt, 20), st(M, E, C + 0.021, R * 0.87, Li, 20);
      for (let N = 0; N < 12; N++) st(M + Math.sin(N * di / 12) * R * 0.69, E + Math.cos(N * di / 12) * R * 0.69, C + 0.025, R * 0.064, g, 4);
      for (let [N, W] of [[-0.52, 0.36], [0.36, 0.29]]) de([M, E, C + 0.032], [M + R * N, E + R * W, C + 0.032], 0.031, Ci);
      st(M, E, C + 0.054, R * 0.116, lt, 8);
    }
    function K() {
      ne(0, -0.51, Mt, () => {
        Ne(1.805, 3.172, 0.203), Qe(1.805, 3.172, 0.211, 1.035, 5), Oe(1.805, 3.172, (M, E) => {
          let C = E % 2 ? 5 : 3;
          for (let R = 0; R < C; R++) {
            let N = M * ((R + 0.5) / C - 0.5);
            E === 0 && R === 1 ? si(N, 0.174, 0.047, 0.438, 0.861) : xt(N, 0.549, 0.021, 0.453, 0.24), R > 0 && de([N - M * 0.5 / C, 0.165, 0.206], [N - M * 0.5 / C, 1.256, 0.023], 0.099, g);
          }
          if (E % 2 === 0 && !h && !p) {
            if (!w) for (let R of be) de([R * 0.718, 1.199, 0.067], [0, 2.33, 0.067], 0.077, T);
            gt(0, 1.622, 0.078, 0.249);
          }
        }), p ? (ge(1.858, 3.256, 1.241, 0.622), ne(0, -0.742, 0, () => {
          Qe(0.942, 1.026, 1.487, 0.547, 2, true), Fe(1.011, 1.113, 2.038, 0.522, true);
        })) : ge(1.858, 3.256, 1.241, 1.168);
        for (let M of be) {
          if (!h && !p && !w) for (let E of be) de([M * 0.482, 1.689, E * 1.652], [M * 0.071, 2.346, E * 1.652], 0.047, F);
          for (let E of be) ne(M * 0.805, E * 1.253, 0, () => {
            oe(0, 0.739, 0, 0.092, 1.412, g, 0.09, 7), oe(0, 1.231, 0, 0.104, 0.095, o, 0.119, 7);
          });
        }
      }), ne(0, 0.815, 0, () => {
        Ne(1.488, 1.161, 0.235), Qe(1.488, 1.161, 0.238, 1.152, 1), si(0, 0.232, 0.621, 0.746, 0.993);
        for (let M of be) {
          Ft(0.567 * M, 1.277, 0.659, 0.278, 0.714), oe(M * 0.769, 0.679, 0.685, 0.092, 1.335, g, 0.082, 8);
          for (let E of [0.191, 0.896, 1.23]) oe(M * 0.769, E, 0.685, 0.106, 0.081, E === 0.896 ? o : T, 0.105, 8);
          de([M * 0.766, 0.936, 0.678], [M * 0.483, 1.324, 0.678], 0.078, g);
        }
        if (p) ge(1.569, 1.328, 1.37, 0.524), ne(0, 0.698, 0, () => Rs(1.578, 0.301, 1.621, o)), gt(0, 1.514, 0.931, 0.172);
        else {
          if (ge(1.569, 1.328, 1.37, 1.014, k, h, true), h) for (let M of be) or(M * 0.755, 1.413, 0.806);
          gt(0, h ? 1.225 : 1.744, 0.734, 0.233);
        }
        for (let M = 0; M < 3; M++) B(0, 0.046 + M * 0.071, 0.986 - M * 0.136, 1.33 - M * 0.086, 0.09, 0.145, Yt), B(0, 0.096 + M * 0.071, 0.986 - M * 0.136, 0.513, 0.012, 0.145, o);
      }), ne(-0.857, -0.534, 0, () => {
        B(0, p ? 1.848 : 1.913, 0, 0.719, p ? 1.037 : 0.837, 0.714, p ? y : g), B(0, 2.33 - 0.08, 0, 0.828, 0.091, 0.833, o), B(0, 2.33, 0, 0.897, 0.097, 0.889, T), Qe(0.645, 0.612, 2.33, 0.644, 1, true), oe(0, 2.33 + 0.309, 0, 0.22, 0.367, lt, 0.106, 9), oe(0, 2.33 + 0.141, 0, 0.232, 0.061, jt, 0.201, 9), oe(0, 2.33 + 0.079, 0, 0.051, 0.117, Di, 0.051, 7), h ? ge(0.996, 0.983, 2.33 + 0.643, 0.581) : w ? ce(2.33 + 0.644, 0.733, m ? 1.076 : 0.678, k, 4) : Fe(0.77, 0.756, 2.33 + 0.641, 0.472, true), Qt(0, m ? 4.029 : w ? 3.636 : 3.432, 0, 0.88, 0.452);
      }), ne(0.843, -0.517, 0, () => {
        (p || h || x) && (B(0, h ? 2.039 : 1.847, 0, 0.429, h ? 0.527 : 0.916, 0.469, h ? g : y), B(0, 2.267, 0, 0.454, 0.078, 0.496, o)), B(0, 2.315, 0, 0.475, 0.238, 0.537, g), B(0, 2.423, 0, 0.409, 0.092, 0.47, Ci);
        for (let C of be) for (let R of be) B(C * 0.199, 2.539, R * 0.224, 0.049, 0.293, 0.047, T);
        w || h ? ge(0.41, 0.461, 2.672, 0.243) : Fe(0.41, 0.461, 2.672, 0.243, false);
        let [M, E] = Ae(0, 0.056);
        D.userData.smoke.push([M, 2.82, E]);
      });
      for (let M of be) Lt(M * 1.843, 0.828, 1.468, Mt, 0.394), Lt(M * 1.319, 1.827, 0.968, 0, 0.426);
      ne(-1.301, 0.372, 0, () => {
        Rs(0.889, 0.844, 1.114, o), zt(0.171, 0.604, 1.214), zt(-0.154, 0.44, 0.986), Ot(-0.243, 1.041, 0.331);
      }), ne(1.304, 1.107, -0.213, () => {
        B(0, 0.344, 0, 0.655, 0.232, 0.391, T);
        for (let M of be) fs(0, 0.233, M * 0.253, 0.222), B(M * 0.314, 0.516, 0, 0.05, 0.233, 0.409, g);
        for (let M = 0; M < 4; M++) oe((M % 2 - 0.5) * 0.263, 0.492, (Math.floor(M / 2) - 0.5) * 0.171, 0.126, 0.269, 13676922, 0.076, 7);
      }), Ve(1.568, 0.617), Ve(1.592, 1.576, 0.521);
    }
    function Re() {
      let M = 2.696 + t * 0.164;
      if (b) {
        oe(0, 2.253, 0, 0.856, 1.151, no, void 0, 12);
        for (let E of [2.42, 2.646, 2.814]) oe(0, E, 0, 0.88, 0.062, S, void 0, 12);
        Z(2.847, c ? 1.332 : f ? 1.135 : 0.977, M - 1.605), Qt(0, M + 1.225, 0, 1.01);
        return;
      }
      if (A || h) {
        let E = c ? 3 : 2;
        for (let C = 0; C < E; C++) {
          let R = 1.564 - C * 0.308, N = R * 0.862, W = 2.653 + C * (f ? 0.715 : 0.59);
          if (B(0, W - 0.438, 0, R, 0.886, N, h ? g : y), B(0, W - 0.359, 0, R + 0.061, 0.074, N + 0.057, h ? lt : g), B(0, W - 0.051, 0, R + 0.089, 0.112, N + 0.089, o), Oe(R, N, (G) => {
            for (let V of be) xt(V * G * 0.274, W - 0.304, 2e-3, 0.182, 0.124, h ? kr : Ci), B(V * G * 0.471, W - 0.227, 0.011, 0.064, 0.413, 0.056, h ? T : g);
            C === E - 1 && gt(0, W - 0.219, 0.049, 0.142);
          }), h) {
            if (ne(0, 0, Mt, () => ge(N + 0.426, R + 0.51, W, C === E - 1 ? 0.725 : 0.508)), !C) for (let G of be) for (let V of be) or(G * R * 0.573, W + 0.061, V * N * 0.559);
          } else if (C === E - 1) z(W, R * 0.771, 0.816);
          else {
            let G = R + 0.693;
            B(0, W + 0.022, 0, G, 0.066, G * 0.89, g), B(0, W + 0.181, 0, G, 0.258, G * 0.89, k, R - 0.344, N - 0.344);
            for (let V of be) for (let J of be) de([V * G * 0.5, W + 0.052, J * G * 0.445], [V * (R - 0.344) / 2, W + 0.31, J * (N - 0.344) / 2], 0.049, F);
          }
          C === E - 1 && Qt(0, W + (h ? 0.629 : 0.814), 0, 0.923);
        }
        return;
      }
      if (m) {
        oe(0, (1.7 + M) / 2, 0, 0.775, M - 1.7, S, void 0, 12), oe(0, M - 0.419, 0, 0.796, 0.113, o, void 0, 12);
        for (let E = 0; E < 12; E++) ne(0, 0, E * di / 12, () => {
          xt(0, M - 0.376, 0.751, 0.272, 0.145), E % 3 === 0 && Ft(0, M - 0.396, 0.789, 0.35, 0.634);
        });
        ce(M, 0.988, c ? 2.032 : 1.619), Qt(0, M + (c ? 2.072 : 1.655), 0, 0.956);
        return;
      }
      B(0, (M + 1.355) / 2, 0, 1.25, M - 1.355, 1.25, y), Oe(1.25, 1.25, (E) => {
        B(-0.613, M - 0.69, 0, 0.133, 1.397, 0.133, S), O(E, M, 2, 0.044);
        for (let C of be) xt(C * 0.311, M - 0.615, 0.023, 0.463, 0.299, Ci);
        gt(0, M - 0.881, 0.051, 0.217);
      }), B(0, M, 0, 1.415, 0.138, 1.415, S), B(0, M + 0.089, 0, 1.396, 0.082, 1.396, o), Qe(0.888, 0.888, M + 0.155, 0.568, 1, true), oe(0, M + 0.439, 0, 0.294, 0.394, lt, 0.146), ge(1.143, 1.143, M + 0.724, 0.744, k, true), Qt(0, M + 1.292, 0, 0.949);
    }
    function we() {
      if (a) return K();
      Ne(3.69, 3.21, 0.168);
      let M = 1.39 + t * 0.03;
      ne(0, -0.265, Mt, () => {
        Ne(1.71, 3.39, 0.423), Qe(1.71, 3.39, 0.427, M - 0.427, 5), Oe(1.71, 3.39, (E, C) => {
          let R = C % 2 ? 5 : 3;
          for (let N = 0; N < R; N++) xt(E * ((N + 0.5) / R - 0.5), 0.628, 1e-3, 0.536, 0.273);
          C % 2 === 0 && !p && !h && gt(0, M + 0.262, 0.082, 0.193);
        }), ge(1.775, 3.467, M, p ? 0.36 : 0.908);
        for (let E of be) for (let C of be) Ge(0.694 * E, M + 0.295, 1.21 * C, Mt * E);
      }), ne(0, -1.362, Math.PI, () => {
        for (let E of be) {
          B(0.873 * E, 0.359, 0, 1.389, 0.386, 0.238, v), B(0.873 * E, 0.561, 0, 1.443, 0.061, 0.266, S);
          for (let C = 0; C < 4; C++) B((0.251 + 0.41 * C) * E, 0.338, 0, 0.107, 0.342, 0.269, S);
        }
      }), ne(0, 0.923, 0, () => {
        Ne(1.566, 0.99, 0.345), Qe(1.566, 0.99, 0.35, 1.245, 1), si(0, 0.338, 0.538, 0.73, 1.067);
        for (let E of be) Ft(0.593 * E, 1.541, 0.549, 0.303, 0.806), B(0.774 * E, 0.911, 0.516, 0.133, 1.153, 0.161, S), B(0.774 * E, 1.401, 0.516, 0.176, 0.129, 0.196, lt);
        if (ge(1.62, 1.112, 1.634, 0.858, k, h, true), h) for (let E of be) or(0.781 * E, 1.701, 0.664);
        !p && !h && gt(0, 1.927, 0.624, 0.255);
        for (let E = 0; E < 4; E++) B(0, 0.047 + E * 0.084, 0.965 - E * 0.117, 1.35 - E * 0.067, 0.094, 0.142, S), B(0, 0.098 + E * 0.084, 0.962 - E * 0.117, 0.569, 0.012, 0.149, o);
      });
      for (let E of be) ne(1.379 * E, 0.895, 0, () => {
        if (t === 2) {
          Ne(0.813, 0.784, 0.227), Qe(0.771, 0.762, 0.238, 0.853, 1, true), ge(0.844, 0.856, 1.111, 0.42, k, true), ne(0, 0.413, 0, () => Rs(0.871, 0.373, 1.071, o)), zt(0.168, 0.119, 0.97, 0.219), Ot(-0.191, 0.088, 0.333, 0.234);
          return;
        }
        let C = c ? 2.016 : 2.073;
        Ne(0.762, 0.813, 0.313), B(0, (C + 0.3) / 2, 0, 0.728, C - 0.3, 0.786, v), Oe(0.728, 0.786, (R, N) => {
          Gi(R, 0.32, C - 0.32, 2e-3), B(-R * 0.45, (C + 0.3) / 2, 0, 0.125, C - 0.3, 0.125, S), N === 0 ? Ft(0, C - 0.106, 6e-3, 0.372, 0.91) : xt(0, 0.81, 5e-3, 0.628, 0.146);
        }), m || b || h || A ? (B(0, C, 0, 0.914, 0.124, 0.932, o), h ? ge(0.813, 0.814, C + 0.107, c ? 0.875 : 0.667) : ce(C + 0.073, 0.649, m ? c ? 1.547 : 1.162 : c ? 1.139 : 0.821, k, 4)) : t === 3 ? (B(0, C - 0.145, 0, 0.833, 0.141, 0.854, v, 0.939, 0.956), B(0, C - 0.036, 0, 0.938, 0.061, 0.959, o), B(0, C + 0.049, 0, 0.956, 0.123, 0.977, S), Oe(0.803, 0.81, (R) => Ct(R, 2, C + 0.084)), Qt(0, C + 0.144, 0, 0.671, 0.515, E)) : (B(0, C, 0, 0.944, 0.154, 0.957, S), Qe(0.681, 0.681, C, 0.473, 1, true), oe(0, C + 0.231, 0, 0.149, 0.238, lt, 0.067), ce(C + 0.48, 0.693, 1.035, k, 4));
      }), zt(1.619 * E, 1.529, 0.975, 0.174), t >= 3 && ne(1.39 * E, -1.26, 0, () => {
        let C = c ? 2.904 : 2.281;
        oe(0, C / 2, 0, 0.377, C, S, 0.321, 8);
        for (let R = 0; R < 3; R++) oe(0, 0.46 + R * 0.714, 0, 0.372 - R * 0.013, 0.045, v, void 0, 8);
        oe(0, C - 0.15, 0, 0.376, 0.141, c ? lt : o, void 0, 8), ce(C, 0.491, c ? 1.016 : 0.821);
      });
      ne(0, -0.32, 0, () => {
        if (w || h) return Re();
        if (t === 2) {
          B(0, 1.918, 0, 1.033, 1.042, 1.033, y), B(0, 2.345, 0, 1.216, 0.139, 1.216, g), B(0, 2.402, 0, 1.237, 0.094, 1.237, o), Qe(0.934, 0.934, 2.438, 0.652, 1, true), oe(0, 2.712, 0, 0.251, 0.404, lt, 0.121, 9), oe(0, 2.531, 0, 0.28, 0.084, jt, 0.239, 9), ge(1.207, 1.214, 3.093, 0.76, k, true), Qt(0, 3.839, 0, 0.913);
          return;
        }
        let E = 3.035 + 0.099 * t;
        B(0, (E + 1.65) / 2, 0, 1.146, E - 1.65, 1.146, S), B(0, 2.322, 0, 1.235, 0.101, 1.235, g), B(0, E - 0.055, 0, 1.345, 0.164, 1.345, lt), B(0, E - 0.019, 0, 1.362, 0.089, 1.362, F), Oe(1.146, 1.146, (R, N) => {
          for (let W of be) B(0.524 * W, (E + 2.05) / 2, 0.021, 0.118, E - 2.05, 0.126, g), B(0.524 * W, E - 0.185, 0.021, 0.159, 0.127, 0.174, lt);
          qe(0, (E + 2.265) / 2, 0.02, 0.259 + (t - 1) * 0.023);
        }), t > 2 && (Qe(1.125, 1.125, E, 0.39, 2, true), oe(0, E + 0.174, 0, 0.252, 0.318, lt, 0.127));
        let C = E + (t > 2 ? 0.396 : 0.026);
        if (ce(C, 1.101, c ? 1.191 : 0.969, k, 4), t === 4) for (let R of be) for (let N of be) ne(R * 0.55, N * 0.55, 0, () => {
          oe(0, C + 0.318, 0, 0.157, 0.657, S), ce(C + 0.631, 0.237, 0.487, o);
        });
        Qt(0, C + (p ? 0.794 : 1) + (c ? 0.168 : 0), 0, 0.814);
      });
    }
    function Ze() {
      B(0, 0.029, 0, 2.86, 0.087, 2.86, 8409135), Lt(0, -1.371, 2.79, 0, 0.347), Lt(-1.391, 0, 2.747, Mt, 0.356), Lt(1.391, -0.561, 1.612, Mt, 0.316), Lt(-0.799, 1.376, 1.209, 0, 0.339), B(-0.788, 0.371, 1.379, 0.168, 0.477, 0.073, g), gt(-0.788, 0.507, 1.423, 0.107);
      for (let M = 0; M < 8; M++) {
        let E = -1.145 + M * 0.323, C = M >= 6 ? 1.88 : 2.551, R = (C - 2.551) / 2;
        B(E, 0.086, R, 0.301, 0.087, C, 11627316, 0.211, C - 0.025);
        let N = (a ? [14065465, 12881979, 14661205, 12225603] : [15313719, 15642420, 15975251, 13144621])[M % 4];
        for (let W = 0; W < C / 0.119 - 1; W++) {
          let G = -1.226 + W * 0.119, V = 0.254 + t * 0.021 + re() * 0.128, J = me(N, 0.69 + re() * 0.29);
          pe(J, [E - 0.112, 0.102, G], [E + 0.117, 0.102, G + 0.023], [E + 0.127, V, G + 0.074], [E - 0.09, V - 0.053, G + 0.029]);
          for (let j of be) {
            let ae = E + j * 0.058, fe = G + re() * 0.088, Ue = V + 0.098 * re(), rt = ae + re() * 0.053;
            pe(N, [ae - 0.051, 0.113, fe - 0.07], [ae + 0.067, 0.129, fe + 0.067], [rt + 0.036, Ue - 0.07, fe], [rt, Ue, fe - 0.035]), pe(16767862, [rt - 0.039, Ue - 0.095, fe], [rt + 0.051, Ue - 0.079, fe + 0.031], [rt, Ue + 0.034, fe - 0.035]);
          }
        }
      }
      if (a) {
        Ve(0.847, 1.063, 0.371), Ve(1.115, 0.851, 0.425);
        return;
      }
      f && (B(0.478, 0.105, 0.803, 0.101, 0.098, 1.101, v), B(0.572, 0.114, 0.803, 0.093, 0.071, 1.107, 7777724), c && Lt(0.979, 1.368, 0.672, 0, 0.399));
      for (let M = 0; M < 3; M++) {
        let E = 0.783 + (M === 1 ? 0.367 : M === 2 ? 0.185 : 0), C = M === 2 ? 0.429 : 0.184;
        B(E, C, 0.984, 0.342, 0.246, 0.469, 15645011, 0.314, 0.436);
        for (let R of be) B(E, C, 0.981 + 0.124 * R, 0.35, 0.25, 0.035, Yt);
      }
    }
    function He() {
      if (a) {
        ne(-0.192, -0.192, 0.238, () => {
          B(0, 0.539, 0, 0.22, 1.071, 0.244, g);
          for (let M of be) for (let E of be) B(0.524 * M, 0.106, 0.481 * E, 0.221, 0.217, 0.224, v, 0.194, 0.174), de([M * 0.526, 0.186, E * 0.481], [M * 0.126, 0.998, E * 0.107], 0.128, Yt);
          B(0, 0.911, 0, 1.202, 0.162, 1.102, g), Qe(1.048, 1.017, 0.968, 1.132, 2), Oe(1.048, 1.017, (M, E) => {
            if (E === 0) si(0.221, 0.959, 0.031, 0.36, 0.691), Ft(-0.255, 1.819, 0.016, 0.337, 0.659);
            else for (let C of be) xt(0.26 * C, 1.361, 3e-3, 0.365, 0.158), de([C * 0.493, 1.008, 0.016], [C * 0.041, 1.931, 0.016], 0.059, g);
          }), h || w ? ge(1.103, 1.099, 2.109, 0.713, k, h) : Fe(1.103, 1.099, 2.109, 0.713, p), B(0, 1.81, 0.667, 0.163, 0.172, 0.477, g);
          for (let M of be) de([0.222 + 0.161 * M, 0.041, 0.956], [0.222 + 0.161 * M, 1.008, 0.556], 0.042, g);
          for (let M = 0; M < 7; M++) B(0.222, 0.109 + M * 0.134, 0.929 - M * 0.057, 0.378, 0.059, 0.097, T);
        }), zt(-0.774, 0.662, 1.024), Ve(0.681, 0.61);
        return;
      }
      ne(-0.192, -0.192, 0.238, () => {
        oe(0, 0.126, 0, 0.759, 0.257, v, 0.712, 12), oe(0, 0.232, 0, 0.737, 0.071, S, void 0, 12), oe(0, 1.189, 0, 0.694, 1.853, y, 0.42, 12);
        for (let M = 0; M < 12; M++) ne(0, 0, M * di / 12, () => {
          de([0.171, 0.233, 0.68], [0.112, 2.086, 0.399], 0.052, g), M === 0 ? si(0, 0.162, 0.646, 0.396, 0.699) : M % 2 === 0 && xt(0, 0.998, 0.548, 0.39, 0.156);
        });
        if (oe(0, 0.881, 0, 0.633, 0.069, g, 0.625, 12), oe(0, 1.59, 0, 0.526, 0.093, o, void 0, 12), oe(0, 2.041, 0, 0.498, 0.127, g, void 0, 12), f) {
          for (let M = 0; M < 5; M++) oe(0, 0.308 + M * 0.108, 0, 0.704 - M * 0.017, 0.079, M % 2 ? S : v, 0.691 - M * 0.017, 12);
          oe(0, 1.334, 0, 0.589, 0.202, g, 0.788, 12), oe(0, 1.471, 0, 0.806, 0.084, c ? S : T, void 0, 12);
          for (let M = 1; M < 12; M++) ne(0, 0, M * di / 12, () => {
            B(0, 1.64, 0.754, 0.054, 0.301, 0.053, g), B(0, 1.772, 0.754, 0.423, 0.058, 0.079, c ? lt : T), de([0, 1.096, 0.551], [0, 1.402, 0.741], 0.064, g);
          });
          c && Qt(0, 2.699, 0, 0.513);
        }
        ce(2.094, 0.644, 0.661, k, 12), B(0, 1.81, 0.589, 0.179, 0.178, 0.579, g);
        for (let M = 0; M < 3; M++) B(0, 0.055 + M * 0.048, 1.037 - M * 0.118, 0.582 - M * 0.047, 0.105 + M * 0.05, 0.136, S);
      }), zt(-0.734, 0.526, 1.059), Ot(0.585, 0.633, 0.307);
    }
    function We() {
      for (let M = 0; M < 4; M++) {
        let E = M * Mt, C = (R, N, W = 0) => [R * 1.36 * Math.cos(E) - N * Math.sin(E), R * 1.36 * Math.sin(E) + N * Math.cos(E), W];
        de(C(0, 0), C(0, 1.055), 0.053, g), de(C(0.174, 0.309), C(0.231, 1.027), 0.028, T);
        for (let R = 0; R < 6; R++) {
          let N = 0.318 + 0.116 * R, W = N + 0.117;
          pe(R === 4 ? o : me(Li, 1.54), C(0.015, N), C(0.152 + N * 0.065, N), C(0.152 + W * 0.065, W), C(0.015, W)), de(C(0, W, 0.012), C(0.179 + W * 0.064, W, 0.012), 0.019, Yt);
        }
      }
      st(0, 0, 0.039, 0.151, g), gt(0, 0, 0.046, 0.123);
    }
    function mt(M, E, C, R, N, W) {
      B(0, C + R * 0.5, 0, M - 0.04, R - 0.013, E - 0.04, me(W, 0.71)), Oe(M, E, (G, V) => {
        let J = Math.round(G / 0.446), j = G / J, ae = -G * 0.5;
        for (let fe = 0; fe < J + N % 2; fe++) {
          let Ue = Math.min(G * 0.5, j * (fe + 1 - N % 2 * 0.5) - G * 0.5);
          B((ae + Ue) * 0.5, C + R * 0.5, -0.049, Ue - ae - 0.013, R - 0.013, 0.097, me(W, 0.81 + 0.38 * re())), ae = Ue;
        }
      });
    }
    function Ct(M, E, C, R = 0.148, N = false) {
      for (let W = 0; W < E; W++) {
        let G = M * ((W + 0.5) / E - 0.5), V = M / E * 0.574;
        B(G, C + 0.129, 0, V, 0.258, R, N ? g : S), B(G, C + 0.253, 0, V + 0.016, 0.046, R + 0.014, N ? F : v), (h || p) && B(G, C + 0.318, 0, V + 0.039, 0.133, R + 0.028, h ? k : S, 0.011, R * 0.5);
      }
    }
    function ze(M, E) {
      if (E) {
        for (let R = 0; R < 5; R++) {
          let N = (R - 2) * 0.194, W = M + 0.184 + (R % 2 ? 0.107 : 0.021) + 0.055 * re(), G = me(l ? 7686199 : T, 0.69 + 0.38 * re());
          oe(N, W * 0.5, 0.381, 0.116, W, G, 0.111, 6), oe(N, W + 0.117, 0.381, 0.111, 0.234, 14724977, 0, 6);
        }
        for (let R of [0.317, 1.426, M + 0.114]) {
          B(0, R, 0.478, 0.978, 0.119, 0.047, g);
          for (let N of be) B(0.302 * N, R, 0.498, 0.045, 0.136, 0.028, R > 1.9 ? o : Di);
        }
        f && B(0, 0.161, 0.398, 0.992, 0.322, 0.201, v, 0.983, 0.167);
        return;
      }
      let C = 8;
      for (let R = 0; R < C; R++) {
        let N = 0.205 + 0.239 * R, W = N + 0.224, G = R % 2 ? 4 : 3;
        for (let V = 0; V < G; V++) {
          let J = Math.max(-0.493, (V - R % 2 * 0.5) / 3 - 0.5) + 6e-3, j = Math.min(0.493, (V + 1 - R % 2 * 0.5) / 3 - 0.5) - 6e-3, ae = me(b && R % 3 !== 0 ? no : S, 0.647 + re() * 0.366);
          pe(ae, [J, N, 0.441], [j, N, 0.441], [j, W, 0.441], [J, W, 0.441]);
        }
      }
      B(0, 0.113, 0.435, 0.998, 0.226, 0.133, v, 0.998, 0.076), B(0, 0.277, 0.457, 0.997, 0.092, 0.074, S);
      for (let R of be) B(R * 0.271, 2.112, 0.445, 0.153, 0.318, 0.097, v, 0.168, 0.173), B(R * 0.271, 2.201, 0.466, 0.189, 0.092, 0.146, S);
      B(0, 2.285, 0.455, 0.998, 0.078, 0.103, h ? 2388325 : p ? 2788237 : l ? g : v), B(0, 2.345, 0.461, 0.998, 0.048, 0.087, o), c && B(0, 0.337, 0.446, 0.993, 0.041, 0.042, lt), At(0.987, M, 0.399);
    }
    function At(M, E, C) {
      ne(0, C, 0, () => {
        B(0, E + 0.067, 0, M, 0.152, 0.178, l ? g : S);
        for (let R of be) {
          let N = M * 0.252 * R;
          B(N, E + 0.234, 0, M * 0.264, 0.264, 0.178, l ? T : S), B(N, E + 0.365, 0, M * 0.284, 0.063, 0.197, h ? 2388325 : p ? y : l ? g : v), (p || h) && B(N, E + 0.424, 0, M * 0.276, 0.092, 0.183, h ? 2388325 : S, 0.061, 0.14);
        }
      });
    }
    function Dt(M, E, C) {
      let R = C ? 1.094 : 0.5, N = i === "gate" ? 0.5 : 0.439, W = i === "gate" ? 0.711 : 0.479;
      if (B(0, (M - 0.121) / 2, (R + N) / 2, 0.878, M - 0.121, R - N, E ? g : v), B(0, M - 0.082, (R + W) / 2, 0.958, 0.164, R - W, E ? T : S), !!C) for (let G of be) ne(G * 0.419, 0.789, G * Mt, () => {
        if (E) {
          for (let V of [-0.19, 0, 0.19]) B(V, 0.943, 0, 0.183, 1.882, 0.102, T);
          for (let V of [0.311, 1.417]) B(0, V, 0.042, 0.612, 0.127, 0.078, g);
        } else {
          for (let V = 0; V < 8; V++) B(0, 0.144 + V * 0.287, 0.019, 0.616, 0.273, 0.049, me(S, 0.72 + 0.233 * re()));
          B(0, M - 0.202, 0.044, 0.636, 0.062, 0.079, o);
        }
      });
    }
    let Ye = (M) => !!(s & (M > 0 ? 256 : 512));
    function _t(M, E, C, R, N, W, G) {
      let V = Ye(M) ? 0.5 : R * 0.5, J = Ye(-M) ? 0.5 : R * 0.5;
      B((V - J) * 0.5, E, C, V + J, N, W, G);
    }
    function Xi(M, E, C) {
      ne(0, M * E, E === 1 ? 0 : Math.PI, () => {
        let N = s & 768, W = Ye(E) ? Ye(-E) ? 0 : -1 : 1, G = (V, J, j) => {
          let ae = J * Math.PI / 9;
          if (!N) return [V * Math.cos(ae), 1.574 + V * Math.sin(ae), j];
          if (!W) return [0.5 - J / 9, 1.574 + V, j];
          let fe = (W > 0 ? ae : Math.PI - ae) * 0.5;
          return [W * ((0.499 + V) * Math.cos(fe) - 0.5), 1.574 + V * Math.sin(fe), j];
        };
        for (let V = 0; V < 9; V++) {
          let J = G(0.501, V, 0.058), j = G(0.501, V + 1, 0.058);
          if (pe(v, J, j, [j[0], 2.369, 0], [J[0], 2.369, 0]), pe(Ci, J, j, G(0.501, V + 1, -M), G(0.501, V, -M)), C) continue;
          let ae = V === 4 ? 0.733 : 0.663;
          pe(V === 4 ? lt : V % 2 ? me(S, 0.768) : S, J, j, G(ae, V + 1, 0.067), G(ae, V, 0.067));
        }
        if (!C) {
          for (let V of be) if (!Ye(V * E)) {
            B(V * 0.622, 1.035, 1e-3, 0.243, 2.061, 0.317, v), B(V * 0.626, 0.163, 0.041, 0.279, 0.331, 0.365, S, 0.236, 0.31);
            for (let J = 0; J < 5; J++) B(V * 0.621, 0.436 + J * 0.251, 0.157, 0.231, 0.239, 0.073, J % 2 ? S : me(S, 0.83));
            B(V * 0.624, 1.58, 0.133, 0.282, 0.104, 0.162, S), B(V * 0.619, 1.828, 0.102, 0.216, 0.431, 0.147, g), B(V * 0.619, 1.811, 0.185, 0.101, 0.217, 0.082, kr);
            for (let J of [1.693, 1.934]) B(V * 0.619, J, 0.193, 0.151, 0.047, 0.099, Di);
          }
          _t(E, 2.268, 0, 1.506, 0.146, 0.218, v), _t(E, 2.435, 0.057, 1.523, 0.226, 0.186, o);
          for (let V of be) for (let J of Ye(V * E) ? [0.309] : [0.309, 0.546]) B(V * J, 2.423, 0.169, 0.081, 0.174, 0.099, S);
          _t(E, 2.596, 0.076, 1.551, 0.119, 0.222, S), gt(0, 2.427, 0.177, 0.229), _t(E, 2.726, 0.048, 1.367, 0.113, 0.168, c ? lt : v), At(0.806, 2.85, 0.026);
          for (let V of be) ne(0.622 * V, 0.013, 0, () => {
            if (Ye(V * E) || s & (V * E > 0 ? 16 : 32)) return;
            B(0, 2.913, 0, 0.334, 0.578, 0.375, l ? g : h ? 10629926 : S), B(0, 2.938, 0.194, 0.061, 0.224, 0.018, Ci), B(0, 3.138, 0, 0.409, 0.132, 0.427, v), B(0, 3.219, 0, 0.383, 0.054, 0.417, o), a && !p ? oe(0, 3.355, 0, 0.319, 0.261, I, 0, 4) : ce(3.237, w ? m || b ? 0.226 : 0.281 : 0.319, 0.427, k, 4);
          });
        }
      });
    }
    function rr() {
      let M = s & 4 ? 0.47 : 0.798, E = s & 8 ? 0.47 : 0.798, C = M + E, R = (M - E) / 2;
      for (let N of be) Ye(N) || (B(0.61 * N, 1.221, R, 0.224, 2.442, C, v), B(0.622 * N, 0.221, R, 0.252, 0.439, C + 0.015, v, 0.212, C), B(0.619 * N, 2.094, R, 0.217, 0.212, C + 0.05, S, 0.259, C + 0.08), B(0.624 * N, 2.381, R, 0.235, 0.383, C + 0.033, v), s & (N === 1 ? 1 : 2) || ne(0.723 * N, R, N * Mt, () => {
        Ft(0, 2.111, 0.021, 0.497, 0.936), At(Math.min(0.981, C), 2.85, -0.13);
      }));
      _t(1, 2.381, R, 1.424, 0.609, C - 0.028, g), _t(1, 2.762, R, 1.422, 0.176, C + 0.06, S), Xi(M, 1, s & 4), Xi(E, -1, s & 8);
      for (let N = 0; N < 4; N++) {
        let W = [4, 1, 8, 2][N];
        s & W << 4 && ne(0, 0, N * Mt, () => {
          N % 2 ? Dt(2.85, false, true) : B(0, 2.55, 0.797, 0.946, 0.6, 0.594, v);
        });
      }
    }
    function Ca() {
      if (i === "gate") return rr();
      let M = i === "palisade", E = M ? 1.9 : 2.5;
      if (B(0, (E - 0.111) / 2, 0, 0.878, E - 0.111, 0.878, M ? g : me(v, 0.762)), B(0, E - 0.082, 0, 0.958, 0.164, 0.958, M ? T : S), M) for (let C of [-0.288, -0.094, 0.094, 0.288]) B(C, E - 0.011, 0, 0.012, 0.024, 0.879, g);
      for (let C = 0; C < 4; C++) {
        let R = [4, 1, 8, 2][C];
        ne(0, 0, C * Mt, () => {
          s & R ? Dt(E, M, !!(s & R << 4)) : ze(E, M);
        });
      }
    }
    function Ea(M, E, C, R) {
      if (A) {
        B(0, E + 0.137, 0, M, 0.247, R * 0.76, y), B(0, E + 0.254, 0, M, 0.051, R, g), B(0, E + 0.316, 0, M, 0.095, R * 1.175, k, M, R * 0.325);
        for (let N = 0; N < C; N++) {
          let W = M * ((N + 0.5) / C - 0.5);
          B(W, E + 0.137, 0, 0.063, 0.109, R * 0.791, Ci);
        }
      } else if (x) {
        B(0, E + 0.056, 0, M, 0.112, R, y), B(0, E + 0.089, 0, M, 0.064, R + 0.014, o);
        for (let N = 0; N < C; N++) {
          let W = M * ((N + 0.5) / C - 0.5), G = M / C;
          B(W, E + 0.192, 0, G * 0.701, 0.14, R, S), B(W, E + 0.313, 0, G * 0.465, 0.105, R, y), B(W, E + 0.369, 0, G * 0.524, 0.048, R + 0.018, k);
        }
      } else if (b) {
        B(0, E + 0.061, 0, M, 0.125, R, no);
        for (let N = 0; N < C; N++) {
          let W = M * ((N + 0.5) / C - 0.5), G = M / C;
          B(W, E + 0.203, 0, G * 0.631, 0.242, R, S), B(W, E + 0.181, 0, G * 0.641, 0.06, R + 0.011, no), B(W, E + 0.333, 0, G * 0.748, 0.077, R + 0.035, lt, G * 0.442, R * 0.616);
        }
      } else if (m) {
        if (Ct(M, C - 1, E, R), B(0, E + 0.044, 0, M, 0.094, R + 0.016, o), i === "keep" || c && !a) return;
        ne(M / 2 - 0.076, -0.076, 0, () => {
          oe(0, E + 0.195, 0, 0.137, 0.399, S, void 0, 8), oe(0, E + 0.384, 0, 0.157, 0.061, o, void 0, 8), oe(0, E + 0.575, 0, 0.179, 0.336, k, 0, 8), oe(0, E + 0.743, 0, 0.036, 0.077, jt, 0, 6);
        });
      } else if (l) {
        B(0, E + 0.126, 0, M, 0.237, 0.108, g), B(0, E + 0.209, 0, M, 0.053, 0.147, 11831378);
        for (let N = 0; N < C; N++) {
          let W = M * ((N + 0.5) / C - 0.5);
          Ia(W, E + 0.126, 0.077, 0.161, N % 2), B(W, E + 0.036, 0, 0.076, 0.355, 0.144, T);
        }
      } else if (h) {
        for (let N of [0.117, 0.256]) B(0, E + N, 0, M, 0.061, R, 11546656);
        for (let N = 0; N < C; N++) {
          let W = M * ((N + 0.5) / C - 0.5);
          B(W, E + 0.178, 0, 0.104, 0.321, 0.119, 9710362), B(W, E + 0.347, 0, 0.121, 0.067, 0.132, lt);
        }
      } else if (p) {
        B(0, E + 0.05, 0, M, 0.095, R, 15845515);
        for (let N = 0; N < C; N++) {
          let W = M * ((N + 0.5) / C - 0.5), G = M * 0.561 / C;
          B(W, E + 0.158, 0, G, 0.212, R, S, G * 0.837, R), B(W, E + 0.292, 0, G * 0.942, 0.135, R, y, 0.081, R);
        }
      }
    }
    function Vo(M, E) {
      let C = M * 0.5;
      B(0, E - 0.098, 0, M - 0.241, 0.191, M - 0.241, g), Oe(M, M, () => {
        let R = (N, W, G = 0) => [N * (C - 0.163 * W), E + (1 - W) * (0.113 * N * N - 0.175) + G, -0.178 * W];
        for (let N = 0; N < 6; N++) {
          let W = N / 3 - 1, G = W + 1 / 3;
          pe(N % 2 ? 2517077 : 2783331, R(W, 0), R(G, 0), R(G, 1), R(W, 1)), pe(lt, R(W, 0), R(G, 0), R(G, 0, -0.039), R(W, 0, -0.039)), pe(10104098, R(W, 0, -0.039), R(G, 0, -0.039), R(G, 0, -0.112), R(W, 0, -0.112));
        }
        de(R(1, 1, 0.012), R(1, 0, 0.018), 0.031, lt);
      });
    }
    function Rf() {
      let M = h ? 9447966 : l ? 6175018 : T, E = 2.842, C = 3.891;
      for (let N of be) for (let W of be) {
        let G = [0.716 * N, 0.146, 0.716 * W], V = [0.496 * N, E, 0.496 * W];
        B(G[0], 0.103, G[2], 0.334, 0.206, 0.334, v, 0.267, 0.267), B(G[0], 0.21, G[2], 0.263, 0.079, 0.263, S), de(G, V, 0.169, M);
        for (let J of [0.324, 1.311, 2.485]) {
          let j = 0.728 - 0.081 * J;
          B(j * N, J, j * W, 0.201, 0.099, 0.201, g), B(j * N, J + 0.022, j * W, 0.208, 0.029, 0.208, F);
        }
        B(0.655 * N, E + 0.502, 0.655 * W, 0.105, 1.087, 0.106, M), B(0.655 * N, E + 0.112, 0.655 * W, 0.146, 0.194, 0.146, g), de([0.508 * N, 2.033, 0.508 * W], [0.827 * N, E - 0.11, 0.827 * W], 0.106, g);
      }
      B(0, 1.304, 0, 1.413, 0.097, 1.413, g), B(0, E - 0.169, 0, 1.444, 0.201, 1.444, g, 1.764, 1.764), B(0, E - 0.113, 0, 1.781, 0.086, 1.781, o);
      for (let N = -4; N <= 4; N++) B(N * 0.192, E - 0.038, 0, 0.182, 0.077, 1.73, me(Yt, 0.76 + 0.419 * re()));
      Oe(1.544, 1.544, (N, W) => {
        for (let V of be) de([V * 0.702, 0.292, -0.107], [-V * 0.611, 1.274, -0.178], 0.083, T), de([V * 0.617, 1.348, -0.166], [-V * 0.506, E - 0.18, -0.269], 0.088, M), de([V * 0.655, C - 0.376, -0.122], [V * 0.352, C - 0.04, -0.122], 0.069, M);
        let G = h ? 12335394 : p ? 15251312 : g;
        for (let V of [0.075, 0.328]) B(0, E + V, 0, N, 0.076, 0.079, G);
        for (let V = -2; V <= 2; V++) B(V * 0.355, E + 0.226, 0, 0.061, 0.381, 0.075, M);
        if (l) for (let V of be) Ia(0.36 * V, E + 0.189, 0.068, 0.173, V > 0);
        if (W !== 0) Ft(0, E + 0.157, 0.084, 0.634, 0.945);
        else {
          for (let V of be) de([V * 0.183, 0.028, 0.146], [V * 0.183, E + 0.376, 0.089], 0.052, g);
          for (let V = 0; V < 15; V++) B(0, 0.119 + V * 0.194, 0.135 - V * 4e-3, 0.381, 0.052, 0.055, F);
        }
        if (h && W % 2 === 0) for (let V of be) or(V * 0.637, C, 8e-3);
      }), oe(0, 3.089, 0, 0.112, 0.477, g, 0.135, 8), oe(0, 3.283, 0, 0.162, 0.108, Di, 0.247, 8), oe(0, 3.477, 0, 0.196, 0.302, kr, 0.177, 8), oe(0, 3.666, 0, 0.24, 0.129, lt, 0.069, 8);
      for (let N of be) for (let W of be) B(0.133 * N, 3.483, 0.133 * W, 0.038, 0.333, 0.038, Di);
      let R = C + 0.671;
      if (p) B(0, C - 0.064, 0, 1.745, 0.137, 1.745, g), B(0, C + 0.019, 0, 1.819, 0.067, 1.819, y), Oe(1.704, 1.704, (N) => {
        for (let W = -3; W <= 3; W++) {
          let G = W * 0.236;
          pe(W % 2 ? Li : o, [G - 0.118, C, 0.028], [G + 0.118, C, 0.028], [G + 0.107, C - 0.131, 0.028], [G, C - 0.192, 0.028], [G - 0.107, C - 0.131, 0.028]);
        }
      }), yt(0, C + 0.067, 0, 0.759, 0.546, 2392953);
      else if (h) Vo(1.908, C), ce(C + 0.036, 0.98, 0.695, 2122835, 4), R = C + 0.802;
      else if (l) ge(1.447, 1.427, C, 0.781, 9583913, false), R = C + 0.76;
      else if (w) {
        B(0, C, 0, 1.699, 0.132, 1.699, g), B(0, C + 0.056, 0, 1.759, 0.073, 1.759, o);
        let N = m ? 1.244 : A ? 0.898 : 0.794;
        ce(C + 0.089, m ? 0.941 : 0.974, N, k, 8), R = C + N + 0.076;
      } else ge(1.462, 1.468, C, 0.69, 4743296, true);
      Qt(0, R, 0, 0.727, 0.39, -1);
    }
    function Ho() {
      let M = i === "ballista" || i === "catapult", E = M ? 1.361 : 1.064, C = h ? 2132342 : p ? 1473415 : l ? 12339500 : 3691387, R = l ? 12875838 : p ? 16307329 : lt, N = 3490128, W = M ? 0.255 : 0.348;
      oe(0, 0.096, 0, W, 0.192, N, 0.854 * W, 8), oe(0, 0.203, 0, W * 0.969, 0.062, R, void 0, 8), oe(0, E * 0.51, 0, W * 0.83, E - 0.418, l ? g : C, W * 0.702, 8);
      for (let V of [0, Mt, Math.PI, -Mt]) ne(0, 0, V, () => {
        B(0, E * 0.496, W * 0.673, 0.088, E - 0.441, 0.071, R), de([0, E - 0.404, W * 0.604], [0, E - 0.031, W + 0.095], 0.088, R), B(0, 0.115, W * 0.865, 0.119, 0.217, 0.106, R, 0.073, 0.061);
      });
      if (M) {
        oe(0, 0.453, 0, 0.221, 0.166, o, void 0, 8);
        for (let V of [0.352, 0.554, 0.917]) oe(0, V, 0, 0.234, 0.047, R, void 0, 8);
      }
      oe(0, E - 0.249, 0, W * 0.867, 0.094, R, W * 0.933, 8), oe(0, E - 0.148, 0, W * 0.897, 0.127, o, W + 0.046, 8), oe(0, E - 0.048, 0, W + 0.044, 0.098, N, W + 0.135, 8), oe(0, E + 0.039, 0, W + 0.113, 0.081, R, void 0, 8);
      let G = (V, J, j, ae) => ne(V, J, ae * Mt, () => gt(0, j, 0, 0.172));
      if (i === "bombard") {
        let V = (j, ae) => Array.from({ length: 12 }, (fe, Ue) => {
          let rt = Ue * di / 12;
          return [ae * Math.sin(rt), E + 0.354 + j * 0.316 + ae * Math.cos(rt), j - ae * 0.316 * Math.cos(rt)];
        }), J = [[-0.491, 0.133, N], [-0.323, 0.317, R], [-0.206, 0.343, N], [0.24, 0.245, C], [0.282, 0.26, R], [0.335, 0.263, N], [0.638, 0.299, R], [0.704, 0.345, R], [0.841, 0.345, jt], [0.844, 0.25, 1777191]];
        pe(N, ...V(-0.491, 0.133));
        for (let j = 1; j < J.length; j++) nt(V(...J[j - 1]), V(...J[j]), J[j - 1][2], 0.126);
        pe(1643548, ...V(0.846, 0.249));
        for (let j of be) B(0.336 * j, E + 0.188, -0.031, 0.149, 0.371, 0.603, o, 0.117, 0.372), G(0.419 * j, -0.037, E + 0.267, j), de([0.327 * j, E + 0.371, -0.236], [0.322 * j, E + 0.629, -0.529], 0.066, R);
        return;
      }
      if (i === "arrows") {
        B(0, E + 0.207, 0, 0.604, 0.29, 0.687, C, 0.733, 0.559);
        for (let V = -1; V <= 1; V++) ne(0, 0, V * 0.373, () => {
          let J = V * 0.244, j = E + (V ? 0.365 : 0.544), ae = (fe, Ue = 0, rt = 0) => [J + Ue, j + fe * 0.274 + rt, fe];
          de(ae(-0.529), ae(0.61), 0.093, V ? F : jt);
          for (let fe of be) pe(fe > 0 ? Li : 10203072, ae(1.038), ae(0.511, 0.177 * fe), ae(0.553, 0, 0.153)), pe(N, ae(1.038), ae(0.511, 0.177 * fe), ae(0.553, 0, -0.042)), pe(fe > 0 ? o : C, ae(-0.24), ae(-0.461, 0.128 * fe, 0.16), ae(-0.723, 0.139 * fe, 0.122), ae(-0.512)), de(ae(-0.461, 0.128 * fe, 0.16), ae(-0.723, 0.139 * fe, 0.122), 0.03, jt);
        });
        for (let V of be) de([V * 0.325, E + 0.096, 0.236], [V * 0.584, E + 0.437, 0.144], 0.062, R), G(0.381 * V, -0.041, E + 0.216, V);
        return;
      }
      if (i === "ballista") {
        B(0, E + 0.193, 0, 0.478, 0.28, 0.782, C, 0.327, 0.973), de([0, E + 0.252, -0.934], [0, E + 0.551, 0.901], 0.137, Yt);
        for (let V of be) {
          let J = [[0.102, 0.432, 0.332], [0.535, 0.518, 0.422], [0.918, 0.531, 0.241], [1.201, 0.644, -0.309]];
          for (let j = 1; j < J.length; j++) {
            let ae = (rt, ii = 0) => [V * J[rt][0], E + J[rt][1] + ii, J[rt][2]];
            de(ae(j - 1), ae(j), 0.14, j === 1 ? R : g, 0.175), de(ae(j - 1, 0.077), ae(j, 0.077), 0.067, jt);
            let fe = ae(j - 1), Ue = ae(j);
            pe(j % 2 ? C : o, fe, Ue, [Ue[0] * 0.91, Ue[1] - 0.056, Ue[2] - 0.27], [fe[0] * 0.91, fe[1] - 0.056, fe[2] - 0.27]);
          }
          de([V * 1.114, E + 0.618, -0.161], [V * 1.263, E + 0.692, -0.412], 0.117, R), de([V * 1.214, E + 0.674, -0.343], [0, E + 0.307, -0.759], 0.032, Li), pe(o, [0, E + 0.306, -0.422], [V * 0.196, E + 0.512, -0.69], [V * 0.244, E + 0.49, -0.918], [0, E + 0.268, -0.895]), pe(V > 0 ? Li : 11060424, [0, E + 0.678, 1.278], [V * 0.193, E + 0.506, 0.688], [0, E + 0.702, 0.813]), pe(N, [0, E + 0.678, 1.278], [V * 0.193, E + 0.506, 0.688], [0, E + 0.521, 0.778]), G(V * 0.221, -0.098, E + 0.219, V);
        }
        return;
      }
      B(0, E + 0.193, 0, 0.794, 0.227, 0.757, g, 0.702, 0.917);
      for (let V of be) de([V * 0.282, E + 0.157, 0.423], [V * 0.292, E + 0.599, -7e-3], 0.159, Yt), de([V * 0.292, E + 0.599, -7e-3], [V * 0.269, E + 0.193, -0.398], 0.159, F), de([V * 0.279, E + 0.405, 0.044], [V * 0.287, E + 0.254, 0.501], 0.087, o), G(V * 0.398, -0.026, E + 0.474, V);
      de([0, E + 0.118, 0.717], [0, E + 0.901, -0.724], 0.209, T, 0.169), B(0, E + 0.168, 0.697, 0.517, 0.229, 0.294, N), B(0, E + 0.216, 0.697, 0.531, 0.069, 0.308, R), oe(0, E + 0.877, -0.691, 0.245, 0.187, N, 0.443, 10), oe(0, E + 0.986, -0.691, 0.451, 0.089, R, 0.443, 10), oe(0, E + 1.072, -0.691, 0.365, 0.255, 4475223, 0.383, 9), oe(0, E + 1.166, -0.691, 0.386, 0.051, 11564344, 0.389, 9), oe(0, E + 1.277, -0.691, 0.383, 0.151, 6713467, 0.261, 9), oe(0, E + 1.393, -0.691, 0.261, 0.081, 8489105, 0.109, 9);
      for (let V of be) de([V * 0.256, E + 0.897, -0.704], [V * 0.443, E + 1.162, -0.685], 0.084, R);
    }
    function Lr() {
      h && Vo(1.873, 1.353), p && (B(0, 0.717, 0, 1.418, 1.42, 1.418, y, 1.287, 1.287), Oe(1.338, 1.338, (M, E) => {
        if (E) for (let C of be) xt(C * 0.269, 0.479, 0.04, 0.497, 0.127, Ci);
        else si(0, 0.03, 0.049, 0.469, 0.848);
        O(M, 2.342, 2, 0.052), B(0, 1.311, 0.015, 1.393, 0.126, 0.129, 3113859);
      }));
      for (let M of be) for (let E of be) {
        B(M * 0.674, 0.093, E * 0.674, 0.293, 0.185, 0.291, v, 0.239, 0.237), de([M * 0.674, 0.119, E * 0.674], [M * 0.621, 2.454, E * 0.621], 0.148, g);
        for (let C of [0.227, 1.29, 2.057]) B(M * (0.676 - C * 0.021), C, E * (0.676 - C * 0.021), 0.178, 0.073, 0.177, T);
      }
      for (let M of [1.321, 2.432]) B(0, M, 0, 1.412, 0.151, 1.411, Yt), Oe(1.315, 1.315, () => {
        for (let E of be) p || de([E * 0.628, M - 1.122, 0], [-E * 0.628, M - 0.059, 0], 0.086, T), M > 2 && de([E * 0.592, M - 0.571, 0.031], [E * 0.853, M - 0.054, 0.24], 0.083, g);
      });
      if (!p) {
        for (let M of be) B(M * 0.148, 0.693, 0.722, 0.051, 1.34, 0.063, Yt);
        for (let M = 0; M < 8; M++) B(0, 0.118 + M * 0.149, 0.741, 0.312, 0.052, 0.062, F);
      }
      for (let M = 0; M < 9; M++) B((M - 4) * 0.214, 2.541, 0, 0.202, 0.118, 1.933, me(p ? S : l ? 7821385 : T, 0.788 + 0.44 * re()));
      Oe(1.761, 1.761, (M, E) => {
        if (l || h || p || w) ne(0, l ? -0.03 : 0, 0, () => Ea(M, 2.61, 5, 0.119));
        else {
          for (let C of [2.479, 2.697, 2.897]) B(0, C, 0, 1.856, 0.087, 0.101, g);
          for (let C = 0; C < 5; C++) B((C - 2) * 0.443, 2.696, 0, 0.091, 0.582, 0.104, T);
        }
        E < 2 && Ft(0, 2.712, 0.069, 0.484, 0.866), E === 2 && Qt(m ? 0.805 : 0.877, m ? 3.353 : 2.906, m ? -0.076 : 0, 0.82, 0.18 - E * Mt, -1);
      }), h && Vo(1.873, 2.516);
    }
    function ka(M, E, C, R, N) {
      ne(M, E, 0, () => {
        let W = h || A || x ? 4 : p || b ? 8 : l ? 6 : 10, G = (ae, fe) => Array.from({ length: W }, (Ue, rt) => {
          let ii = (rt + 0.5) * di / W;
          return [Math.cos(ii) * fe, ae, Math.sin(ii) * fe];
        }), V = Math.ceil(C / (l ? 0.311 : 0.214));
        nt(G(0, R * 0.978), G(C, R * 0.823), v);
        for (let ae = 0; ae < V; ae++) {
          let fe = R * (1.041 - 0.171 * ae / V), Ue = C / V, rt = S;
          l && ae > V * 0.36 && (rt = T), h && ae > V * 0.58 && (rt = g), p && ae % 4 === 1 && (rt = 12683097), b && ae % 3 !== 0 && (rt = no), A && ae > V * 0.52 && (rt = ae % 4 === 0 ? g : y), nt(G(Ue * ae + 6e-3, fe), G(Ue * (ae + 1) - 6e-3, fe - 4e-3), me(rt, 0.824 + 0.173 * re()), 0.13);
        }
        let J = W % 4 === 0 ? 4 : W / 2, j = R * 0.938 * Math.cos(Math.PI / W);
        for (let ae = 0; ae < J; ae++) ne(0, 0, ae * di / J, () => {
          B(0, C * 0.57, j, 0.055, 0.302, 0.038, Ci), B(0, C * 0.625, j + 1e-3, 0.124, 0.041, 0.036, Ci);
        });
        if (oe(0, C - 0.124, 0, R * 0.917, 0.166, l ? g : v, R * 1.135, W), oe(0, C - 0.023, 0, R * 1.134, 0.073, o, void 0, W), oe(0, C + 0.049, 0, R * 1.139, 0.083, h ? lt : l ? g : S, void 0, W), N) if (h) {
          for (let [ae, fe] of [[0.011, 1.327], [0.801, 1.043], [1.519, 0.755]]) oe(0, C + R * (ae + 0.206), 0, R * fe, 0.347 * R, 2254424, R * fe * 0.41, 4), oe(0, C + R * (ae + 0.523), 0, R * fe * 0.491, 0.344 * R, 11874085, void 0, 4), oe(0, C + R * ae, 0, R * fe, 0.069 * R, lt, void 0, 4);
          oe(0, C + R * 2.304, 0, 0.049, R * 0.424, jt, 0.013, 6);
        } else ce(C + 0.081, R * 1.231, R * 2.379, k, l ? 4 : 8);
        else if (w) m ? (oe(0, C + 0.273, 0, R * 1.221, 0.477, k, 3e-3, 10), oe(0, C + 0.512, 0, R * 0.151, 0.092, jt, 0, 6)) : ce(C + 0.077, R * 1.194, R * 1.118, k, W);
        else if (l || h || p) oe(0, C + 0.163, 0, R * 1.131, 0.237, h ? 1731928 : l ? 9909289 : 1410946, R * 0.41, W), oe(0, C + 0.302, 0, R * 0.398, 0.096, lt, R * 0.201, W);
        else {
          oe(0, C + 0.084, 0, R * 0.916, 0.033, v, void 0, 10);
          for (let ae = 0; ae < 6; ae++) ne(0, 0, ae * di / 6, () => {
            B(0, C + 0.173, R * 0.836, R * 0.641, R * 0.692, R * 0.467, S), B(0, C + 0.178 + R * 0.335, R * 0.836, R * 0.694, 0.041, R * 0.511, c ? lt : v);
          });
        }
      });
    }
    // Neutral-site Citadel: a real-looking gatehouse and round engaged towers.
    // Scale, stock rooftop deck, parapet height, unit anchors and native
    // blocking footprint are untouched. All extra volume hugs the existing keep.
    function cvBoroughCitadelWalls(){
      const main=S, deep=v, pale=me(S,1.14), dark=me(v,.55), stoneEdge=me(S,.84);
      const W=2.212,N=2.353;
      for(let j=0;j<10;j++){
        const y=j*N/10,h0=N/10;
        mt(W,W,y,h0,j,j%4===0?deep:j%5===2?pale:main);
      }
      B(0,.101,0,2.480,.200,2.482,deep,2.288,2.292);
      B(0,.238,0,2.355,.092,2.360,stoneEdge);
      B(0,1.524,0,2.260,.081,2.260,stoneEdge);
      B(0,2.332,0,2.387,.102,2.393,pale);
      Oe(W,W,(edge,face)=>{
        if(face!==0){
          for(const p of [-1,1]){
            const x=p*.51;
            B(x,.981,.016,.143,.335,.045,deep);
            B(x,1.017,.050,.072,.235,.024,Ci);
            B(x,1.143,.074,.164,.048,.098,pale);
          }
        }else {
          for(const p of [-1,1]){
            const x=p*.55;
            B(x,1.863,.017,.180,.458,.060,deep);
            B(x,1.883,.054,.086,.335,.024,Ci);
            B(x,2.052,.072,.226,.060,.150,pale);
          }
        }
        if(face!==0)Ft(0,2.185,.043,.35,.59);
      });

      // Shallow recessed entrance: clothed jambs, voussoir ring, actual
      // shadow cheek and a closed timber-and-iron gate at the back of the recess.
      const zBack=1.112,zInner=1.229,zFront=1.395,width=.49,spring=.917;
      const hit=(ang,r,z)=>[Math.cos(ang)*r,spring+Math.sin(ang)*r,z];
      const arc=(radius,z)=>[[-radius,.076,z],[radius,.076,z],...Array.from({length:13},(_,j)=>hit(j*di/24,radius,z))];
      pe(0x272825,...arc(width+.024,zBack));
      for(let j=-4;j<=4;j++){
        const x=j*.104,hw=.041;
        const h=spring+Math.sqrt(Math.max(0,width*width-(Math.abs(x)+hw)**2))-.061;
        B(x,(h+.11)*.50,zBack+.012,.089,h-.11,.028,me(T,.45+(j%3+2)*.055));
        B(x,(h+.11)*.50,zBack+.036,.021,h-.109,.020,Ci);
        st(x,.281,zBack+.054,.026,lt,4);
      }
      for(const yy of [.27,.638,.955])B(0,yy,zBack+.052,.91,.034,.034,Di);
      for(const side of [-1,1]){
        const x=side*.574;
        for(let j=0;j<5;j++)
          B(x,.096+(j+.5)*.167,1.236,.161,.155,.328,j%2?pale:main);
        B(x,.125,1.265,.249,.132,.353,deep,.194,.320);
        B(x,.924,1.258,.246,.087,.318,pale);
        B(x,1.281,1.13,.178,.724,.217,stoneEdge);
        pe(dark,[side*width,.075,zBack],[side*width,.075,zInner],
          [side*width,spring+.027,zInner],[side*width,spring+.027,zBack]);
      }
      for(let j=0;j<11;j++){
        const a=j*Math.PI/11+.013,b=(j+1)*Math.PI/11-.013,ri=width,ro=.644+(j===5?.038:0);
        const A=hit(a,ri,zInner),C=hit(b,ri,zInner),D=hit(b,ro,zFront),G=hit(a,ro,zFront);
        pe(j===5?pale:j%3===0?stoneEdge:main,A,C,D,G);
        pe(dark,hit(a,ri,zBack),hit(b,ri,zBack),C,A);
      }
      D.userData.braziers=true;
      for(const sign of be)ne(sign*1.118,1.576,0,()=>{
        const offset=U.length;
        B(0,.916,-.102,.103,.126,.291,0x302327);
        oe(0,.849,0,.026,.169,0x211f25,.059,8);
        oe(0,.949,0,.067,.077,0x292439,.126,10);
        oe(0,.996,0,.128,.025,0xc38c3c,.127,10);
        oe(0,1.064,0,.095,.143,me(0xffba41,3.1),.077,8);
        oe(0,1.169,0,.119,.099,0x322432,.036,8);
        for(let j=0;j<6;j++)ne(0,0,j*Math.PI/3,()=>B(0,1.063,.111,.021,.133,.028,0x251f28));
        oe(0,1.117,0,.122,.019,0x493526,.12,10);
        oe(0,1.247,0,.034,.07,0xbe8741,.004,7);
        for(let vertex=offset+1;vertex<U.length;vertex+=3)U[vertex]+=.385;
      });
      // Horizontal lintel/head, tiny machicolation teeth and heraldry above.
      B(0,1.591,1.194,1.416,.119,.397,deep,1.468,.439);
      B(0,1.689,1.202,1.494,.080,.401,pale);
      for(let j=-4;j<=4;j++) B(j*.163,1.546,1.356,.068,.111,.105,stoneEdge);
      B(0,1.923,1.141,.338,.25,.081,deep);
      gt(0,1.937,1.191,.111,me(o,.82));
      for(const x of [-.51,.51])Ft(x,2.184,1.139,.23,.373);
      // Stones within the real building footprint, fading into the existing square.
      for(let j=0;j<3;j++){
        const z=1.335+j*.057;
        B(0,.035+(2-j)*.018,z,1.12+j*.092,.072,.065,j%2?deep:main);
        for(let x=-2;x<=2;x++)
          B(x*.208,.070+(2-j)*.018,z,.197,.006,.054,x%2?stoneEdge:pale);
      }
    }
    function cvBoroughCitadelTurrets(){
      const shade=me(v,.87), dark=me(v,.76), pale=me(S,1.12);
      for(const sx of be)for(const sz of be) {
        ne(sx*1.118,sz*1.118,0,()=>{
          const sides=12;
          // Taper functional roof corners back toward the wall to reveal defenders and ladder lips.
          oe(0,.099,0,.358,.194,shade,.334,sides);
          oe(0,1.316,0,.324,2.301,S,.269,sides);
          for(let j=0;j<11;j++){
            const y=.193+(j+.5)*.205,r=.329-j*.0049;
            const tint=j%4===1?pale:j%3===2?shade:S;
            oe(0,y,0,r,.187,tint,r-.0049,sides);
            for(let k=0;k<6;k++)ne(0,0,(k*2+(j%2))*di/12,()=>{
              pe(me(tint,.60),[-.005,y-.09,r+.001],[.005,y-.09,r+.001],[.005,y+.09,r-.003],[-.005,y+.09,r-.003]);
            });
          }
          oe(0,2.492,0,.28,.105,shade,.317,sides);
          oe(0,2.617,0,.335,.137,pale,.344,sides);
          oe(0,2.737,0,.339,.099,dark,.336,sides);
          oe(0,2.837,0,.334,.114,shade,.334,sides);
          oe(0,2.906,0,.334,.038,S,.334,sides);
          // Crenellations stay wide apart; none of the crowns roof over the combat deck.
          for(let j=0;j<6;j++)ne(0,0,(j+.36)*di/6,()=>{
            B(0,3.018,.282,.122,.185,.094,S);
            B(0,3.119,.282,.132,.028,.105,pale);
          });
          for(const turn of [sx===1?Mt:-Mt,sz===1?0:Math.PI])ne(0,0,turn,()=>{
            for(const y of [1.047,1.874]){
              const z=y>1.3?.297:.321;
              B(0,y,z,.093,.258,.032,shade);
              B(0,y+.005,z+.023,.049,.187,.012,me(0xff9e39,2.65));
              B(0,y+.01,z+.031,.055,.016,.012,Ci);
              B(0,y+.146,z+.031,.133,.039,.078,pale);
            }
          });
        });
      }
    }
    function Ql() {
      let M = i === "keep", E = M ? 2.944 : 1.936, C = E - 0.572, R = M ? 2.8 : 2.6;
      if (a && !M) return Lr();
      let N = M ? 1.615 : 1.154, W = M ? 6 : 5;
      if(M&&civicKeep)cvBoroughCitadelWalls();
      else {
      for (let V = 0; V < W; V++) {
        let J = l && V > 1 ? 7365979 : p && V % 2 ? y : V % 3 === 1 ? S : b ? no : v;
        mt(C, C, V * N / W, N / W, V, J);
      }
      B(0, 0.132, 0, C + 0.272, 0.277, C + 0.272, v, C + 0.066, C + 0.066), B(0, 0.256, 0, C + 0.124, 0.092, C + 0.124, S), B(0, N, 0, C + 0.203, 0.162, C + 0.203, S), M ? (B(0, N + 0.369, 0, C + 0.034, 0.791, C + 0.034, A ? y : S), B(0, N + 0.687, 0, C + 0.145, 0.113, C + 0.145, v)) : Qe(C, C, N, 0.986, 2), Oe(C, C, (V, J) => {
        if (l) {
          B(0, N + 0.242, 0.057, V, 0.577, 0.069, 7029042);
          for (let j of be) B(j * V * 0.38, 1.082, 0.104, 0.124, 2.088, 0.127, g), J !== 0 && de([j * V * 0.383, 0.223, 0.101], [0, 1.144, 0.101], 0.087, T);
        } else if (h) for (let j of be) B(j * V * 0.323, 1.102, 0.109, 0.122, 2.143, 0.108, 10298138);
        else if (A) {
          B(0, N + 0.095, 0.133, V + 0.314, 0.055, 0.266, g), B(0, N + 0.171, 0.133, V + 0.314, 0.119, 0.268, k, V, 0.012);
          for (let j of be) B(j * V * 0.355, N + 0.365, 0.063, 0.081, 0.635, 0.087, g);
        } else if (x) {
          B(0, N - 0.064, 0.087, V, 0.114, 0.073, 2248574);
          for (let j = -3; j <= 3; j++) st(j * V * 0.138, N - 0.064, 0.129, 0.062, Li, 4);
        } else if (b) for (let j of [-0.186, 0.124]) B(0, N + j, 0.051, V, 0.081, 0.089, no);
        else p && (B(0, N - 0.051, 0.058, V, 0.132, 0.109, 2522753), J === 0 && O(M ? 0.977 : 0.699, M ? 1.311 : 1.009, 1, 0.167));
        if (J === 0 && (si(0, 0.044, 0.082, M ? 0.763 : 0.532, M ? 1.161 : 0.875), M)) {
          for (let j of be) B(j * 0.493, 0.632, 0.111, 0.135, 1.267, 0.253, S), B(j * 0.493, 1.186, 0.141, 0.187, 0.152, 0.279, v);
          B(0, 1.333, 0.1, 1.256, 0.175, 0.347, v, 1.317, 0.393), B(0, 1.437, 0.145, 1.329, 0.099, 0.353, S), !h && !l && !p && !A && !x && Ct(1.259, 4, 1.437, 0.152);
        }
        if (J !== 0 || M) for (let j of be) xt(j * V * (M ? 0.264 : 0.332), 0.567, 9e-3, 0.432, 0.104, Ci);
        for (let j of be) B(j * V * 0.467, N * 0.524, 0.024, 0.149, N, 0.181, S), M && B(j * 0.909, 1.265, 0.102, 0.186, 2.37, 0.163, v), xt(j * V * 0.253, N + (h ? 0.232 : 0.176), l ? 0.101 : 0.029, M ? 0.365 : 0.513, 0.155, kr), de([j * V * 0.416, R - 0.818, 0.039], [j * V * 0.416, R - 0.195, 0.281], 0.112, M ? v : g);
        (J < 2 || M) && Ft(0, R - 0.417, 0.163, M ? 0.469 : 0.353, M ? J === 0 ? 0.817 : 1.34 : 0.706);
      });
      }
      B(0, R - 0.361, 0, E - 0.497, 0.219, E - 0.497, M ? v : g, E - 0.044, E - 0.044), B(0, R - 0.232, 0, E - 0.061, 0.132, E - 0.061, o), B(0, R - 0.132, 0, E, 0.169, E, l ? g : h ? 8728097 : M || f ? S : T), h && (Vo(E + 0.054, R - 0.032), Vo(C + 0.425, N + 0.231));
      let G = M ? 9 : 8;
      for (let V = 0; V < G; V++) {
        let J = E * ((V + 0.5) / G - 0.5);
        if (p || !l && (M || f)) for (let j = 0; j < 5; j++) B(J, R - 0.025, (j - 2) * E / 5, E / G - 0.011, 0.05, E / 5 - 0.013, me(p ? 14527093 : h ? 12099187 : v, 0.83 + 0.26 * re()));
        else B(J, R - 0.025, 0, E / G - 0.011, 0.05, E - 0.037, me(l ? 7885638 : Yt, 0.89 + 0.17 * re()));
      }
      if (Oe(E - 0.162, E - 0.162, (V, J) => {
        if(M&&civicKeep){
          const run=V-.645;
          B(0,R-.009,0,run+.088,.116,.144,S);
          if(l||h||p||w)Ea(run,R+.023,5,.153);
          else Ct(run,4,R+.023,.153);
          return;
        }
        B(0, R - 9e-3, 0, V + 0.144, 0.116, 0.144, l || h ? g : M || f ? S : g), l || h || p || w ? Ea(V, R + 0.023, M ? 7 : 5, 0.153) : Ct(V, M ? 6 : 4, R + 0.023, 0.153, !M && !f);
        let j = V * 0.5;
        if (B(j, R + 0.158, 0, 0.178, 0.394, 0.18, l || h ? g : M ? S : g), B(j, R + 0.338, 0, 0.2, 0.049, 0.2, h ? lt : F), J === 2 && !M && !c && Qt(-j + (m ? 0.076 : 0), R + (m ? 0.757 : 0.354), m ? -0.076 : 0, 0.693, 0.52 - J * Mt), M && !h) for (let ae = -2; ae <= 2; ae++) B(ae * 0.515, R - 0.312, 0, 0.173, 0.213, 0.167, l ? T : S);
      }), M || c) {
        if(M&&civicKeep)cvBoroughCitadelTurrets();
        let V = M ? 0.293 : 0.184, J = M ? 1.211 : 0.781;
        for (let j of be) for (let ae of be) {
          let fe = R + (ae < 0 ? c ? 0.788 : 0.371 : 0.241);
          if(!(M&&civicKeep))ka(J * j, J * ae, fe, V, ae < 0 && c);
          ae < 0 && Qt(J * j, fe + (c ? V * 2.413 : m ? 0.51 : 0.263), J * ae, 0.752, 0.052, j);
        }
      }
    }
    function Wo(M, E, C, R, N) {
      ne(M, E, C, () => {
        for (let W = 0; W < R; W++) for (let G = 0; G < R - W; G++) {
          let V = (G - (R - W - 1) / 2) * 0.211, J = 0.122 + W * 0.184, j = N - 0.09 * re(), ae = (fe) => Array.from({ length: 8 }, (Ue, rt) => [V + 0.108 * Math.sin(rt * di / 8), J + 0.108 * Math.cos(rt * di / 8), fe]);
          nt(ae(-j / 2), ae(j / 2), me(7094055, 0.93 + 0.28 * re()), 0.24);
          for (let fe of be) st(V, J, fe * (j / 2 + 4e-3), 0.1, 15118966, 8), st(V, J, fe * (j / 2 + 9e-3), 0.055, Yt, 8), st(V, J, fe * (j / 2 + 0.012), 0.035, 14129746, 8);
        }
      });
    }
    function Ra() {
      ne(-0.303, -0.354, Mt, () => {
        B(0, 0.074, 0, 0.927, 0.144, 1.038, g), Qe(0.977, 1.042, 0.123, 0.827, 1, true), B(0, 0.477, -0.474, 0.949, 0.837, 0.067, Yt), ne(0, -0.517, Math.PI, () => xt(0, 0.326, 0, 0.41, 0.189));
        for (let M = 0; M < 5; M++) B(0.439, 0.273 + M * 0.139, 0, 0.081, 0.128, 1.033, me(T, 0.8 + re() * 0.4));
        ge(1.007, 1.083, 0.966, 0.513), Ft(0.416, 0.871, 0.528, 0.215, 0.438);
      }), Wo(-0.389, 0.554, 8e-3, 4, 0.692), Wo(0.595, -0.355, Mt, 3, 0.582), oe(0.589, 0.165, 0.577, 0.2, 0.294, g, 0.17, 9), oe(0.589, 0.32, 0.577, 0.166, 0.027, F, void 0, 9), oe(0.589, 0.339, 0.577, 0.092, 0.018, Yt, void 0, 9), Lt(-0.925, 0.439, 0.827, Mt, 0.367), f && ne(0.535, -0.378, 0, () => {
        for (let M of be) B(0, 0.655, M * 0.361, 0.117, 1.296, 0.106, g), de([0, 0.667, M * 0.345], [0, 1.116, 0], 0.079, T);
        B(0, 1.211, 0, 0.151, 0.154, 1.061, T), ne(0.091, 0, Mt, () => fs(0, 1.083, 0, 0.29)), c && ge(0.424, 0.699, 1.446, 0.373);
      });
    }
    function fs(M, E, C, R) {
      for (let N = 0; N < 12; N++) {
        let W = (G) => [M + R * Math.cos(G * di / 12), E + R * Math.sin(G * di / 12), C];
        de(W(N), W(N + 1), 0.062, g, 0.078), N % 2 === 0 && de([M, E, C], W(N), 0.029, F);
      }
      st(M, E, C + 0.039, 0.075, Di, 8), st(M, E, C + 0.042, 0.041, lt, 8);
    }
    function If() {
      for (let M = 0; M < 13; M++) {
        let E = (re() - 0.5) * 1.194, C = -0.64 + re() * 0.673, R = 0.79 + re() * 0.837 - Math.abs(E) * 0.471;
        oe(E, R * 0.5, C, 0.356, R, me(8026485, 0.64 + re() * 0.58), 0.097 + re() * 0.145, 5);
      }
      B(-0.15, 0.486, 0.24, 0.955, 0.972, 0.73, Ci, 0.719, 0.656);
      for (let M of be) {
        de([-0.15 + M * 0.465, 0.016, 0.607], [-0.15 + M * 0.361, 1.02, 0.607], 0.134, T), de([-0.15 + M * 0.43, 0.578, 0.606], [-0.15 + M * 0.181, 0.945, 0.606], 0.081, g), B(-0.15 + M * 0.188, 0.053, 0.479, 0.042, 0.065, 0.982, Di);
        for (let E of [0.221, 0.813]) B(-0.15 + M * (0.469 - E * 0.117), E, 0.606, 0.154, 0.057, 0.177, Di);
      }
      for (let M = 0; M < 4; M++) B(-0.15, 0.033, 0.449 + M * 0.151, 0.591, 0.061, 0.083, g);
      B(-0.15, 1.015, 0.612, 1.124, 0.152, 0.172, T), B(-0.15, 1.11, 0.612, 1.193, 0.053, 0.22, F);
      for (let M = 0; M < 5; M++) B(-0.15, 1.045 + M * 0.014, 0.518 - M * 0.123, 1.014, 0.068, 0.113, M % 2 ? Yt : T);
      for (let M of be) for (let E = 0; E < 4; E++) {
        let C = 0.28 + re() * 0.311;
        oe(M * (0.661 + 0.156 * re()), C / 2, 0.164 - E * 0.204, 0.161, C, E % 3 ? v : 7368039, 0.052, 5);
      }
      B(-0.15, 0.908, 0.69, 0.056, 0.127, 0.047, g), B(-0.15, 0.808, 0.716, 0.107, 0.167, 0.117, kr);
      for (let M of [0.717, 0.899]) B(-0.15, M, 0.715, 0.145, 0.039, 0.145, Di);
      if (ne(0.639, 0.574, 0.26, () => {
        for (let M of be) fs(M * 0.16, 0.14, 0.204, 0.122);
        B(0, 0.331, 0, 0.394, 0.297, 0.357, T, 0.529, 0.414);
        for (let M of [0.245, 0.461]) B(0, M, 0, M + 0.138, 0.049, 0.428, Di);
        for (let M = 0; M < 8; M++) oe((re() - 0.5) * 0.327, 0.472, (re() - 0.5) * 0.27, 0.098, 0.09 + re() * 0.13, M % 2 ? lt : v, 0.032, 5);
      }), a) Qt(0.551, 0.851, -0.162, 0.698);
      else {
        let M = f ? 1.85 : 1.269;
        for (let E of be) de([0.551, 0.012, -0.139 + E * 0.427], [0.551, M, -0.173 + E * 0.141], 0.129, g), B(0.551, 0.197, -0.139 + E * 0.427, 0.191, 0.392, 0.173, S);
        B(0.551, M, -0.102, 0.171, 0.133, 0.953, T), B(0.551, M * 0.5, 0.304, 0.023, M, 0.019, Yt), ne(0.682, -0.102, Mt, () => fs(0, M - 0.151, 0, 0.317)), c && (B(0.54, M + 0.261, -0.143, 0.526, 0.259, 0.546, T), ne(0.54, -0.143, 0, () => ge(0.562, 0.584, M + 0.393, 0.422))), Qt(0.551, c ? M + 0.712 : M, -0.154, 0.581);
      }
    }
    function qo() {
      ne(-0.142, -0.316, Mt, () => {
        Ne(1.038, 1.393, 0.123), Qe(1.038, 1.393, 0.13, 0.953, 2), si(-0.149, 0.139, 0.73, 0.409, 0.819), ne(0, -0.698, Math.PI, () => xt(0.188, 0.407, 0, 0.427, 0.197)), ne(0.52, 0, Mt, () => {
          for (let M of be) xt(0.342 * M, 0.397, 0, 0.443, 0.219, Lm);
        }), ge(1.092, 1.44, 1.081, 0.597), f && (Q(0.183, 1.994, 0.437, 0.241), c && (Q(0.183, 2.249, 0.064, 0.241), Ge(-0.429, 1.304, -0.116, -Mt)));
      }), ne(-0.483, 0.272, 0, () => {
        B(0, 0.429, 0, 0.753, 0.86, 0.733, v), B(0, 1.081, 0, 0.759, 0.445, 0.742, v, 0.44, 0.456), B(0, 1.655, 0, 0.421, 0.902, 0.421, v, 0.349, 0.344), Q(0, c ? 2.439 : 2.198, 0, 0.393);
        for (let M = 0; M < 4; M++) B(0, 1.372 + M * 0.17, 0, 0.439, 0.043, 0.439, M === 3 && c ? lt : S);
        for (let M of be) B(M * 0.331, 0.475, 0.346, 0.131, 0.947, 0.176, S);
        pi(0, 0.135, 0.387, 0.545, 0.622, Ci), pi(0, 0.139, 0.398, 0.423, 0.49, Lm);
        for (let M = 0; M < 6; M++) oe((M - 2.5) * 0.061, 0.27, 0.419, 0.061, 0.167 + re() * 0.209, M % 2 ? kr : jt, 0, 5);
        B(0, 0.089, 0.385, 0.642, 0.163, 0.331, S), B(0, 0.828, 0.387, 0.773, 0.097, 0.145, S), gt(0, 1.016, 0.367, 0.125);
      }), oe(0.429, 0.165, 0.587, 0.19, 0.33, g, 0.159, 8), B(0.429, 0.355, 0.587, 0.336, 0.091, 0.23, Di, 0.198, 0.19), B(0.429, 0.419, 0.587, 0.186, 0.142, 0.146, Di, 0.268, 0.163), B(0.416, 0.509, 0.587, 0.446, 0.088, 0.172, Di), zt(0.734, -0.662, 1.11);
    }
    function Rs(M, E, C, R) {
      let N = Math.ceil(M / 0.233);
      for (let W = 0; W < N; W++) {
        let G = M * (W / N - 0.5), V = G + M / N, J = W % 2 ? Li : R, j = (ae, fe) => [ae, C - fe * 0.271 - 0.068 * Math.sin(fe * Math.PI), fe * E];
        for (let ae = 0; ae < 3; ae++) pe(J, j(G, ae / 3), j(V, ae / 3), j(V, (ae + 1) / 3), j(G, (ae + 1) / 3));
        pe(J, j(G, 1), j(V, 1), [V, C - 0.369, E], [(G + V) / 2, C - 0.438, E], [G, C - 0.369, E]);
      }
      B(0, C - 0.281, E - 0.017, M + 0.038, 0.057, 0.052, g);
      for (let W of be) B((M / 2 - 0.044) * W, (C - 0.267) / 2, E - 0.065, 0.061, C - 0.267, 0.058, g);
    }
    function Pf() {
      ne(-0.308, -0.311, 0, () => {
        if (Ne(1.754, 1.726, 0.163), Qe(1.754, 1.726, 0.167, 1.261, 3), ge(1.841, 1.834, 1.428, 0.752, k, true), f) {
          if (B(0, 2.063, 0, 0.676, 0.646, 0.693, y), B(0, 2.36, 0, 0.721, 0.117, 0.741, o), Oe(0.676, 0.693, () => xt(0, 2.041, 0.01, 0.262, 0.125)), ce(2.406, 0.607, 0.642, k, 4), c) for (let M of be) ne(M * 0.744, -0.739, 0, () => {
            oe(0, 0.992, 0, 0.216, 1.99, S, 0.209, 8), ce(1.993, 0.282, 0.517);
          });
          Qt(0, 2.944, 0, 0.686);
        } else Qt(0, a && p ? 1.702 : 2.133, 0, 0.673);
        Oe(1.754, 1.726, (M, E) => {
          if (E > 1) {
            si(0, 0.159, 0.032, 0.459, 0.824);
            for (let C of be) xt(C * 0.58, 0.485, 0.016, 0.542, 0.22);
            return;
          }
          Rs(M + 0.067, 0.619, 1.365, E === 0 ? o : 14243116), B(0, 0.289, 0.674, M - 0.217, 0.494, 0.368, Yt), B(0, 0.531, 0.674, M - 0.166, 0.066, 0.44, F), B(0, 0.154, 0.862, M - 0.184, 0.045, 0.049, g);
          for (let C = 0; C < 4; C++) {
            let R = (C - 1.5) * 0.379;
            B(R, 0.585, 0.809, 0.359, 0.115, 0.042, T), B(R - 0.164, 0.586, 0.678, 0.035, 0.128, 0.321, T);
            for (let N = 0; N < 6; N++) {
              let W = [14365474, 15644213, 9025586, 8465239][(E + C) % 4];
              oe(R + (N % 3 - 1) * 0.103, 0.624 + re() * 0.062, 0.599 + Math.floor(N / 3) * 0.121, 0.067, 0.103, W, 0.038, 5);
            }
          }
        });
      }), zt(0.878, 0.951, 0.988), zt(1.208, 0.857, 0.746), Ot(0.441, -1.312, 0.269);
    }
    function Ia(M, E, C, R, N) {
      st(M, E, C, R, 3154986, 10), st(M, E, C + 8e-3, R * 0.896, F, 10), st(M, E, C + 0.015, R * 0.767, N ? o : 9054243, 10);
      for (let W of be) pe(Li, [M, E, C + 0.018], [M + W * 0.692 * R, E + W * 0.265 * R, C + 0.018], [M + W * 0.319 * R, E + W * 0.633 * R, C + 0.018]);
      st(M, E, C + 0.021, R * 0.29, Di, 6), st(M, E, C + 0.024, R * 0.153, lt, 6);
    }
    function J0(M, E, C, R) {
      let N = R * (a ? 1.096 : 1), W = M * 0.5 + 0.083, G = M * 0.276, V = E * 0.5 + 0.089, J = C + N * 0.343, j = 3745834;
      B(0, C + N * 0.166, 0, M * 0.525, N * 0.385, E * 0.796, j), ge(M * 0.555, E * 0.782, J, R * 0.657, a ? I : f ? 9645607 : 7157553);
      let ae = Math.ceil(E / 0.172);
      for (let fe of be) {
        for (let rt = 0; rt < ae; rt++) {
          let ii = V * (2 * rt / ae - 1), Fi = ii + 2 * V / ae, Ni = me(a ? 8738614 : 4207416, 0.787 + 0.563 * (rt * 7 % 11) / 11);
          pe(Ni, [fe * W, C, ii], [fe * W, C, Fi], [fe * G, J - 0.118, Fi * 0.808], [fe * G, J - 0.118, ii * 0.808]);
        }
        B(fe * W, C - 0.036, 0, 0.082, 0.12, V * 2, j), B(fe * W, C + 9e-3, 0, 0.093, 0.03, V * 2, F), B(fe * G, J - 0.078, 0, 0.048, 0.145, E * 0.862, T);
        for (let rt of be) pe(g, [0, C, fe * V], [rt * W, C, fe * V], [rt * G, J - 0.118, fe * V * 0.808], [0, J - 0.118, fe * V * 0.808]), de([fe * W, C + 0.025, rt * V], [fe * G, J - 0.095, rt * V * 0.808], 0.056, F);
        ne(0, 0, fe * Mt, () => {
          let rt = E > 2.3 ? 5 : 4;
          for (let ii = 0; ii < rt; ii++) Ia((ii - (rt - 1) / 2) * 0.333, C - 0.128, W + 0.046, 0.153, ii % 2);
        });
        let Ue = E * 0.391 + 0.116;
        B(0, C + N - 0.077, fe * (Ue - 0.02), 0.137, 0.112, 0.158, j), de([0, C + N - 0.097, fe * (Ue - 0.087)], [0, C + N + 0.111, fe * (Ue + 0.052)], 0.095, T), B(0, C + N + 0.104, fe * (Ue + 0.119), 0.106, 0.103, 0.203, F, 0.069, 0.158), B(0, C + N + 0.102, fe * (Ue + 0.187), 0.109, 0.061, 0.097, lt);
      }
    }
    function or(M, E, C) {
      B(M, E - 0.063, C, 0.03, 0.16, 0.031, g), oe(M, E - 0.158, C, 0.117, 0.139, 15613465, 0.083, 6), oe(M, E - 0.264, C, 0.081, 0.073, 14175004, 0.117, 6), B(M, E - 0.293, C, 0.124, 0.042, 0.128, lt), B(M, E - 0.367, C, 0.029, 0.107, 0.032, 11216668);
    }
    function Jl(M, E, C, R) {
      ne(M, E, 0, () => {
        for (let N of be) {
          B(N * C * 0.38, R * 0.5, 0, 0.092, R, 0.103, 10890530), B(N * C * 0.38, 0.138, 0, 0.164, 0.268, 0.164, v, 0.121, 0.121), B(N * C * 0.38, R - 0.109, 0, 0.126, 0.064, 0.148, lt), or(N * C * 0.379, R - 0.056, 0.119);
          for (let W of be) {
            let G = C * 0.53 * N;
            pe(2517077, [0, R + 0.22, 0], [G, R + 0.273, 0], [G, R + 0.118, W * 0.18], [0, R - 0.016, W * 0.18]), de([0, R - 0.016, W * 0.18], [G, R + 0.118, W * 0.18], 0.035, lt);
          }
        }
        B(0, R - 0.061, 0, C, 0.148, 0.162, g), B(0, R + 0.037, 0, C * 0.924, 0.072, 0.227, 12661278), B(0, R + 0.078, 0, 0.23, 0.241, 0.209, 2185816), st(0, R + 0.056, 0.116, 0.074, jt, 6);
      });
    }
    function Pa(M, E, C, R, N) {
      ne(M, E, 0, () => {
        for (let G of be) B(G * C * 0.496, N * 0.478, R - 0.014, 0.047, N * 0.953, 0.047, g), oe(G * C * 0.496, N * 0.966, R - 0.014, 0.051, 0.138, lt, 0.012, 5);
        let W = (G, V) => [G * C, N * (1 - 0.143 * V - 0.084 * Math.sin(V * Math.PI) + 0.31 * V * G * G), V * R];
        for (let G = 0; G < 7; G++) {
          let V = G / 7 - 0.5, J = (G + 1) / 7 - 0.5, j = G % 2 ? 16768674 : 12013098;
          for (let Ue = 0; Ue < 3; Ue++) pe(j, W(V, Ue / 3), W(J, Ue / 3), W(J, (Ue + 1) / 3), W(V, (Ue + 1) / 3));
          let [ae, fe] = [W(V, 1), W(J, 1)];
          pe(j, ae, fe, [fe[0], fe[1] - 0.081, R], [(fe[0] + ae[0]) * 0.5, (ae[1] + fe[1]) * 0.5 - 0.135, R], [ae[0], ae[1] - 0.081, R]);
        }
      });
    }
    function O(M, E, C, R) {
      let N = M / C;
      for (let W = 0; W < C; W++) {
        let G = N * (W + 0.5 - C * 0.5);
        for (let V of be) {
          let J = G + V * N * 0.5;
          pe(y, [G, E, R], [J, E, R], [J, E - 0.445, R], [G + V * N * 0.344, E - 0.224, R]), pe(x ? 2512523 : 4034963, [G, E - 0.027, R + 6e-3], [G + V * N * 0.344, E - 0.224, R + 6e-3], [J, E - 0.445, R + 6e-3], [G + V * N * 0.293, E - 0.206, R + 6e-3]);
        }
        B(G - N * 0.49, E - 0.327, R - 0.026, 0.102, 0.652, 0.111, S);
      }
      B(M * 0.49, E - 0.327, R - 0.026, 0.102, 0.652, 0.111, S);
    }
    function ee(M, E, C, R, N = h) {
      if (l) return J0(M, E, C, R);
      if (ge(M, E, C, R, k, N), p) for (let W of be) B(W * M * 0.5, C + 0.109, 0, 0.154, 0.091, E + 0.168, 2656130), B(0, C + 0.111, W * E * 0.5, M + 0.185, 0.087, 0.147, 2656130);
      else if (h) for (let W of be) for (let G of be) or(W * (M * 0.5 + 0.055), C + 0.013, G * (E * 0.5 - 0.113)), de([W * (M * 0.5 - 0.018), C - 0.242, G * (E * 0.5 - 0.113)], [W * (M * 0.5 + 0.128), C + 0.054, G * (E * 0.5 - 0.113)], 0.074, g);
    }
    function ve() {
      ne(0, -0.412, 0, () => {
        Ne(2.398, 1.456, 0.236), Qe(2.398, 1.456, 0.247, 1.115, 3), Oe(2.398, 1.456, (M, E) => {
          if (E % 2 === 0) {
            si(0, 0.238, 0.056, 0.622, 0.931);
            for (let C of be) xt(0.934 * C, 0.528, 0.022, 0.536, 0.167), Ft(0.568 * C, 1.293, 0.037, 0.311, 0.757);
          } else for (let C of be) xt(C * 0.377, 0.467, 0.01, 0.584, 0.233);
        }), ne(0, 0, Mt, () => ee(1.533, 2.441, 1.412, 0.826)), ne(0, 0.714, 0, () => {
          Qe(0.943, 0.428, 0.21, 1.16, 1, true), ge(0.991, 0.511, 1.409, 0.46), p && (O(0.991, 1.434, 1, 0.275), Rs(1.079, 0.465, 1.419, 11881261)), !p && !h && gt(0, 1.567, 0.309, 0.126);
        });
        for (let M of be) ne(M * 0.988, -0.323, 0, () => {
          if (a) {
            for (let C = 0; C < 6; C++) {
              let R = 1.036 + 0.178 * re();
              oe(M * 0.375, R * 0.5, -0.375 + C * 0.142, 0.082, R, C % 2 ? Yt : g, 0.082, 6), oe(M * 0.375, R + 0.091, -0.375 + C * 0.142, 0.082, 0.182, 14923387, 0, 6);
            }
            B(M * 0.266, 1.222, 0.087, 0.096, 2.452, 0.093, g), Qt(M * 0.266, 2.374, 0.087, 0.876, 0.11, M);
            return;
          }
          if (t === 2) {
            Qe(0.612, 0.574, 0.017, 1.915, 1);
            for (let C of be) ne(C * 0.314, 0, C * Mt, () => xt(0, 0.685, 0, 0.54, 0.206));
            ge(0.658, 0.642, 1.918, 0.477, k, true), Qt(0, 2.365, 0, 0.621, 0.51, M);
            return;
          }
          if (c) {
            ka(0, 0, 2.483, 0.357, true), Qt(0, 3.309, 0, 0.681, 0.42, M);
            return;
          }
          let E = 0.65;
          B(0, 1.052, 0, E, 2.104, E, v), B(0, 1.886, 0, E + 0.12, 0.093, E + 0.12, o), B(0, 2.044, 0, E + 0.158, 0.152, E + 0.158, S), Oe(E, E, (C) => Ct(C, 2, 2.114, 0.126));
          for (let C of be) ne(C * 0.329, 0, C * Mt, () => {
            B(0, 0.302, 0, 0.672, 0.148, 0.103, S), xt(0, 0.682, 0.012, 0.668, 0.121, Ci);
          });
          Qt(0, 2.084, 0, 0.736, 0.52, M);
        });
      });
      for (let M = 0; M < 3; M++) B(0, 0.043 + M * 0.069, 0.999 - 0.137 * M, 1.13 - M * 0.089, 0.086, 0.161, S);
      h && Jl(0, 1.088, 1.149, 1.17);
      for (let M of be) Lt(M * 1.288, 0.733, 1.096, Mt, 0.547), ne(M * 0.936, 0.864, 0.227, () => {
        B(0, 0.369, 0, 0.117, 0.729, 0.122, g), B(0, 0.606, 0, 0.554, 0.126, 0.131, Yt), oe(0, 0.803, 0, 0.122, 0.24, 13142342, 0.112, 7), oe(0, 0.919, 0, 0.134, 0.091, Di, 0.081, 8);
        for (let [E, C, R] of [[0.248, lt, 0.088], [0.226, o, 0.099]]) pe(C, [-E, 0.644, R], [E, 0.644, R], [E * 0.849, 0.362, R], [0, 0.178, R], [-E * 0.849, 0.362, R]);
        gt(0, 0.479, 0.113, 0.119);
      });
    }
    function he(M, E, C, R) {
      ne(M, E, C, () => {
        let N = 0.323 + R;
        for (let G of be) de([G * R * 0.641, 0.016, 0], [0, N + 0.117, 0], 0.065, Yt);
        de([0, 0.019, -0.275], [0, N, -0.018], 0.059, g);
        let W = (G) => Array.from({ length: 12 }, (V, J) => [R * Math.cos(J * di / 12), N + R * Math.sin(J * di / 12), G]);
        nt(W(-0.045), W(0.059), Yt, 0.32), st(0, N, -0.045, R, T);
        for (let [G, V] of [g, Li, 14234402, Li, 14234402].entries()) st(0, N, 0.063 + 6e-3 * G, R * (1 - G * 0.193), V, 16);
      });
    }
    function ue() {
      ne(-0.677, -0.059, Mt, () => {
        Ne(2.264, 0.946, 0.103), Qe(2.264, 0.946, 0.137, 1.076, 3, true), B(0, 0.651, -0.415, 2.197, 1.108, 0.09, Yt), ne(0, -0.464, Math.PI, () => {
          for (let M of be) xt(0.737 * M, 0.437, 0, 0.428, 0.209);
          Ft(0, 1.134, 5e-3, 0.313, 0.661);
        }), B(0, 0.338, 0.467, 2.148, 0.376, 0.042, T), B(0, 0.528, 0.477, 2.268, 0.059, 0.068, F), ne(0, 0, Mt, () => ee(1.016, 2.275, 1.215, 0.643, h || f)), p && O(2.264, 1.221, 3, 0.501);
        for (let M of be) Ft(M * 0.689, 1.204, 0.503, 0.238, 0.501);
        Ot(0, -0.209, 0.429, 0.139);
      }), Lt(0.718, -1.257, 1.281, 0, 0.709), Lt(1.329, -0.653, 1.087, Mt, 0.647), he(0.464, -0.773, 0.181, 0.354), he(1.056, -0.389, 0.018, 0.329), he(0.721, 0.581, 0.358, 0.409), h && Jl(0.475, 1.077, 0.793, 0.899), p && Pa(-0.711, 1.033, 0.984, 0.261, 1.272), Lt(-0.46, 1.311, 1.617, 0, 0.41), zt(-0.091, 0.867, 0.983), f ? ne(-0.667, -0.973, 0, () => {
        B(0, 1.654, 0, 0.542, 1.123, 0.558, v), Oe(0.542, 0.558, (M) => {
          Gi(M, 1.236, 0.926, 3e-3), xt(0, 1.795, 9e-3, 0.274, 0.112, Ci);
        }), B(0, 2.156, 0, 0.633, 0.103, 0.634, o), c ? ce(2.218, 0.557, 0.693, k, 4) : Oe(0.568, 0.561, (M) => Ct(M, 2, 2.186)), Qt(0, c ? 2.863 : 2.206, 0, 0.679);
      }) : Qt(-0.667, p && a ? 1.407 : 1.647, -1.063, 0.804);
    }
    function Xe(M, E, C) {
      ne(M, E, 0.068, () => {
        B(0, 0.568, -0.162, 0.367, 0.319, 0.644, C, 0.294, 0.651);
        for (let R of be) B(R * 0.116, 0.26, 0.012, 0.086, 0.52, 0.093, C), B(R * 0.116, 0.057, 0.012, 0.094, 0.12, 0.121, Ci);
        de([0, 0.606, -0.047], [0, 0.912, 0.15], 0.28, C, 0.255), de([0, 0.749, -0.133], [0, 1.015, 0.046], 0.094, Ci, 0.109), de([0, 0.931, 0.112], [0, 0.829, 0.412], 0.21, C, 0.173), de([0, 0.842, 0.372], [0, 0.814, 0.453], 0.154, Ci, 0.153);
        for (let R of be) oe(R * 0.061, 1.057, 0.094, 0.039, 0.141, C, 9e-3, 5), B(R * 0.105, 0.945, 0.225, 0.024, 0.04, 0.036, Ci);
        B(0, 0.866, 0.331, 0.188, 0.189, 0.039, Yt);
      });
    }
    function ot() {
      ne(0, -0.533, 0, () => {
        B(0, 0.058, 0, 2.433, 0.124, 1.509, Yt), B(0, 0.638, -0.636, 2.414, 1.172, 0.116, g), Qe(2.408, 1.361, 0.122, 1.19, 3, true), ne(0, -0.701, Math.PI, () => {
          for (let M = -1; M <= 1; M++) B(0.801 * M, 0.674, 0, 0.674, 0.899, 0.043, T), xt(0.801 * M, 0.566, 0.029, 0.416, 0.248);
        });
        for (let M of be) {
          B(M * 1.186, 0.611, 0, 0.072, 1.084, 1.217, T);
          for (let E = 0; E < 2; E++) de([M * 1.226, 0.216, (E - 0.5) * 1.079], [M * 1.226, 1.071, (0.5 - E) * 1.079], 0.068, g);
          B(M * 0.401, 0.362, 0, 0.06, 0.667, 1.361, T);
        }
        if (B(0, 0.371, 0.677, 2.402, 0.417, 0.077, T), B(0, 0.573, 0.686, 2.441, 0.059, 0.113, F), Xe(-0.811, 0.648, 10440235), Xe(0.024, 0.653, Li), ne(0, 0, Mt, () => ee(1.427, 2.428, 1.312, 0.743)), p && (O(2.408, 1.298, 3, 0.722), Pa(0.814, 0.708, 0.838, 0.74, 1.309)), !a && !l && Ge(0.317, 1.552, 0.579, 0), f) {
          l || Ge(-0.619, 1.552, 0.579, 0);
          for (let M of be) B(M * 1.179, 0.586, 0.686, 0.167, 1.197, 0.205, S), B(M * 1.179, 1.168, 0.686, 0.193, 0.175, 0.236, v);
          c && ne(-0.223, 0, 0, () => {
            oe(0, 2.014, 0, 0.246, 0.708, S, 0.231, 8), oe(0, 2.268, 0, 0.272, 0.105, o, void 0, 8), ce(2.38, 0.353, 0.572);
          });
        }
        Ft(1.141, 1.287, 0.711, 0.251, 0.551);
      });
      for (let M of be) Lt(M * 1.236, 0.723, 1.143, Mt, 0.448);
      Lt(-0.684, 1.295, 1.091, 0, 0.448), h && Jl(0.121, 1.079, 0.837, 1.095);
      for (let M = 0; M < 3; M++) {
        let E = 0.147 + (M === 2 ? 0.245 : 0), C = 0.613 + (M === 2 ? 0.175 : 0.343 * M);
        B(0.974, E, C, 0.483, 0.264, 0.321, 14920516);
        for (let R of be) B(0.974 + 0.128 * R, E, C, 0.032, 0.273, 0.33, Yt);
      }
      B(-0.791, 0.17, 0.83, 0.703, 0.282, 0.291, T), B(-0.791, 0.314, 0.83, 0.624, 0.016, 0.216, 4693928);
    }
    function je() {
      ne(-0.233, -0.617, 0, () => {
        Ne(1.968, 1.061, 0.127), Qe(1.968, 1.061, 0.135, 1.119, 2, true), B(0, 0.653, -0.467, 1.973, 1.151, 0.089, T);
        for (let M of be) B(0.954 * M, 0.653, 0, 0.066, 1.151, 1.063, Yt), ne(0.484 * M, -0.522, Math.PI, () => xt(0, 0.479, 0, 0.481, 0.313)), ne(0.991 * M, 0, M * Mt, () => fs(0, 0.688, 0.067, 0.356));
        c && (Qe(2.094, 1.144, 1.284, 0.565, 4), Oe(2.094, 1.144, (M, E) => {
          let C = E % 2 ? 2 : 4;
          for (let R = 0; R < C; R++) xt(M * ((R + 0.5) / C - 0.5), 1.367, 9e-3, 0.286, 0.17);
        }), Q(-0.621, 2.658, -0.184, 0.275)), ne(0, 0, Mt, () => ee(1.142, 2.063, c ? 1.857 : 1.257, 0.679)), p && O(1.968, 1.257, 2, 0.571), Ft(0, 1.219, 0.611, 0.356, 0.566), Ot(-0.665, 0.111, 0.383, 0.149), zt(0.447, 0.259, 1.278, 0.149);
      }), Wo(-0.88, 0.713, 0.066, 3, 1.105), p && Pa(-0.879, -0.04, 0.852, 0.629, 1.231), ne(0.932, 0.16, -0.036, () => {
        B(0, 0.064, 0, 0.713, 0.143, 0.742, g), B(0, 1.116, 0, 0.178, 2.223, 0.19, T);
        for (let M of be) de([0, 0.145, M * 0.42], [0, 1.387, 0], 0.116, g), B(0, 0.442, M * 0.34, 0.103, 0.696, 0.126, Yt);
        if (de([0, 1.939, -0.565], [0, 2.214, 1.011], 0.12, g), de([0, 1.291, 0], [0, 2.151, 0.732], 0.096, T), de([0, 0.537, 0.939], [0, 2.236, 0.939], 0.023, Yt), h) {
          de([-0.26, 2.183, 0.817], [0.26, 2.183, 0.817], 0.067, g);
          for (let M of be) or(M * 0.219, 2.172, 0.817);
        }
        B(0, 2.081, -0.523, 0.234, 0.308, 0.276, v), B(0, 1.852, 0, 0.217, 0.139, 0.251, o), Ot(0, 0.939, 0.384, 0.228), ne(0.179, 0, Mt, () => fs(0, 0.779, 0, 0.462));
      }), ne(-0.141, 0.717, 0.391, () => {
        fs(0, 0.391, 0, 0.378), fs(0, 0.391, -0.298, 0.378), B(0, 0.393, -0.141, 0.083, 0.096, 0.536, Di);
      });
    }
    function _e() {
      ne(-0.043, -0.379, 0, () => {
        if (Ne(1.917, 1.753, 0.23), Qe(1.933, 1.756, 0.234, 1.281, 3), Oe(1.933, 1.756, (M, E) => {
          for (let C = -1; C <= 1; C++) xt(M * C / 3, 0.461, 0.021, 0.865, 0.253, C === 0 ? 16220213 : kr), B(M * (C - 0.492) / 3, 0.857, 0.052, 0.099, 1.322, 0.188, S);
        }), ge(1.975, 1.8, 1.555, 1.058), c) {
          ne(0, -0.273, 0, () => {
            oe(0, 2.436, 0, 0.493, 1.261, S, 0.475, 8);
            for (let M = 0; M < 8; M++) ne(0, 0, M * di / 8, () => xt(0, 2.589, 0.452, 0.398, 0.133));
            oe(0, 3.077, 0, 0.571, 0.117, lt, 0.567, 8), ce(3.125, 0.678, 1.262);
          });
          for (let M of be) for (let E of [-0.27, 0.474]) B(M * 1.235, 0.831, E, 0.152, 1.654, 0.157, S), de([M * 1.237, 1.468, E], [M * 0.755, 1.988, E], 0.142, v), oe(M * 1.235, 1.742, E, 0.143, 0.461, k, 0, 4);
        }
        for (let M of be) ne(1.076 * M, -0.612, 0, () => {
          oe(0, 0.996, 0, 0.282, 1.958, S, 0.237, 8), oe(0, 1.847, 0, 0.272, 0.123, lt, void 0, 8), ce(1.986, 0.36, 0.695);
        });
      }), ne(0, 0.726, 0, () => {
        Ne(1.112, 0.952, 0.182), B(0, 1.416, 0, 1.027, 2.695, 0.914, S), si(0, 0.157, 0.469, 0.569, 1.009);
        for (let M = 0; M < 2; M++) B(0, 0.056 + 0.087 * M, 0.705 - M * 0.118, 0.973 - M * 0.078, 0.123, 0.159, S);
        for (let M of [1.294, 2.176, 2.721]) B(0, M, 0, 1.137, 0.103, 1.039, F);
        Oe(1.027, 0.914, (M, E) => {
          B(-M * 0.456, 1.388, 0, 0.117, 2.652, 0.137, v);
          for (let C of be) xt(C * 0.162, 2.279, 0.013, 0.337, 0.168, Ci);
          E % 2 === 1 && (Ft(0, 1.264, 0.037, 0.374, 0.916), xt(0, 1.426, 5e-3, 0.562, 0.245));
        }), st(0, 1.737, 0.473, 0.347, g, 20), st(0, 1.737, 0.479, 0.311, o, 20);
        for (let M = 0; M < 8; M++) {
          let E = M * di / 8;
          st(0.195 * Math.cos(E), 1.737 + 0.195 * Math.sin(E), 0.493, 0.072, M % 2 ? kr : Li, 8);
        }
        gt(0, 1.737, 0.502, 0.126), ce(2.763, 0.833, 1.121, k, 4), oe(0, p ? 3.775 : 3.992, 0, 0.023, 0.366, lt, void 0, 6), gt(0, p ? 3.878 : 4.119, 0.021, 0.128);
      });
    }
    function cvVillageCottages(M) {
      // Two scaled dwellings, a shared threshold and a little brick well,
      // all tucked into the same already-occupied two-tile civic lot.
      const slate = r === "food" ? 0x775c43 : r === "stone" ? 0x57636f : 0x694b3b;
      for (const [x,z,angle,W,D,H,roof] of [
        [-.43,-.13,-.09,.78,.91,.91,M],[.43,-.34,.08,.76,.82,1.06,slate]
      ]) ne(x,z,angle,()=>{
        Ne(W,D,.105);
        Qe(W,D,.116,H,2);
        ge(W+.07,D+.09,H+.10,.52,roof);
        Oe(W,D,(K,side)=>{
          if(side===0) {
            si(-.132,.04,.023,.235,.49);
            xt(.15,.386,.024,.207,.164);
            B(-.137,.045,.105,.34,.068,.18,v);
          } else if(side===1||side===2)xt(0,.386,.023,.259,.182);
        });
        Q(W*.25,H+(.48),-.155,.125);
      });
      const bx=-.132,bz=.52;
      oe(bx,.08,bz,.252,.16,v,.228,9);
      oe(bx,.194,bz,.243,.067,S,.223,9);
      oe(bx,.229,bz,.149,.009,0x404e4d,.149,9);
      for(const sign of be) B(bx+sign*.194,.306,bz,.037,.25,.038,g);
      de([bx-.217,.431,bz],[bx+.219,.431,bz],.043,T);
      de([bx,.432,bz],[bx,.277,bz],.022,Di);
      B(-.21,.045,.614,.38,.068,.21,v);
      for(let j=0;j<3;j++)pavement(-.62+j*.17,.74+(j%2)*.05);
      function pavement(xx,zz){B(xx,.023,zz,.149,.035,.167,S);}
    }
    function dt() {
      let M = { food: 11225126, wood: 4219733, gold: 3754352, stone: 5464945 }[r];
      if (n === 1) return cvVillageCottages(M);
      if (n === 2) return ct(M);
      if (r === "wood") return qi(M);
      if (r === "stone") return Ai();
      if (r === "gold") return bi(M);
      Xt();
    }
    function kt(M) {
      ne(-0.067, -0.088, 0, () => {
        Ne(1.36, 1.313, 0.195), Qe(1.36, 1.313, 0.206, 1.05, 2), ge(1.423, 1.39, 1.252, 0.882, M), Q(-0.439, 2.266, -0.331, 0.226), ne(0.612, 0.044, Mt, () => {
          B(0, 1.45, -0.067, 0.397, 0.357, 0.304, y), xt(0, 1.357, 0.093, 0.243, 0.131), ge(0.426, 0.257, 1.657, 0.216, M);
        }), Oe(1.36, 1.313, (E, C) => {
          if (C ? xt(-0.323, 0.54, 0.012, 0.417, 0.176) : si(-0.325, 0.112, 0.02, 0.376, 0.906), xt(0.325, 0.54, 0.013, 0.417, 0.176), C < 2) {
            for (let R of be) B(0.325 + 0.167 * R, 0.719, 0.034, 0.095, 0.347, 0.047, M);
            B(0.325, 0.478, 0.103, 0.508, 0.123, 0.175, Yt), B(0.325, 0.522, 0.196, 0.531, 0.031, 0.022, F);
            for (let R = -2; R <= 2; R++) {
              let N = 0.325 + R * 0.089, W = 0.601 + re() * 0.08;
              oe(N, 0.546, 0.156, 0.082, 0.104, 5535029, 0.047, 5), oe(N, W, 0.156, 0.055, 0.079, R % 2 ? 12530723 : 16101934, 0.033, 5);
            }
          }
        }), Ft(0, 1.681, 0.708, 0.277, 0.383);
      }), zt(0.749, -0.539, 0.903), B(-0.389, 0.045, 0.805, 0.593, 0.09, 0.239, v), B(-0.389, 0.104, 0.712, 0.579, 0.049, 0.219, S);
    }
    function Gt(M, E, C) {
      B(0, C * 0.51, 0, M - 0.081, C * 0.972, E - 0.045, g);
      let R = Math.ceil(M / 0.142);
      for (let N = 0; N < R; N++) B(M * ((N + 0.5) / R - 0.5), C * 0.494, E / 2, M / R - 9e-3, C * 0.86, 0.04, N % 2 ? Yt : T);
      B(0, C * 0.183, E / 2 + 0.013, M, 0.048, 0.051, g), B(0, C - 0.021, 0, M + 0.051, 0.067, E + 0.082, F);
    }
    function ct(M) {
      let E = (C, R, N, W) => {
        for (let G of be) B((C / 2 - 0.054) * G, N / 2, 0, 0.073, N, 0.075, g), oe((C / 2 - 0.054) * G, N + 0.043, 0, 0.057, 0.131, lt, 0.019, 6), ne(0, 0, G === 1 ? 0 : Math.PI, () => Rs(C, G === 1 ? R : 0.348, N, W));
        B(0, N, 5e-3, C, 0.049, 0.062, Yt), ne(0, R - 0.042, 0, () => Gt(C - 0.063, 0.284, 0.461));
      };
      ne(-0.282, -0.59, 0, () => {
        E(1.313, 0.573, 1.376, o);
        for (let C = 0; C < 3; C++) {
          let R = (C - 1) * 0.392;
          B(R, 0.493, 0.692, 0.373, 0.088, 0.034, T), B(R - 0.174, 0.497, 0.534, 0.031, 0.084, 0.32, T);
          for (let N = 0; N < 8; N++) {
            let W = [13580324, 16102705, 8103994][C];
            oe(R + 0.113 * (N % 3 - 1) + (N >= 6 ? 0.051 : 0), N >= 6 ? 0.636 : 0.542, 0.464 + (N >= 6 ? 0.065 : 0.136 * (N % 2)), 0.076, 0.139, me(W, 0.874 + 0.326 * re()), 0.036, 5);
          }
        }
      }), ne(0.478, 0.496, Mt, () => {
        E(0.88, 0.317, 1.149, M);
        for (let C = 0; C < 4; C++) {
          let R = (C - 1.5) * 0.169, N = [M, 4622209, 11485235, o][C];
          B(R, 0.36, 0.475, 0.153, 0.241, 0.025, N), B(R, 0.275, 0.491, 0.151, 0.026, 0.019, Li), B(R, 0.474, 0.345, 0.153, 0.044, 0.292, N), oe(R, 0.579, 0.333, 0.078, 0.195, N, void 0, 8), oe(R, 0.624, 0.333, 0.08, 0.033, Li, void 0, 8);
        }
      }), zt(0.672, -0.62, 1.057), Ot(0.718, -0.223, 0.303), Ot(-0.724, 0.302, 0.327), ne(-0.371, 0.672, -0.19, () => {
        for (let C = -1; C <= 1; C++) {
          let R = C * 0.227, N = 0.453 + re() * 0.257;
          oe(R, N / 2, 0, 0.11, N, [M, Li, 11946033][C + 1], 0.109, 8), oe(R, N * 0.456, 0, 0.113, 0.072, T, void 0, 8), oe(R, N, 0, 0.062, 0.024, 15452822, void 0, 8), oe(R, N + 0.018, 0, 0.038, 0.02, Ci, void 0, 8);
        }
        B(0, 0.151, 0, 0.741, 0.301, 0.33, T), B(0, 0.287, 0, 0.771, 0.053, 0.377, g);
      });
    }
    function Xt() {
      ne(-0.333, -0.297, 0, () => {
        Ne(0.923, 0.899, 0.156), Qe(0.923, 0.899, 0.167, 1.102, 1), Fe(0.963, 0.928, 1.264, 0.74), Oe(0.923, 0.899, (M, E) => E === 2 ? si(0, 0.136, 0.015, 0.35, 0.82) : xt(0, 0.532, 0.023, 0.433, 0.245)), ne(0, 0.459, 0, () => Rs(1.02, 0.423, 1.253, o)), st(0, 1.549, 0.51, 0.174, g), st(0, 1.549, 0.521, 0.147, lt), st(0, 1.549, 0.526, 0.12, 11359784), de([0, 1.446, 0.535], [0, 1.64, 0.535], 0.018, Li);
        for (let M of be) for (let E of [1.476, 1.539]) de([0, E, 0.534], [M * 0.071, E + 0.062, 0.534], 0.027, Li);
        ne(0, 0.91, 0, () => {
          Gt(0.864, 0.274, 0.492);
          for (let M = -1; M <= 1; M++) {
            let E = 0.248 * M;
            oe(E, 0.562, 0, 0.129, 0.147, 12805665, 0.087, 8);
            for (let C of be) B(E + C * 0.029, 0.632, 0, 0.029, 0.018, 0.151, 16766602);
          }
        });
      }), ne(0.563, -0.015, 0.214, () => {
        Q(-0.064, 1.844, -0.184, 0.219), oe(0, 0.338, 0, 0.401, 0.676, v, 0.373, 10), oe(0, 0.62, 0, 0.404, 0.116, S, void 0, 10), oe(0, 0.852, 0, 0.365, 0.347, 11485987, 0.307, 10), oe(0, 1.107, 0, 0.307, 0.164, 13001781, 0.171, 10), pi(0, 0.466, 0.384, 0.49, 0.484, 15112800), pi(0, 0.466, 0.393, 0.414, 0.426, Ci), pi(0, 0.487, 0.399, 0.344, 0.223, Lm), pi(0, 0.5, 0.403, 0.239, 0.126, 16763976), B(0, 0.454, 0.406, 0.549, 0.082, 0.236, S);
      }), Ve(0.201, 0.733, 0.761), Ve(0.555, 0.754, 0.578), zt(0.644, -0.699, 1.053);
    }
    function qi(M) {
      ne(-0.209, -0.376, Mt, () => {
        Qe(0.797, 1.131, 0, 1.103, 2, true), ge(0.83, 1.177, 1.101, 0.544, M), Ft(0, 1.31, 0.622, 0.321, 0.526);
        for (let E = 0; E < 6; E++) B(-0.195, 0.063 + 0.099 * E, 0, 0.32, 0.084, 1.208, F);
      }), ne(-0.296, 0.116, 0.025, () => {
        for (let E of [0.053, 0.298]) fs(0, 0.611, E, 0.525);
        for (let E = 0; E < 12; E++) {
          let C = E * di / 12, R = (N, W) => [N * Math.cos(C), 0.611 + N * Math.sin(C), W];
          de(R(0.533, 9e-3), R(0.533, 0.342), 0.132, E % 3 ? Yt : T), de(R(0.499, 0.349), R(0.583, 0.349), 0.089, F, 0.032);
        }
        B(0, 0.612, 0.193, 0.134, 0.128, 0.591, Di), B(0, 0.293, 0.386, 0.118, 0.584, 0.113, g);
        for (let E of be) de([E * 0.363, 0.041, 0.376], [0, 0.555, 0.376], 0.087, T);
        st(0, 0.611, 0.507, 0.107, g), st(0, 0.611, 0.518, 0.062, lt);
      }), Wo(0.645, 0.325, 0.028, 3, 1.129);
      for (let E = 0; E < 3; E++) B(-0.341, 0.061 + E * 0.117, 0.814, 1.061 - E * 0.065, 0.096, 0.24, E % 2 ? Yt : F);
      zt(0.71, -0.561);
    }
    function bi(M) {
      ne(-0.146, -0.103, 0, () => {
        oe(0, 0.094, 0, 0.808, 0.188, v, 0.782, 8), oe(0, 0.179, 0, 0.794, 0.075, S, void 0, 8), oe(0, 0.718, 0, 0.743, 1.062, M, void 0, 8);
        for (let C = 0; C < 8; C++) ne(0, 0, C * di / 8, () => {
          B(0.288, 0.719, 0.685, 0.093, 1.097, 0.089, lt);
          for (let N of [0.285, 1.108]) B(0.288, N, 0.685, 0.134, 0.088, 0.145, Li);
          C === 0 || C === 2 ? xt(0, 0.519, 0.695, 0.508, 0.269) : C === 4 ? si(0, 0.193, 0.692, 0.343, 0.779) : Ft(0, 1.118, 0.722, 0.392, 0.634);
        });
        oe(0, 1.222, 0, 0.85, 0.131, lt, 0.873, 8), oe(0, 1.337, 0, 0.857, 0.104, o, 0.794, 8), oe(0, 1.447, 0, 0.849, 0.109, M, 0.732, 8), yt(0, 1.5, 0, 0.63, 0.697, 14719781), oe(0, 1.692, 0, 0.64, 0.046, jt, 0.636, 16), oe(0, 2.223, 0, 0.094, 0.113, lt, 0.061, 8), oe(0, 2.314, 0, 0.061, 0.099, 3636868, 0.107, 8), oe(0, 2.431, 0, 0.107, 0.135, 4893355, 8e-3, 8);
      }), ne(-0.231, 0.756, 0, () => {
        Gt(1.183, 0.292, 0.529);
        for (let E = 0; E < 3; E++) for (let C = 0; C < 3 - E; C++) B(-0.283 + (C - 1 + E * 0.5) * 0.219, 0.602 + E * 0.13, 0, 0.214, 0.129, 0.263, C % 2 ? lt : jt, 0.146, 0.208);
        for (let E = 0; E < 3; E++) {
          let C = 0.143 + re() * 0.172;
          oe(0.301 + E * 0.059, 0.53 + C / 2, 0.081 - E * 0.108, 0.087, C, jt, void 0, 8);
        }
      }), ne(0.691, 0.601, -0.253, () => {
        B(0, 0.237, 0, 0.466, 0.474, 0.444, T);
        for (let E of [0.103, 0.346]) B(0, E, 0, 0.486, 0.061, 0.458, Di);
        for (let E of be) B(E * 0.154, 0.252, 0, 0.063, 0.501, 0.483, lt);
        B(0, 0.291, 0.241, 0.111, 0.134, 0.048, jt);
      });
    }
    function Ai() {
      for (let M = 0; M < 4; M++) for (let E = 0; E < 2; E++) {
        let C = (M - 1.5) * 0.453;
        B(C, 0.158 + E * 0.307, -0.68, 0.44, 0.294, 0.512, me(S, 0.77 + 0.453 * re()), 0.416, 0.485), B(C, 0.308 + E * 0.307, -0.68, 0.389, 0.042, 0.45, S);
      }
      ne(-0.534, -0.262, -0.195, () => {
        B(0, 0.257, 0, 0.497, 0.514, 0.482, v, 0.34, 0.352), B(0, 1.21, 0, 0.214, 1.798, 0.216, g);
        for (let M of [0.532, 1.596, 2.051]) B(0, M, 0, 0.247, 0.091, 0.249, Di);
        for (let M of be) de([0.373 * M, 0.047, 0.066], [0, 1.318, 0.066], 0.106, T);
        fs(0, 0.973, 0.139, 0.341), B(0, 0.974, 0.176, 0.104, 0.106, 0.263, Di), de([-0.292, 1.834, 0], [1.37, 2.291, 0], 0.153, T), de([0, 1.075, 0], [0.895, 2.125, 0], 0.118, Yt), de([0.01, 2.209, 0], [1.274, 2.284, 0], 0.038, g), Qt(0, 2.044, 0, 0.578, -0.021, -1);
        for (let M of [0, 1.246]) st(M, M ? 2.162 : 1.87, 0.097, 0.111, Di), st(M, M ? 2.162 : 1.87, 0.109, 0.058, lt);
        for (let M of be) de([1.246, 2.237, 0.059 * M], [1.246, 1.468, 0.059 * M], 0.031, F), de([1.246, 1.472, 0.059 * M], [1.246 + 0.141 * M, 1.114, 0], 0.037, g), B(1.246 + 0.141 * M, 0.939, 0, 0.041, 0.387, 0.447, g);
        B(1.246, 0.934, 0, 0.494, 0.341, 0.412, S, 0.464, 0.379);
      }), ne(-0.415, 0.591, 0.066, () => {
        B(0, 0.122, 0, 0.931, 0.244, 0.582, v);
        for (let M of be) {
          let E = 0.231 * M, C = M === 1 ? 0.446 : 0.73;
          B(E, 0.292, 0, 0.431, 0.109, 0.456, S), oe(E, 0.358 + C / 2, 0, 0.192, C, 14603196, 0.161, 9), oe(E, C + 0.371, 0, 0.226, 0.093, S, void 0, 9), M < 0 && B(E, C + 0.465, 0, 0.427, 0.097, 0.427, S);
        }
      });
      for (let M = 0; M < 3; M++) B(0.505, 0.082 + M * 0.155, 0.661, 0.782 - M * 0.093, 0.141, 0.478, M % 2 ? 11446169 : S);
    }
    // Draw inside the building baker. One cached mesh per site and heraldry,
// with the same grain, damage shading and flutter attributes as the town.
function mxSite(){
 const bark=0x47281d,oak=0x89502d,edge=0xc58a4d,shadow=0x201e22,ivory=0xffe3a8,brass=0xf8b640,slate=0x443f4a,rock=0x736563
 const ruby=0xc0332b,ox=0x741e24,water=0x16807b,jade=0x10515a
 const pair=[-1,1],gold=0xffcd4d
 function wheel(x,y,z,r){
  for(let j=0;j<12;j++){
   const mark=(l,j)=>[x+Math.sin(j*di/12)*l,y+Math.cos(j*di/12)*l,z]
   de(mark(r,j),mark(r,j+1),r*.168,bark,r*.22)
   de(mark(r*.94,j),mark(r*.94,j+1),r*.115,edge,r*.25)
   if(j%2===0)de([x,y,z],mark(.9*r,j),r*.12,oak)
  }
  st(x,y,z+.14*r,.25*r,shadow);st(x,y,z+.16*r,.14*r,brass)
 }
 function light(x,y,z){
  B(x,y,z,.16,.24,.16,0xffbc45)
  for(const k of pair)B(x,y+k*.14,z,.2,.05,.2,bark)
  B(x,y+.24,z,.04,.15,.04,shadow)
 }
 function paving(){
  B(0,.025,0,3.09,.1,3.08,0x766449,3,3)
  for(let j=0;j<8;j++)for(let k=0;k<7;k++)B(-1.31+j*.375,.085,-1.28+k*.425,.37,.058,.42,me(0xb49771,.73+.27*re()))
 }
 function bullion(x,y,z){
  for(let j=0;j<11;j++){
   const a=j*2.41,rr=j<8?.21:.08
   oe(x+Math.sin(a)*rr,y+(j<8?0:.145),z+Math.cos(a)*rr,.136,.2,j%3?gold:0xc97912,.068,5)
  }
 }
 function mine(){
  // Cut rock and two splintered seams. The rails run into the dark portal.
  B(0,1,-.26,2.46,1.94,1.97,rock,1.87,1.75)
  for(let j=0;j<17;j++){
   const a=j*di/17,sz=.35+re()*.29,x=Math.sin(a)*1.11,z=Math.cos(a)*.96-.19
   if(z>.32&&Math.abs(x)<.63)continue
   const h=1.15+re()*.84
   oe(x,h*.32,z,sz,h*.64,me(rock,.72+re()*.63),sz*.84,6)
   oe(x,h*.81,z,sz*.85,h*.38,me(rock,.85+re()*.65),sz*.33,6)
   if(j%2===0||z>.14)for(let k=0;k<5;k++)oe(x*1.24+.13*Math.sin(k*2),h*.57+.098*k,z*1.24+.11*Math.cos(k*2),.15,.21,k%2?0xe6a423:gold,.055,5)
  }
  B(0,.76,.82,1.12,1.44,.47,shadow)
  for(const side of pair){
   for(const z of [.92,1.15])de([side*.61,.12,z],[side*.49,1.54,z],.16,oak,.19)
   de([side*.52,.98,1.245],[side*.17,1.44,1.245],.106,edge)
   light(side*.75,1.23,1.26)
  }
  B(0,1.53,1.11,1.86,.21,.48,bark);B(0,1.55,1.361,1.91,.12,.03,edge)
  for(let j=0;j<4;j++)B(0,.145,.93+j*.24,.96,.067,.108,oak)
  for(const side of pair)B(side*.269,.209,1.27,.067,.073,1.29,slate)
  B(.02,.52,1.44,.58,.45,.54,oak,.77,.68)
  for(const h of [.41,.72])B(.02,h,1.44,h>.5?.8:.72,.08,h>.5?.74:.67,shadow)
  for(const side of pair)wheel(.02+side*.29,.31,1.77,.145)
  bullion(.02,.82,1.45)
  // Open work deck, timber hoist, drum and suspended skip.
  for(let j=0;j<9;j++)B(0,2.01,(j-4)*.265,2.45,.15,.26,j%2?oak:edge)
  for(const side of pair){
   for(const z of [-1.02,.13])de([side*.79,1.78,z],[side*.6,3.32,-.48],.145,oak)
   B(side*.79,2.15,-.59,.246,.18,1.46,bark)
   B(0,2.27,side*1.08,2.4,.088,.08,edge)
   for(const x of pair)B(x*1.08,2.23,side*1.08,.117,.52,.12,oak)
  }
  for(const h of [2.47,3.36])B(0,h,-.48,1.63,.15,.49,bark)
  de([-.65,2.49,-.52],[.63,3.32,-.52],.1,edge)
  wheel(0,2.97,-.12,.57)
  B(.45,3.36,.18,.16,.148,1.7,oak)
  B(.45,2.94,.95,.032,.81,.032,bark)
  oe(.45,2.45,.95,.26,.39,slate,.309,8);oe(.45,2.62,.95,.324,.064,edge,.326,8);bullion(.45,2.66,.95)
  for(const side of pair){
   B(side*.94,3.48,-.5,.08,.13,1.18,bark)
   for(let j=0;j<3;j++)oe(side*(1.37+j*.05),.29,.34+j*.22,.295,.58-j*.08,me(rock,.82+j*.17),.186,6)
   bullion(side*1.42,.64,.49)
  }
  for(let j=0;j<4;j++)B(0,3.5+j*.025,-.85+j*.22,1.93,.088,.251,j%2?0x8e4225:0xaa5228)
  Qt(-.8,3.53,-.71,.84,.34)
  Ot(-1.17,1.28,.44,.12);zt(1.19,1.31,1.23,.11)
 }
 function tent(x,z,r,h,base,n){
  ne(x,z,0,()=>{
   oe(0,base+h*.28,0,r*.96,h*.56,ox,r*.818,n)
   for(let j=0;j<n;j++){
    const at=(q,s,y)=>[s*Math.sin(q*di/n),base+y*h,s*Math.cos(q*di/n)]
    const col=j%2?0x8b2026:0xd83d30
    pe(col,at(j,r,.54),at(j+1,r,.54),at(j+1,r*.39,.78),at(j,r*.39,.78))
    pe(me(col,1.18),at(j,r*.39,.78),at(j+1,r*.39,.78),[0,base+h,0])
    pe(col,at(j,r,.54),at(j+1,r,.54),at(j+.5,r,.39))
    de(at(j,r,.54),at(j+1,r,.54),.044,brass)
    if(!(j%2)){
     de(at(j,r,.54),at(j,r*.39,.78),.031,ivory)
     de(at(j,r*.39,.78),[0,base+h,0],.03,ivory)
    }
    de(at(j,r*.99,.53),at(j,r,.02),.033,bark)
   }
   oe(0,base+h,0,.071,.19,brass,0,7)
  })
 }
 function merc(){
  // Gate with shield bosses, cap-tents, stacked logs and an open courtyard.
  B(0,1,-.33,2.31,2.01,2.08,bark)
  for(let j=-5;j<=5;j++){
   B(j*.211,1,.75,.196,1.96,.12,me(oak,.76+.57*re()))
   B(0,2.01,j*.222,2.59,.13,.214,j%2?edge:oak)
  }
  for(const s of pair){
   for(let j=0;j<11;j++){
    const z=j*.238-1.31,h=1.01+re()*.24
    oe(s*1.31,h/2,z,.142,h,j%2?edge:oak,.133,6)
    oe(s*1.31,h+.126,z,.135,.257,0xe4bb84,0,6)
   }
   for(const h of [.42,.84])B(s*1.44,h,-.1,.09,.105,2.76,bark)
   tent(s*1.04,1.02,.628,1.54,.11,10)
   for(let j=0;j<3;j++){
    const x=s*(.88+j*.19),h=1.1+j*.21
    de([x,.18,1.66],[x+s*.18,h,1.66],.046,oak)
    oe(x+s*.18,h,1.66,.077,.282,0xcbd2ce,0,5)
    st(x,.59,1.72,.213,bark);st(x,.59,1.73,.193,j%2?ox:ruby);st(x,.59,1.74,.068,brass)
   }
   B(s*.534,.95,.97,.14,1.86,.2,bark)
   light(s*.523,1.35,1.15)
   for(const z of [-1.1,1.06])B(s*1.19,2.26,z,.11,.48,.11,edge)
   B(s*1.19,2.35,0,.088,.094,2.17,bark)
   B(s*.79,2.31,1.09,.82,.11,.103,bark)
   Ft(s*.82,2.27,1.15,.56,.69)
  }
  B(0,.87,.889,.98,1.52,.167,shadow)
  B(0,1.74,.99,1.42,.19,.436,edge)
  tent(0,-.08,.94,1.55,2.07,12)
  Qt(0,3.6,-.14,.81,.44,1.22)
  for(let j=0;j<3;j++)B(0,.13+j*.047,1.54-j*.205,.89,.095,.204,oak)
 }
 function guild(){
  // Arched counting house with a copper lantern and silk market below.
  B(0,1,-.26,2.44,2.02,2.19,0xdda76c)
  for(const h of [.25,1.06,1.87,2.01])B(0,h,-.26,2.64,.139,2.32,h>1.8?jade:0x995135)
  for(let j=0;j<4;j++)ne(0,-.26,j*Mt,()=>{
   for(let a=-1;a<=1;a++){
    let z=j%2?1.24:1.12
    B(a*.72,1.34,z,.391,.51,.055,shadow)
    st(a*.72,1.58,z+.03,.192,shadow)
    B(a*.72,1.4,z+.04,.047,.531,.037,brass)
    for(const side of pair)B(a*.72+side*.253,1.477,z,.09,.781,.115,ivory)
   }
  })
  for(let j=0;j<4;j++)ne(0,0,j*Mt,()=>{
   B(0,2.04,1.17,2.45,.157,.19,ivory)
   for(let n=-3;n<=3;n++)B(n*.358,2.2,1.17,.24,.26,.156,n%2?ivory:brass)
  })
  oe(0,2.29,-.19,.843,.49,ivory,.843,12)
  for(const [y,r1,r2,h,c] of [[2.54,.96,.96,.1,brass],[2.7,.975,.926,.23,jade],[2.93,.926,.78,.23,water],[3.16,.78,.52,.23,0x2f9a8b],[3.34,.52,.17,.143,water],[3.44,.21,.11,.09,brass]])oe(0,y,-.19,r1,h,c,r2,16)
  for(let j=0;j<8;j++){
   const a=j*di/8+di/32,at=(r,y)=>[r*Math.sin(a),y,r*Math.cos(a)-.19]
   const row=[[.99,2.61],[.94,2.82],[.79,3.05],[.53,3.28],[.12,3.47]]
   for(let k=1;k<row.length;k++)de(at(...row[k-1]),at(...row[k]),.038,brass)
  }
  Qt(0,3.47,-.19,.836,.41)
  for(const s of pair){
   B(s*1.35,.82,1.59,.079,1.58,.079,bark)
   B(s*1.35,1.51,1.59,.128,.142,.122,brass)
   B(s*.94,.396,1.322,.924,.62,.54,oak)
   for(const h of [.24,.69])B(s*.94,h,1.322,.987,.086,.588,edge)
   for(let j=0;j<3;j++)for(let q=0;q<2;q++)oe(s*.93+.259*(j-1),.822,1.214+q*.23,.126,.18,[0xe46330,0xe4b634,0x7ba247][j],.085,7)
   zt(s*1.41,.52,1.19,.08);Ot(s*1.42,.054,.398,.11)
  }
  B(0,.68,.896,.78,1.33,.067,shadow)
  for(let j=0;j<11;j++){
   const x=-1.485+j*.27,c=j%2?ivory:water
   pe(c,[x,1.895,.74],[x+.27,1.895,.74],[x+.27,1.564,1.23],[x,1.564,1.23])
   pe(c,[x,1.564,1.23],[x+.27,1.564,1.23],[x+.27,1.48,1.77],[x,1.48,1.77])
   pe(c,[x,1.48,1.77],[x+.27,1.48,1.77],[x+.27,1.32,1.77],[x+.135,1.23,1.77],[x,1.32,1.77])
  }
  Ft(0,2.21,1.28,.54,.67)
 }
 function wagon(){
  B(0,.39,0,.84,.154,1.39,bark)
  B(0,.57,0,.834,.266,1.296,oak)
  for(let s of pair){
   ne(.47*s,0,Mt*s,()=>{for(let z of pair)wheel(z*.453,.328,0,.301)})
   for(let h of [.49,.65])B(s*.424,h,0,.056,.067,1.32,edge)
   B(s*.358,.721,0,.11,.057,1.36,brass)
  }
  for(let k=0;k<8;k++){
   const arc=(j,z)=>[.447*Math.cos(j*Math.PI/8),.737+.484*Math.sin(j*Math.PI/8),z]
   for(let j=-2;j<2;j++)pe(j===0||j===-1?ivory:water,arc(k,.325*j),arc(k+1,.325*j),arc(k+1,.325*(j+1)),arc(k,.325*(j+1)))
   for(const z of [-.65,0,.65])de(arc(k,z),arc(k+1,z),.048,bark)
  }
  Ot(-.133,.48,.345,.681);zt(.191,.478,.75,.688)
  for(const sign of pair)B(sign*.315,.344,.864,.041,.055,.615,oak)
 }
 if(i==='merchantWagon')return wagon()
 paving()
 if(i==='oreHouse')mine()
 if(i==='freeCompany')merc()
 if(i==='silkHall')guild()
}

    if ({ merchantWagon:mxSite,oreHouse:mxSite,freeCompany:mxSite,silkHall:mxSite,borough: dt, hall: we, house: ke, farm: Ze, mill: He, camp: Ra, mine: If, smith: qo, market: Pf, barracks: ve, range: ue, stable: ot, workshop: je, abbey: _e, lookout: Rf, bombard: Ho, arrows: Ho, ballista: Ho, catapult: Ho, keep: Ql, tower: Ql, wall: Ca, gate: Ca, palisade: Ca }[i](), D.add(pt()), D.userData.height = D.children[0].geometry.boundingBox.max.y * u, D.userData.smoke = D.userData.smoke.map(([M, E, C]) => [M * d, E * u, C * d]), i === "gate") {
      for (let E = -2; E <= 2; E++) B(E * 0.2, 1.14, 0, 0.079, 2.06, 0.09, g), B(E * 0.2, 0.1, 0, 0.013, 0.189, 0.022, Di, 0.084, 0.093);
      for (let E of [0.24, 0.85, 1.46, 1.96]) {
        B(0, E, 0, 0.998, 0.104, 0.12, Di);
        for (let C of be) for (let R of [-0.4, 0, 0.4]) B(R, E, C * 0.067, 0.057, 0.055, 0.025, lt);
      }
      let M = pt();
      M.name = "grille", D.add(M);
    }
    if (i === "mill") {
      We();
      let M = pt();
      M.name = "sails", M.position.set(0.021 * d, 1.81 * u, 0.687 * d), M.rotation.y = 0.238, M.scale.setScalar(0.914 * d), M.rotation.z = 0.55, D.add(M);
    }
    return D;
  }
  // WebGL takes a flat value from the last corner of a triangle, Direct3D from the first. To hide the difference Chrome on Windows
  // sends every triangle of a shader with flat values through a geometry shader, and that costs more than all the rest of a
  // soldier: 12 ms in place of 4.5 for 600 men close up. All our flat values are the same in the three corners, so either will do.
  function vsFirst(renderer) { renderer.getContext().getExtension("WEBGL_provoking_vertex")?.provokingVertexWEBGL(36429); }
  // Single transient rig. v0.submit copies matrices immediately, including on the second pass.
// The push bar behind an engine. The men who hold it are real soldiers (knCrewman in 04z-troops.js).
function plainCrew(){
 const base=new zn(),hem=0x45382c;
 base.matrixAutoUpdate=false;
 const rail=cn(base,'trim',0,0,0,'plainCrew/3/trim',b=>{
  b.box(hem,0,0,0,69,5,5);
  for(const s of [-1,1])b.rod(hem,[s*25,0,0],[s*25,-11,19],2.7,3,4)
 });
 return {base,rail,scale:new St(),point:new ie()}
}
function plainDraw(view,g,T,time,distance,motion,water,fall=0){
 if(!view.actors||g.post||g.gallery||g.climb||g.above||water||view.height/view.view.span<16||fall>=.83)return;
 const engine=l0.get(T),frame=engine?.frame;if(!frame)return;
 const rig=view.plainRig??=plainCrew(),{base,rail,scale,point}=rig;
 frame.updateWorldMatrix(true,false);
 const back=g.kind==='ram'||g.kind==='siegeTower'||g.kind==='trebuchet'?32:g.kind==='scorpion'?18:24;
 const unit=u3[g.kind],fade=1-fi(.54,.83,fall),game=view.game;
 scale.makeScale(1/unit,1/unit,1/unit).setPosition(0,39/unit,-back-15);
 base.matrix.multiplyMatrices(frame.matrixWorld,scale);base.matrixWorldNeedsUpdate=true;
 let any=false;
 for(let index=0;index<2;index++){
  const side=index?1:-1;
  point.set(side*21,0,-23).applyMatrix4(base.matrix);
  if(!gi(point.x,point.z,game.height)||!game.visible[Le(point.x,point.z)]||!game.nav.pass(point.x,point.z,g.team)||view.land.water&&Fa(point.x,point.z,game.height)){knCrewman(view,g,T,index,null);continue}
  any=true;point.set(side*21,0,0).applyMatrix4(base.matrix);
  knCrewman(view,g,T,index,point,time,distance,motion,fall)
 }
 if(!any)return;
 rail.scale.set(1,fade,1);view.actors.draw(base,fall?-1-(g.team<<4):1+g.team)
}

  var T6 = 196608, v0 = class {
    constructor(e) {
      this.scene = e, this.parts = /* @__PURE__ */ new Map(), this.pages = [], this.near = false, this.state = 0, this.bones = null, this.submit = (t) => {
        if (!t.isMesh) return;
        const tint = this.tint, dead = tint < 0, code = -1 - tint;
        this.add(t.geometry, t.matrixWorld, -1, dead ? 1 + (code >> 4) : tint, 0.37, dead ? -1 - (code & 15) : this.state);
      };
    }
    // One piece: geometry, matrix, first bone (or -1), army 1 to 8, seed and state (see clPaint)
    add(n, matrix, base, army, seed, state) {
      let r = this.parts.get(n);
      if (!r) {
        const u = n.attributes.position.count, h = n.index.count;
        let l = this.pages.at(-1);
        if (!l || l.mesh.unusedVertexCount < u || l.mesh.unusedIndexCount < h) {
          const p = new zc(512, Math.max(u, T6), Math.max(h, T6 * 5), Y4);
          p._initColorsTexture(), p.sortObjects = false, p.perObjectFrustumCulled = false, p.frustumCulled = false, p.castShadow = true, p.receiveShadow = true, p.renderOrder = 2, p.customDepthMaterial = knShadowPaint(), this.scene.add(p), this.scene.add(p.ghost = new ClGhost(p)), l = { mesh: p, geometry: [], current: [], count: 0, drawn: 0, unused: 0, chosen: false }, this.pages.push(l);
        }
        r = { page: l, id: l.mesh.addGeometry(n) }, l.geometry.push(n), this.parts.set(n, r);
      }
      const o = r.page, a = r.id, f = o.mesh, c = o.current, d = o.count++;
      d === f.instanceCount ? (d === f.maxInstanceCount && f.setInstanceCount(d * 2), f.addInstance(a)) : (d >= o.drawn && f.setVisibleAt(d, true), c[d] !== a && (f.setGeometryIdAt(d, a), f._visibilityChanged = true)), c[d] = a, f.setMatrixAt(d, matrix), clPaint(o, d, base, army, seed, state), state > 0 && (o.chosen = true);
    }
    draw(e, tint = 0) {
      this.tint = tint, e.updateMatrixWorld(), e.traverseVisible(this.submit);
    }
    finish() {
      this.bones?.send();
      for (let e = this.pages.length - 1; e >= 0; e--) {
        let t = this.pages[e], { mesh: n, count: s, drawn: r } = t;
        n.visible = s > 0, n.ghost.visible = s > 0 && t.chosen, t.chosen = false;
        for (let o = s; o < r; o++) n.setVisibleAt(o, false);
        if (t.drawn = s, t.count = 0, t.unused = s ? 0 : t.unused + 1, t.unused > 480 && this.pages.length > 4) {
          for (let o of t.geometry) this.parts.delete(o);
          n.ghost.removeFromParent(), n.removeFromParent(), n.dispose(), this.pages.splice(e, 1);
        }
      }
    }
    reset() {
      for (let { mesh: e } of this.pages) e.ghost.removeFromParent(), e.removeFromParent(), e.dispose();
      this.pages.length = 0, this.parts.clear();
    }
  };
  // Orders, rings, plots, bars and names are drawn by 05q-quiet.js.
  // Renderer only. One shared, fixed-size batch for impact plumes and trailing particles.
function cvDustMap(){
 const N=96,canvas=document.createElement('canvas');canvas.width=canvas.height=N
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(N,N)
 function noise(x,y){
  const ix=Math.floor(x),iy=Math.floor(y)
  let u=x-ix,v=y-iy;u=u*u*(3-2*u);v=v*v*(3-2*v)
  const n=ix+iy*103
  return (qu(731,n)*(1-u)+qu(731,n+1)*u)*(1-v)+(qu(731,n+103)*(1-u)+qu(731,n+104)*u)*v
 }
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=i/N,y=j/N,r=Math.hypot(x-.5,y-.5)*2
  const density=.47*noise(5*x,5*y)+.29*noise(11*x,11*y)+.16*noise(24*x,24*y)+.08*noise(55*x,55*y)
  const k=(j*N+i)*4
  image.data[k]=image.data[k+1]=image.data[k+2]=255
  image.data[k+3]=255*Ie((1-r)*1.9,0,1)**1.5*Ie((density-.25)*2.45+.12,0,1)
 }
 ctx.putImageData(image,0,0)
 return new la(canvas)
}
class CvAir {
 constructor(scene){
  const geom=new jn(1,1),cap=1050
  this.tint=new Cl(new Float32Array(4*cap),4)
  geom.setAttribute("color",this.tint)
  this.mesh=new Ki(geom,new ln({map:cvDustMap(),transparent:true,depthWrite:false,vertexColors:true}),cap)
  this.mesh.frustumCulled=false;this.mesh.renderOrder=5;this.mesh.count=0
  scene.add(this.mesh)
  this.axes=new St();this.rot=new St();this.color=new et()
 }
 start(view){
  this.mesh.count=0;this.game=view.game
  this.axes.makeRotationFromQuaternion(view.camera.quaternion)
 }
 end(){
  if(this.mesh.count){this.mesh.instanceMatrix.needsUpdate=true;this.tint.needsUpdate=true}
 }
 visible(x,z){
  return gi(x,z,this.game.height)&&this.game.visible[Le(x,z)]
 }
 puff(x,y,z,width,height,angle,color,alpha){
  const i=this.mesh.count
  if(i>=this.tint.count||alpha<.009||!this.visible(x,z))return
  this.rot.makeRotationZ(angle);this.rot.scale(k6.set(width,height,1))
  w0.multiplyMatrices(this.axes,this.rot);w0.setPosition(x,y,z)
  this.mesh.setMatrixAt(i,w0)
  const c=this.color.setHex(color)
  this.tint.setXYZW(i,c.r,c.g,c.b,Math.min(1,alpha));this.mesh.count++
 }
 // Adapted from the reviewed, guided Qwen wake. Compute constants once per shot.
 wake(p,t){
  const dx=p.tx-p.x,dz=p.tz-p.z,L=Math.hypot(dx,dz)
  if(L<.01||t<=0||!this.visible(p.x,p.z)||!this.visible(p.tx,p.tz))return
  const bolt=p.flight==='bolt',powder=p.volley,span=Math.min((bolt?.96:1.35)/L,.28)
  const height=bolt?.46*Ie(L/6,.09,1.42):p.stone?.88:powder?.15:2.64
  // The bolt mesh extends behind its moving anchor. Start at the fletching.
  const incline=p.ty-p.high+4*(1-2*t)*height
  const tail=bolt?(.4+.36*t)*Math.min(1.8,L*.75)/Math.hypot(L,incline):0
  if(bolt)for(let j=1;j<5;j++){
   const k=t-tail*j/5
   if(k<0||!this.visible(p.x+k*dx,p.z+k*dz))return
  }
  const color=bolt?0xe0caa3:powder?0xb5aca0:0xd2b898
  for(let i=0;i<10;i++){
   const f=(i+.5)/10,s=t-tail-f*span
   if(s<0)break
   const x=p.x+s*dx,z=p.z+s*dz
   if(!this.visible(x,z))break
   const y=p.high+(p.ty-p.high)*s+height*(bolt?4*s*(1-s):Math.sin(Math.PI*s))
   const width=bolt?.18+.095*f:powder?.26+.36*f:.29+.22*f
   const alpha=(bolt?.43:powder?.52:.46)*Math.pow(1-f,.68)
   this.puff(x,y,z,width,width*.87,i*2.3+p.id,color,alpha)
  }
 }
 impact(c,chip,shade){
  const {x,y,z,s:t,angle,seed,style,result}=c
  const bolt=style==='bolt',powder=style==='powder',light=style==='light',wall=result==='structure',ground=result==='ground'
  const scale=light?.24:bolt?.64:powder?1.06:1
  const cold=this.game.options.map==='fjord',sand=this.game.options.map==='oasis'
  const pale=cold?0xe6e2da:sand?0xe2c185:wall?0xc8b9ac:0xd3b48a
  const dark=cold?0x817872:sand?0x9c7048:wall?0x665951:0x644430
  const duration=light?c.life:bolt?.7:1.08
  if(t>=duration)return
  const age=t/duration,fade=(1-age)**1.6,spread=1-Math.exp(-6*age)
  const floor=ground||(!wall&&!light&&!bolt),base=floor?.17:y
  if(!light&&floor)shade(x,z,scale*(.84+.96*spread)*fade)
  // A low, oblique cloud that breaks into wisps, with a brighter edge on the lit side.
  const num=light?3:bolt?7:15
  for(let n=0;n<num;n++){
   const i=100+n*5,r=qu(seed,i),turn=angle+(qu(seed,i+1)-.53)*4.6
   const reach=scale*(.09+spread*(.29+1.12*r)),lag=qu(seed,i+2)
   const px=x+Math.sin(turn)*reach+.13*age,pz=z+Math.cos(turn)*reach
   const h=base+scale*(.07+lag*spread*(.24+.63*age))
   const diameter=scale*(.36+qu(seed,i+3)*.62+spread*.76)
   this.puff(px,h,pz,diameter,diameter*(.58+lag*.32),turn*.32+age*r,lag>.54?pale:dark,(.3+.38*qu(seed,i+4))*fade)
  }
  if(!light){
   for(let n=0;n<5;n++){
    const r=qu(seed,205+n),w=scale*(.46+spread*(.68+r))
    this.puff(x+scale*(r-.5)*spread,y+scale*spread*(.26+.93*r),z+(n-2)*.11*spread,w,w*1.22,n+age*.7,powder?(n%2?0x443f39:0x8c8880):n%2?pale:dark,.62*fade)
   }
   if(powder&&!ground&&t<.11)this.puff(x,y,z,.77,.65,angle,0xffb463,.84*(1-t/.11))
  }
  this.chips(c,chip,scale,light?4:bolt?8:12)
 }
 // Guided analytic debris proposal, with corrected direction, sampling, fade and palette.
 chips(c,put,scale,count){
  const t=c.s,life=Math.min(.72,c.life)
  if(t<0||t>=life)return
  const decay=(1-Math.exp(-2*t))/2,fade=Ie((life-t)/(.4*life),0,1)
  for(let i=0;i<count;i++){
   const seed=c.seed,j=i*7
   const yaw=c.angle+(qu(seed,j)-.5)*4.5+(i%4===0?Math.PI:0)
   const speed=(2+qu(seed,j+1)*4)*scale
   const up=(1.6+2.6*qu(seed,j+2))*Math.sqrt(scale)
   const y=c.y+up*t-6*t*t
   if(y<=0)continue
   const travel=speed*decay,x=c.x+Math.sin(yaw)*travel,z=c.z+Math.cos(yaw)*travel
   if(!this.visible(x,z))continue
   const pitch=qu(seed,j+3)*Math.PI+t*(7+6*qu(seed,j+2))
   const w=(.023+.027*qu(seed,j+4))*fade*Math.sqrt(scale)
   const len=(.045+.075*qu(seed,j+5))*fade*Math.sqrt(scale)
   const shade=Math.floor(3*qu(seed,j+6))
   const color=c.result==='block'?(shade===0?0x7a8482:0xbcc6bf):c.result==='structure'?(shade===0?0x50483d:shade===1?0xc2af96:0x837262):shade===0?0x38291e:shade===1?0xb79870:0x65472f
   put(x,y,z,yaw,pitch,w,len,color)
  }
 }
}

  var w0 = new St(), E6 = new Ei(), k6 = new ie(), R6 = new et(), I6 = (i) => 1 - (1 - i) ** 3, Sa = (i) => i - Math.floor(i), $3 = (i, e) => i.visible[Le(e.x, e.z)], S0 = class {
    constructor(e) {
      this.bursts = [], this.kicks = /* @__PURE__ */ new Map();
      let t = this.mesh = new Ki(new jc(1), new ln({ transparent: true, depthWrite: false, opacity: 0.96 }), 850);
      t.frustumCulled = false, t.renderOrder = 6, t.count = 0, e.add(t);
    }
    add(e, t) {
      if (!t || !$3(e, t)) return;
      let n = t.style === "ride", s = !n && t.style !== "light", r = t.result === "ground", o = { ...t, ride: n, big: s, ground: r, age: 0, life: s ? 1.14 : n ? 0.62 : r ? 0.32 : 0.28 };
      this.bursts.length >= 84 && this.bursts.shift(), this.bursts.push(o);
    }
    begin(e, t) {
      this.kicks.clear(), this.bursts = this.bursts.filter((n) => {
        if (!$3(e, n) || n.age >= n.life) return false;
        let s = n.s = n.age;
        if (n.age += Math.min(t, 0.085), n.victim && s < 0.42) {
          let r = Math.sin(Math.PI * Math.min(1, s / (n.big || n.ride ? 0.42 : 0.23)) ** 0.65), o = (a, f, c) => {
            Math.abs(f * r) <= Math.abs(this.kicks.get(a)?.dist || 0) || this.kicks.set(a, { angle: n.angle, dist: f * r, hop: c * r });
          };
          if (o(n.victim, n.ride ? 0.34 : n.big ? 0.22 : 0.07, n.ride ? 0.11 : n.big ? 0.07 : 0), n.ride) {
            let a = Math.cos(Math.PI * Ie((s - 0.055) / 0.21, 0, 1));
            o(n.rider, 0.11 * a, -0.027 * a);
          }
        }
        return true;
      });
    }
    pose(e, t) {
      let n = this.kicks.get(t);
      n && (e.position.x += Math.sin(n.angle) * n.dist, e.position.z += Math.cos(n.angle) * n.dist, e.position.y += n.hop);
    }
    draw(e, t, n) {
      let s = this.mesh;
      if (s.count = 0, !this.bursts.length) return;
      let r = e.game, o = Ie(38 / e.heightPx, 1, 1.65), a = r.options.map === "fjord" ? 14014416 : r.options.map === "oasis" ? 15909758 : 13873280, f = (c, d, u, l, h, p, A, m) => {
        s.count >= 850 || !r.visible[Le(c, u)] || (w0.makeRotationFromEuler(E6.set(-h, l, 0, "YXZ")), w0.scale(k6.set(p * o, p * o, A)), w0.setPosition(c, d, u), s.setMatrixAt(s.count, w0), s.setColorAt(s.count++, R6.setHex(m)));
      };
      for (let c of this.bursts) {
        if (!c.ride) {e.air.impact(c,f,n); continue}
        let { x: d, y: u, z: l, s: h, big: p, ride: A, ground: m, style: x, angle: b, seed: w } = c, y = x === "bolt", g = x === "powder", T = c.result === "block", v = A ? 0.92 : y ? 0.81 : p ? 1.15 : 0.34, S = 1 - h / c.life, I = 1 - h / (p ? 0.19 : A ? 0.16 : 0.13);
        if (!m && I > 0) {
          let k = T ? 11533055 : g ? 16749101 : 16764775;
          (p || A || T || c.result === "structure") && t(d, u, l, v * I * (p || A ? 2 : 1.4), k);
          for (let L = 0; L < (p ? 13 : A ? 11 : T ? 5 : 3); L++) {
            let F = b + Math.PI + Math.sin(L * 8 + w) * (A ? 2.6 : 1.52), D = -0.46 + Sa(L * 0.618 + w * 0.21) * 1.96, U = v * (0.6 + 0.64 * Sa(L * 0.41 + w * 0.7)) * (1.3 - 0.72 * I), H = U * Math.cos(D);
            f(d + H * Math.sin(F), Math.max(0.06, u + U * Math.sin(D)), l + H * Math.cos(F), F, D, 0.069 * I, U * (0.22 + 0.48 * I), L % 2 ? k : 16775642);
          }
        }
        if (p || A) {
          let k = I6(1 - S), L = v * (0.3 + 1.27 * k), F = c.result === "structure" ? u * 0.7 : 0.09;
          !A && F < 0.2 && n(d, l, 1.9 * S);
          for (let D = 0; D < (A ? 9 : 15); D++) {
            let U = b + (A ? Math.PI + Math.sin(D * 9) * 1.6 : D * 2.4), H = L * (0.45 + 0.7 * Sa(w * 0.31 + D * 0.647)), q = d + H * Math.sin(U), Y = l + H * Math.cos(U);
            r.visible[Le(q, Y)] && t(q, F + (0.2 + 0.48 * Sa(D * 0.714)) * k, Y, v * (0.48 + 1.88 * k) * S, D % 3 ? a : 7689013);
          }
          if (A) for (let D = -1; D <= 1; D++) {
            let U = 0.94 + k * 0.55, H = d - U * Math.sin(b + 0.33 * D), q = l - U * Math.cos(b + 0.33 * D);
            r.visible[Le(H, q)] && t(H, 0.13 + k * 0.34, q, (0.75 + 1.45 * k) * S, a);
          }
          p && (t(d, u + 0.78 * k, l, (1 + 1.86 * k) * S, g ? 4273454 : 8413510), g && !m && I > 0 && t(d, u, l, 2 * I, 16738076));
        }
        let P = p ? 28 : A ? 15 : 3;
        for (let k = 0; k < P; k++) {
          let L = b + (A ? Math.PI + Math.sin(k * 4) * 1.45 : k * 2.4 + w), F = v * (1.24 + Sa(k * 0.379 + w * 0.27) * 3.8), D = v * (1.5 + Sa(k * 0.67 + w * 0.43) * 3.3), U = (A ? 0.08 : u) + D * h - 6 * h * h;
          if (U < 0) continue;
          let H = h * F, q = (0.052 + 0.071 * Sa(k * 0.58)) * v * S, Y = p || A || m ? [5387554, 12421723, 8409652][k % 3] : T ? 11335679 : 16770469;
          f(d + H * Math.sin(L), U, l + H * Math.cos(L), L, k + h * 10, q * 0.72, q * 1.72, Y);
        }
      }
      s.instanceMatrix.needsUpdate = true, s.instanceColor && (s.instanceColor.needsUpdate = true);
    }
  };
  var tb = (i, e) => Ie(1 - (i.left - 0.1 * e) / Math.max(0.1, i.duration - 0.1), 0, 1);
  function ib() {
    let i = [], e = [], t = new et(), n = (a, f, c, d) => {
      i.push(...a, ...f, ...c), t.set(d);
      for (let u = 0; u < 3; u++) e.push(t.r, t.g, t.b);
    }, s = (a, f, c, d, u) => {
      let l = (h, p, A) => [Math.sin(h * Math.PI / 2) * A, Math.cos(h * Math.PI / 2) * A, p];
      for (let h = 0; h < 4; h++) {
        let p = l(h, a, c), A = l(h + 1, a, c), m = l(h, f, d), x = l(h + 1, f, d);
        n(p, A, m, u[h % 2]), n(A, x, m, u[h % 2]);
      }
    };
    s(-0.38, 0.26, 0.015, 0.013, [0x8a6f4a, 0xe6d2a4]), s(0.225, 0.36, 0.034, 1e-3, [5326661, 0x9aa0a2]);
    for (let a = 0; a < 4; a++) {
      let f = Math.sin(a * Math.PI / 2) * 0.048, c = Math.cos(a * Math.PI / 2) * 0.048;
      n([0, 0, -0.35], [f, c, -0.4], [f * 0.73, c * 0.73, -0.27], 0xfaf6ea), n([0, 0, -0.35], [f * 0.73, c * 0.73, -0.27], [0, 0, -0.19], 0xe2dbc9);
    }
    let r = new li();
    r.setAttribute("position", new qt(i, 3)), r.setAttribute("color", new qt(e, 3));
    let o = new Ki(r, new ln({ vertexColors: true, side: pn }), 600);
    return o.frustumCulled = false, o.count = 0, o;
  }
  var eb = new Ei(), T0 = new St(), P6 = new ie();
  function nb(i, e, t, n, s) {
    let r = e.tx - e.x, o = e.tz - e.z, a = Math.sqrt(r * r + o * o), f = e.x + r * t, c = e.z + o * t, d = e.flight === "bolt", u = (d ? 0.46 : e.flight === "dart" ? 0.9 : 1.12) * Ie(a / 6, 0.09, 1.42), l = e.high * (1 - t) + e.ty * t + 4 * t * (1 - t) * u, h = e.ty - e.high + 4 * (1 - 2 * t) * u, p = i.missiles;
    if (p.count >= p.instanceMatrix.count) return;
    eb.set(-Math.atan2(h, a), Math.atan2(r, o), 0, "YXZ");
    // From afar an arrow is drawn larger than life, close by it has its true size
    let w = 57 / i.heightPx, A = Ie(w * (1 + 0.22 * Ie(w * 1.4 - 0.6, 0, 1)), 0.42, 3.4) * (d ? 1.95 - 0.9 * Ie(1.6 - w, 0, 1) : 1), m = (d ? 1.8 - 1.0 * Ie(1.6 - w, 0, 1) : e.flight === "dart" ? 1.32 : 1) * Ie(0.35 + 0.6 * w, 0.52, 1);
    T0.makeRotationFromEuler(eb), T0.scale(P6.set(A, A, Math.min(m, a * 0.75)));
    let x = 0.36 * Math.min(m, a * 0.75) * t / Math.max(0.01, Math.hypot(a, h));
    T0.setPosition(f - x * r, l - x * h, c - x * o), p.setMatrixAt(p.count++, T0), d && t < 0.2 && s(e.x, e.high, e.z, 0.22 + t, 9995370), d && n(f, l, c, 0.03 * A, 0xb59a72);
  }
  // Civilian forecourt: use the existing fog-tinted one-mesh budget. Stone
  // tops are shallow, broken around the edges and never participate in picking.
  const cvVillageGround = new Map(), cvVillageMaterials = new WeakMap();
  function cvVillageSquare(site, land, terrain) {
    const id=-site.id,dry=terrain==="oasis",rugged=terrain==="fjord"||terrain==="ridge";
    const key=[site.size,id,terrain].join("/");
    let geo=cvVillageGround.get(key);
    if(!geo) {
      const pos=[],rgb=[],color=new et();
      const shade=dry?[0x7d654b,0x8b7459,0xa58b67,0x9b876a,0xa38a63,0x998064]:
        rugged?[0x686155,0x7d766a,0x929083,0x858175,0x9c9889,0x908978]:
        [0x766752,0x85745f,0x9f9179,0x988c76,0xa49a83,0x9e8c71];
      let seed=(id*7331+2339)>>>0;
      const rnd=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
      const circle=(a,r,x,z)=>[x+Math.cos(a)*r,z+Math.sin(a)*r];
      function shape(v,hex,y,grade=0){
        color.setHex(hex).multiplyScalar(.94+grade);
        for(let j=1;j+1<v.length;j++)for(const p of [v[0],v[j+1],v[j]]){
          pos.push(p[0],y,p[1]);rgb.push(color.r,color.g,color.b);
        }
      }
      const slab=(x,z,wide,deep,angle,tone,y)=>{
        const w=wide*.5,d=deep*.5,k=Math.min(w,d)*(.31+rnd()*.22),c=Math.cos(angle),s=Math.sin(angle);
        const raw=[[-w+k,-d],[w-k,-d],[w,-d+k],[w,d-k],[w-k,d],[-w+k,d],[-w,d-k],[-w,-d+k]];
        shape(raw.map(([u,v])=>[x+c*u-s*v,z+s*u+c*v]),tone,y,rnd()*.14);
      };
      const mid=((id%3)-1)*.085,z=site.size/2+1.80,extent=site.size/2+2;
      const splits=[.25,.52,.83,1.14,1.47], nlist=[6,10,13,16];
      slab(mid,z,.394,.402,.31,shade[4],.042);
      for(let row=0;row<nlist.length;row++){
        const n=nlist[row],width=di/n, offset=id*.241+row*.42;
        for(let k=0;k<n;k++){
          // A couple of missing rim stones make the square look used, not tiled carpet.
          if(row===3 && ((k+id)%11===0||((k+2*id)%13===0)))continue;
          const a=k*width+offset,b=a+width,inner=splits[row]+.014+(rnd()-.5)*.025,pad=.016+(row===3?.017:0);
          const outer=splits[row+1]-.016+(rnd()-.5)*(row===3?.118:.052), trim=.046+(rnd()*.022);
          const corners=[circle(a+pad+trim,inner,mid,z),circle(b-pad-trim,inner,mid,z),
             circle(b-pad,inner+.048,mid,z),circle(b-pad,outer-.061,mid,z),
             circle(b-pad-trim,outer,mid,z),circle(a+pad+trim,outer,mid,z),
             circle(a+pad,outer-.061,mid,z),circle(a+pad,inner+.048,mid,z)];
          // Arc panels are clockwise in the list; reverse for upward normals.
          const face=corners.reverse();
          shape(face.map(([x,p])=>[x+.016,p+.019]),shade[0],.032);
          shape(face,shade[2+(k+row)%4],.043,rnd()*.18);
        }
      }
      // Approach stones thin out toward turf, with slightly biased travel rows
      // instead of upright/gridded shoulders painted over the terrain.
      const road=(points,width,density)=>{
        for(let j=1;j<points.length;j++){
          const [ax,az]=points[j-1],[bx,bz]=points[j],dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz)||1;
          const n=Math.ceil(L*density);
          for(let k=0;k<n;k++){
            const t=(k+rnd()*.83)/n;
            if(j===points.length-1 && rnd()<t*.26)continue;
            const side=(rnd()-.5)*width,x=ax+dx*t+dz/L*side,zz=az+dz*t-dx/L*side;
            slab(x,zz,.09+rnd()*.185,.10+rnd()*.153,Math.atan2(dz,dx)+(rnd()-.5)*.83,shade[1+(k%3)],.034);
          }
        }
      };
      const sx=id%2===0?1:-1;
      road([[mid,z+1.27],[.18*sx,5.14],[.41*sx,6.41]],1.11,14);
      road([[mid-1.23,z+.02],[-1.81,z-.13],[-extent+.29,2.47],[-extent+.10,1.76]],.88,10);
      road([[mid+1.20,z-.03],[1.89,z-.18],[extent-1.28,2.73],[extent-.91,1.19]],.77,10);
      road([[mid+.08,z-1.31],[.18*sx,site.size/2+.16]],.67,11);
      geo=new li();
      geo.setAttribute("position",new qt(pos,3));geo.setAttribute("color",new qt(rgb,3));
      geo.computeVertexNormals();geo.computeBoundingSphere();
      cvVillageGround.set(key,geo);
    }
    if(!cvVillageMaterials.has(land))cvVillageMaterials.set(land,land.tint(new Qc({vertexColors:true,roughness:.96,side:pn})));
    const mesh=new ci(geo,cvVillageMaterials.get(land));
    mesh.name="cvVillageSquare";mesh.position.set(site.x,0,site.z);mesh.receiveShadow=true;
    mesh.raycast=()=>{};
    return mesh;
  }

/*
 * Crownvale civic prop kit. Pure vertex data: no Three.js, game state, fog,
 * hitboxes, animation clocks, textures, or external assets. Y is up, Z is
 * forward; positions in tiles; colors are packed as CSS-style sRGB integers.
 */
const CVTownKit=(()=>{
  const PI=Math.PI,TAU=2*PI;
  const pal={wood:0x876844,oak:0x674b31,dark:0x4c3829,cut:0xc19b6d,
    edge:0x9c7652,straw:0xc4a364,iron:0x485051,ash:0x9e9582,
    brown:0x8e6a4e,earth:0x6f4d32,mortar:0x716861,
    linen:0xd6c7a3,beige:0xbcb895,cream:0xdfcba3,red:0x9a503b,
    blue:0x4d7475,green:0x63804d,leaf:0x7c9558,darkLeaf:0x536e42,
    brick:0xa76446,water:0x42696b};
  function painter(){
    const pos=[],color=[];
    const tri=(a,b,c,t)=>{pos.push(...a,...b,...c);color.push(t,t,t);};
    const quad=(a,b,c,d,t)=>{tri(a,b,c,t);tri(a,c,d,t);};
    function block(x,y,z,w,h,d,t){
      const a=x-w*.5,b=x+w*.5,c=y+h,l=z-d*.5,r=z+d*.5;
      const A=[a,y,l], B=[b,y,l], C=[b,y,r],D=[a,y,r],
        E=[a,c,l],F=[b,c,l],G=[b,c,r],H=[a,c,r];
      quad(E,H,G,F,t);quad(E,F,B,A,t);quad(F,G,C,B,t);
      quad(G,H,D,C,t);quad(H,E,A,D,t);quad(A,B,C,D,t);
    }
    const norm=(x,y,z)=>{const m=Math.hypot(x,y,z)||1;return[x/m,y/m,z/m]};
    function beam(A,B,w,d,t){
      const [x,y,z]=norm(B[0]-A[0],B[1]-A[1],B[2]-A[2]), [px,py,pz]=Math.abs(y)>.99?[1,0,0]:norm(z,0,-x);
      const qx=y*pz-z*py,qy=z*px-x*pz,qz=x*py-y*px,
        corners=P=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>
          [P[0]+(u*w*px+v*d*qx)/2,P[1]+(u*w*py+v*d*qy)/2,P[2]+(u*w*pz+v*d*qz)/2]);
      const a=corners(A),b=corners(B);
      quad(a[3],a[2],a[1],a[0],t);quad(b[0],b[1],b[2],b[3],t);
      for(let j=0;j<4;j++){const k=(j+1)%4;quad(a[j],a[k],b[k],b[j],t);}
    }
    function lathe(rings,count,side,cap){
      const at=(j,k)=>{const [x,y,z,r]=rings[j],q=TAU*k/count;return[x+Math.cos(q)*r,y,z-Math.sin(q)*r];};
      for(let j=1;j<rings.length;j++)for(let k=0;k<count;k++)
        quad(at(j-1,k),at(j-1,k+1),at(j,k+1),at(j,k),Array.isArray(side)?side[k%side.length]:side);
      if(cap!=null)for(let k=0;k<count;k++)tri(rings.at(-1).slice(0,3),at(rings.length-1,k),at(rings.length-1,k+1),cap);
    }
    function discX(x,y,z,r,w,t,cap,count=9){
      const at=(j,k)=>[x+j*w*.5,y+Math.sin(TAU*k/count)*r,z+Math.cos(TAU*k/count)*r];
      for(let k=0;k<count;k++){
        quad(at(1,k),at(1,k+1),at(-1,k+1),at(-1,k),t);
        if(cap!=null){tri([x+w*.5,y,z],at(1,k+1),at(1,k),cap);tri([x-w*.5,y,z],at(-1,k),at(-1,k+1),cap);}
      }
    }
    function cylinder(x,y,z,h,r0,r1,t,cap=t,n=8){lathe([[x,y,z,r0],[x,y+h,z,r1]],n,t,cap)}
    function polyY(points,y,t){
      for(let i=1;i+1<points.length;i++)tri([points[0][0],y,points[0][1]],
        [points[i+1][0],y,points[i+1][1]],[points[i][0],y,points[i][1]],t);
    }
    function append(asset,x=0,y=0,z=0,turn=0,scale=1){
      const c=Math.cos(turn),s=Math.sin(turn);
      for(let j=0;j<asset.pos.length;j+=3){
        const u=asset.pos[j]*scale,v=asset.pos[j+2]*scale;
        pos.push(x+u*c+v*s,y+asset.pos[j+1]*scale,z-u*s+v*c);
      }
      for(const t of asset.color)color.push(t);
    }
    return {pos,color,tri,quad,block,beam,lathe,discX,cylinder,polyY,append};
  }
  function bake(make){const g=painter();make(g);return g;}
  const models=new Map();
  function asset(name,style="temperate"){
    const key=name+":"+style;
    if(!models.has(key)){
      if(!Object.hasOwn(build,name))throw Error("Unknown civic prop "+name);
      models.set(key,bake(g=>build[name](g,style)));
    }
    return models.get(key);
  }
  const earth=[0x735035,0x79563c,0x836045], stone=[0x858075,0xadaa97,0x96917f,0x77766c];
  const build={
    crate(g){
      g.block(0,0,0,.41,.36,.39,pal.oak);
      for(let j=0;j<5;j++){
        g.block((j-2)*.081,.36,0,.074,.025,.394,j%2?pal.wood:pal.edge);
        g.block(0,.023+j*.071,.203,.40,.063,.018,j%2?pal.wood:pal.edge);
      }
      for(const x of [-.176,.176])g.block(x,.018,.216,.057,.35,.035,pal.dark);
      g.beam([-.166,.052,.226],[.172,.349,.226],.044,.028,pal.cut);
    },
    barrel(g){
      const s=[[0,0,0,.14],[0,.06,0,.163],[0,.173,0,.184],[0,.303,0,.162],[0,.337,0,.146]];
      g.lathe(s,10,[pal.wood,pal.oak,pal.edge],pal.cut);
      for(const y of [.058,.264])g.cylinder(0,y,0,.035,.172,.175,pal.iron,null,10);
      g.block(0,.335,0,.138,.016,.024,pal.oak);
    },
    pot(g,s){
      const base=s==="arid"?pal.brick:pal.ash;
      g.lathe([[0,0,0,.083],[0,.053,0,.115],[0,.183,0,.123],[0,.239,0,.086],[0,.258,0,.094]],8,base,pal.dark);
      g.cylinder(0,.25,0,.017,.099,.098,pal.linen,null,8);
    },
    sawhorse(g){
      for(const x of [-.298,.298])
        for(const z of [-.168,.168])
          g.beam([x,.015,z],[x,.35,0],.057,.065,pal.oak);
      g.beam([-.39,.34,0],[.39,.34,0],.088,.098,pal.edge);
    },
    logs(g){
      for(let row=0;row<2;row++)for(let j=0;j<3-row;j++){
        const z=(j-1+row*.5)*.198,y=.103+row*.151,w=1.19+(j%2)*.14;
        g.discX((j%2-.5)*.13,y,z,.101,w,[0x5d4532,0x72513a,0x83674b][j],pal.cut,7);
        for(const side of [-1,1])g.discX((j%2-.5)*.13+side*(w/2+.002),y,z,.050,.005,pal.cut,0x927354,7);
      }
    },
    planks(g){
      for(let j=0;j<4;j++)for(let k=0;k<3;k++)
        g.block((k%2-.5)*.1,j*.065,(k-1)*.139,.95+(j%2)*.15,.053,.120,[pal.edge,pal.cut,pal.wood][(j+k)%3]);
    },
    workbench(g){
      for(const x of [-.27,.27])for(const z of [-.15,.15])g.block(x,.01,z,.06,.43,.058,pal.oak);
      g.block(0,.418,0,.73,.064,.42,pal.cut);
      g.block(0,.215,.14,.65,.058,.07,pal.wood);
      g.block(-.23,.484,-.07,.13,.043,.17,pal.iron);
      g.beam([-.18,.501,-.05],[.18,.507,-.039],.026,.029,pal.oak);
      g.block(.23,.486,.07,.15,.018,.12,pal.beige);
    },
    bench(g){
      for(const x of [-.26,.26])for(const z of [-.068,.068])g.block(x,0,z,.059,.245,.054,pal.oak);
      g.block(0,.231,0,.68,.053,.203,pal.edge);
    },
    baskets(g){
      for(const [x,z,r,h] of [[-.17,-.07,.123,.17],[.12,.03,.109,.141]]){
        g.lathe([[x,0,z,r*.78],[x,h*.86,z,r],[x,h,z,r*1.02]],8,
          [pal.straw,pal.cut,pal.edge],pal.straw);
        g.lathe([[x,h*.79,z,r*1.043],[x,h*.91,z,r*1.045]],8,pal.wood,null);
        for(let k=0;k<4;k++)g.cylinder(x+(k%2-.5)*r*.80,h,z+(Math.floor(k/2)-.5)*r*.80,
          .042,.032,.028,k%2?pal.brick:pal.green,undefined,5);
      }
    },
    stall(g,s){
      const length=.91, width=.69, one=s==="arid"?0x9b6245:s==="pine"?0x597772:pal.red;
      for(const x of [-.40,.40])for(const z of [-.27,.27])g.block(x,0,z,.046,.78-(z+.27)*.21,.047,pal.oak);
      for(const x of [-.40,.40])g.beam([x,.78,-.27],[x,.652,.34],.043,.042,pal.edge);
      g.block(0,.314,.025,.794,.203,.481,pal.wood);g.block(0,.505,.02,.86,.051,.51,pal.cut);
      g.block(0,.22,.27,.79,.081,.05,pal.oak);
      for(let j=0;j<6;j++){
        const a=(j/6-.5)*length,b=((j+1)/6-.5)*length,t=j%2?pal.cream:one;
        g.quad([a,.787,-width*.5],[a,.643,width*.5],[b,.643,width*.5],[b,.787,-width*.5],t);
        g.quad([a,.643,width*.5],[a,.571-(j%2)*.022,width*.5+.014],[b,.571-((j+1)%2)*.022,width*.5+.014],[b,.643,width*.5],t);
      }
      g.append(asset("baskets",s),-.03,.555,-.052,0,.59);
    },
    cart(g){
      for(const side of [-1,1]){
        const x=side*.339,y=.226,r=.213,n=9;
        for(let j=0;j<n;j++){
          const a=TAU*j/n,b=TAU*(j+1)/n,A=[x,y+Math.sin(a)*r,Math.cos(a)*r],B=[x,y+Math.sin(b)*r,Math.cos(b)*r];
          g.beam(A,B,.058,.039,pal.iron);
          if(j%2===0)g.beam([x,y,0],A,.024,.031,pal.cut);
        }
        g.discX(x,y,0,.055,.106,pal.oak,pal.iron,8);
        g.beam([side*.229,.245,.237],[side*.21,.163,.871],.046,.052,pal.oak);
        g.block(side*.252,.253,0,.05,.232,.594,pal.edge);
      }
      g.block(0,.229,0,.49,.06,.594,pal.oak);
      g.block(0,.263,-.265,.487,.214,.062,pal.edge);
      for(let j=0;j<4;j++)g.block((j-1.5)*.116,.287,.005,.106,.032,.505,pal.cut);
    },
    laundry(g){
      for(const x of [-.635,.633]){
        g.block(x,0,0,.053,.98,.057,pal.oak);
        g.block(x,.94,0,.082,.047,.083,pal.cut);
        g.beam([x,.504,.002],[x*.66,.062,.004],.036,.039,pal.oak);
      }
      const u=x=>.90+.084*x*x/.4;
      for(let i=0;i<5;i++){
        const a=-.62+i*.248,b=a+.248;
        g.beam([a,u(a),0],[b,u(b),0],.018,.015,pal.dark);
      }
      for(const [x,w,h,z,t] of [[-.35,.25,.34,.014,pal.linen],[-.048,.192,.287,-.017,pal.brick],[.172,.19,.25,.012,pal.beige],[.402,.151,.192,-.013,pal.blue]]){
        const a=x-w*.5,b=x+w*.5,y=u(x),m=x+.025;
        g.quad([a,y,z],[a+.014,y-h,z+.046],[m,y-h-.05,z+.090],[m,y,z+.014],t);
        g.quad([m,y,z+.014],[m,y-h-.05,z+.090],[b-.022,y-h+.02,z+.041],[b,y,z],t);
      }
    },
    // A cottage kitchen bed, with two straight rows and a hand-low border.
    // Bounds 0.55 x 0.49 tile; no posts, pots or laundry stand in the lane.
    kitchenBed(g,s){
      const frame=s==="arid"?0xa48864:s==="pine"?0x7c745f:0x8f7858;
      const dark=s==="arid"?0x8b6143:0x6a4c36;
      g.block(0,.008,0,.55,.027,.49,dark);
      for(const z of [-.238,.238])g.block(0,.005,z,.55,.055,.022,frame);
      for(const x of [-.263,.263])g.block(x,.005,0,.022,.055,.462,frame);
      for(const x of [-.113,.113]){
        g.block(x,.031,0,.137,.017,.426,x<0?0x886249:0x91664b);
        for(let n=0;n<4;n++){
          const z=(n-1.5)*.106;
          const leaf=x<0?0x648849:0x557244,light=x<0?0x8da35f:0x83a056;
          const h=x<0?.111:.093;
          g.cylinder(x,.048,z,h,.029,.025,leaf,light,5);
          for(let j=0;j<4;j++){
            const a=j*1.570796+(n%2)*.29,dx=Math.cos(a)*.053,dz=Math.sin(a)*.053;
            g.tri([x-.015,.068,z-.009],[x+dx,.083+h*.66,z+dz],[x+.015,.074,z+.011],j%2?leaf:light);
          }
          if(x>0&&n%2===0)g.cylinder(x,.089,z,.045,.023,.016,0xab6c4f,undefined,5);
        }
      }
    },
    garden(g,s){
      g.block(0,.012,0,1.33,.044,1.35,earth[0]);
      for(const z of [-.65,.65])g.block(0,.018,z,1.35,.105,.05,pal.wood);
      for(const x of [-.65,.65])g.block(x,.018,0,.05,.103,1.33,pal.wood);
      for(let row=0;row<4;row++)for(let k=0;k<5;k++){
        const x=(row-1.5)*.275,z=(k-2)*.226, tall=.06+((row*7+k*3)%4)*.021;
        g.block(x,.05,z,.227,.028,.182,earth[(row+k)%3]);
        g.cylinder(x,.073,z,tall,.043,.031,[pal.darkLeaf,pal.leaf,pal.green][(row+k)%3],undefined,5);
        for(let j=0;j<4;j++){
          const a=j*PI*.5+(row+k)*.79, dx=.079*Math.cos(a),dz=.079*Math.sin(a),t=j%2?pal.leaf:pal.green;
          g.tri([x-.019,.092,z],[x+dx,.093+tall*.52,z+dz],[x+.019,.097,z+.017],t);
        }
        if(row>1)g.cylinder(x,.082+tall*.3,z,.045,.032,.017,row===3?pal.brick:pal.straw,undefined,5);
      }
      for(const x of [-.64,-.22,.22,.64])g.block(x,.016,-.65,.046,.234,.049,pal.oak);
      for(const y of [.083,.177])g.block(0,y,-.645,1.32,.033,.027,pal.edge);
    },
    // Unpainted garden/market curb, not the game's 1.9-tile combat palisade:
    // each 0.49-tile section has three capped stakes under 0.95 tile high.
    // Civil trades kit: independent static meshes, y-up and one tile per unit.
    grainSacks(g,s){
      const cloth=s==="arid"?0xc6a879:s==="pine"?0xbeb49e:0xc6b28b;
      for(const [x,z,r,h] of [[-.225,.032,.154,.335],[.063,.12,.144,.28],[.19,-.145,.126,.308],[-.03,-.18,.111,.265]]){
        g.lathe([[x,0,z,r*.67],[x,.065,z,r],[x,h*.72,z,r*.83],[x,h*.95,z,r*.48],[x,h,z,r*.43]],9,
          [cloth,pal.straw,pal.beige],cloth);
        g.cylinder(x,h-.034,z,.022,r*.49,r*.47,pal.wood,null,8);
        g.beam([x-r*.3,h-.012,z],[x+r*.47,h-.004,z+.012],.020,.012,pal.edge);
      }
    },
    grainRicks(g,s){
      const straw=s==="pine"?0xb1a177:s==="arid"?0xd5ac62:0xbda368;
      for(const [x,z,H,R] of [[-.32,.03,.53,.285],[.21,-.10,.47,.259]]){
        const base=.09;
        g.lathe([[x,.007,z,R*.88],[x,base,z,R],[x,H*.69,z,R*.91],[x,H*.91,z,R*.35],[x,H,z,R*.19]],10,
            [straw,pal.straw,pal.beige],straw);
        g.cylinder(x,H*.59,z,.035,R*.93,R*.91,pal.wood,null,10);
        for(let j=0;j<7;j++){
          const a=j*6.283185/7,dx=Math.sin(a),dz=Math.cos(a);
          g.beam([x+dx*R,.063,z+dz*R],[x+dx*.053,H+.01,z+dz*.05],.022,.017,j%3?straw:pal.cut);
        }
      }
    },
    fieldRows(g,s){
      const dry=s==="arid",cold=s==="pine";
      const soil=dry?0xa16c45:cold?0x756552:0x856546;
      const leaves=dry?[0x8a934d,0x758945]:cold?[0x86945e,0x547446]:[0x95a84e,0x718443];
      g.block(0,.008,0,1.42,.039,1.38,soil);
      for(let row=0;row<4;row++){
        const x=(row-1.5)*.323;
        g.block(x,.044,0,.231,.019,1.32,row%2?soil:0x927152);
        for(let k=0;k<8;k++){
          const z=(k-3.5)*.157,h=.15+((row+k)%3)*.021;
          g.cylinder(x,.052,z,h,.031,.017,leaves[row%2],leaves[0],5);
          for(let j=0;j<4;j++){
            const a=j*1.570796+(k%2)*.6,dx=.071*Math.cos(a),dz=.066*Math.sin(a);
            g.tri([x-.018,.074,z-.022],[x+dx,.122+h*.58,z+dz],[x+.018,.081,z+.013],leaves[j%2]);
          }
          if(row%2===0)g.cylinder(x,.052+h,z,.041,.024,.023,dry?0xd4ac61:0xc8a959,undefined,5);
        }
      }
      for(const x of [-.69,.69])g.block(x,.02,0,.037,.061,1.37,dry?0xc2a474:pal.wood);
      for(const z of [-.67,.67])g.block(0,.02,z,1.42,.061,.039,dry?0xc2a474:pal.wood);
      if(dry){g.block(0,.055,0,.055,.007,1.27,0x547c78);g.block(0,.050,0,.09,.006,1.29,0x453c2f);}
    },
    granary(g,s){
      const dry=s==="arid",cold=s==="pine",width=1.05;
      const tile=dry?0xb28254:cold?0x69665a:0xa38b5e, trim=dry?0xa4825f:0x8d6d4f;
      g.block(0,.042,0,.99,.096,.90,pal.ash);
      for(const x of [-.42,.42])for(const z of [-.33,.33])g.block(x,.08,z,.095,.168,.073,pal.oak);
      g.block(0,.208,-.056,.92,.53,.72,dry?0xb39a74:0x957b58);
      for(let j=0;j<6;j++)g.block(0,.222+j*.076,-.418,.93,.011,.016,pal.oak);
      for(const x of [-.435,.435])g.block(x,.20,.323,.06,.55,.045,pal.oak);
      g.block(-.14,.19,.337,.31,.47,.026,pal.dark);
      g.block(.252,.37,.33,.215,.181,.029,pal.iron);
      g.block(.251,.454,.351,.259,.047,.028,trim);
      for(const x of [-.058,.071])g.block(.253+x,.405,.361,.021,.145,.022,pal.oak);
      const ridge=cold?1.22:1.12;
      for(let j=0;j<8;j++){
        const a=(j/8-.5)*1.22,b=a+.149;
        const c=j%4?tile:trim;
        g.quad([a,.73,-.503],[a,ridge,-.04],[b,ridge,-.04],[b,.73,-.503],c);
        g.quad([a,ridge,-.04],[a,.72,.478],[b,.72,.478],[b,ridge,-.04],c);
      }
      for(const x of [-.54,.54])g.tri([x,.74,-.452],[x,.74,.442],[x,ridge-.043,-.04],trim);
      g.beam([-width*.60,ridge+.015,-.04],[width*.60,ridge+.015,-.04],.064,.061,pal.edge);
      g.beam([-.50,.095,.39],[.57,.10,.39],.078,.067,pal.ash);
    },
    orePile(g,s){
      const hues=s==="arid"?[0x867661,0x9e8964,0x72644e,0xb09b64]:s==="pine"?
        [0x6c6c64,0x8e8674,0x5f625d,0xa99c70]:[0x716c65,0x948878,0x5e6059,0xab9869];
      for(let j=0;j<14;j++){
        const a=j*2.40,r=j<8?.36-(j%3)*.033:j<11?.2:.08;
        const x=Math.sin(a)*r*.98,z=Math.cos(a)*r*.77,y=j<8?0:j<11?.086:.173;
        const q=.085+(j%4)*.027;
        g.cylinder(x,y,z,.102+(j%4)*.015,q,q*.78,hues[j%4],hues[(j+1)%4],5+(j%2));
      }
    },
    oreBin(g,s){
      g.block(0,.033,0,1.02,.119,.66,pal.oak);
      for(const x of [-.495,.495])g.block(x,.04,0,.061,.29,.69,pal.wood);
      for(const z of [-.31,.31])g.block(0,.045,z,.99,.252,.065,pal.edge);
      g.block(0,.042,0,.043,.24,.58,pal.oak);
      for(const x of [-.41,.41])g.block(x,.02,.348,.075,.27,.027,pal.iron);
      g.append(asset("orePile",s),-.238,.128,0,.21,.58);
      g.append(asset("orePile",s),.236,.128,.012,.37,.61);
    },
    assayHearth(g,s){
      const dry=s==="arid",cold=s==="pine";
      const rock=dry?0x9c8767:cold?0x787674:0x877c6c, stone=dry?0xb8a183:cold?0x999891:0xa79b88;
      g.block(0,.012,0,1.25,.126,1.11,rock);
      g.block(0,.098,-.077,.82,.59,.72,rock);
      g.block(0,.64,-.095,.91,.097,.78,stone);
      for(let row=0;row<4;row++)for(let j=0;j<4;j++){
        const x=(j-1.5+(row%2)*.14)*.196,y=.111+row*.135;
        if(x>-.224&&x<.213&&row<3)continue;
        g.block(x,y,.296,.175,.119,.032,(row+j)%3?stone:rock);
      }
      const mouth=[[[-.228,.14,.324],[.228,.14,.324],[.217,.379,.324],[-.212,.379,.324]],
        [[-.213,.379,.324],[.218,.379,.324],[.116,.516,.324],[-.112,.516,.324]]];
      for(const [a,b,c,d] of mouth)g.quad(a,b,c,d,0x362d2b);
      g.block(.014,.125,.337,.34,.039,.072,0xb46336);
      for(let j=0;j<6;j++)g.cylinder((j-2.5)*.054,.15,.359-(j%3)*.016,.031,.039,.021,j%2?0xca7750:0xe5a156,undefined,6);
      g.block(-.014,.104,.437,.52,.074,.281,stone);
      g.block(-.155,.726,-.144,.37,.627,.382,rock);
      for(let j=1;j<=4;j++)g.block(-.155,.75+j*.121,-.348,.35,.014,.022,0x6f6152);
      g.block(-.155,1.332,-.143,.456,.081,.444,stone);
      g.block(-.155,1.410,-.143,.356,.025,.344,0x524944);
      if(cold){g.block(.36,.57,-.411,.16,.077,.344,0xb0b2ab);}
    },
    masonryShelter(g,s){
      const dry=s==="arid",cold=s==="pine",wall=dry?0xb59a6e:cold?0x948f88:0xa39b88,
        roof=dry?0x80644d:cold?0x5b6570:0x726353;
      g.block(0,.014,0,1.32,.084,.99,wall);
      for(const x of [-.554,.554]){
        for(let j=0;j<4;j++)g.block(x+.012*(j%2),.075+.148*j,.315,.163,.137,.168,j%2?wall:pal.ash);
        for(let j=0;j<4;j++)g.block(x-.008*(j%2),.075+.157*j,-.345,.169,.144,.168,j%2?wall:pal.ash);
      }
      for(let j=0;j<8;j++)g.block((j-3.5)*.144,.11,-.378,.131,.521,.068,wall);
      for(let j=0;j<8;j++){
        const a=(j-4)*.169,b=a+.161,c=j%3?roof:pal.edge;
        g.quad([a,.865,-.502],[a,.651,.472],[b,.651,.472],[b,.865,-.502],c);
      }
      g.beam([-.681,.652,.469],[.684,.651,.469],.067,.066,pal.oak);
      g.append(asset("cutBlocks",s),.038,.088,-.041,0,.81);
    },
    cutBlocks(g,s){
      const c=s==="arid"?[0xb49c7d,0xc1a681,0x9b8569]:s==="pine"?
        [0x9a9993,0xa6a59d,0x8e8f88]:[0x969184,0xaca99a,0x888475];
      for(const [x,y,z,w,h,d,k] of [
        [-.305,.028,.106,.285,.142,.469,0],[.005,.028,.106,.283,.139,.461,1],[.307,.028,.106,.275,.137,.458,0],
        [-.305,.173,.094,.273,.134,.419,1],[.005,.169,.08,.272,.133,.436,0],
        [-.150,.310,.084,.447,.081,.331,1],[.284,.167,.078,.24,.097,.387,2]
      ]){
        g.block(x,y,z,w,h,d,c[k]);g.block(x,y+h,z,w*.94,.012,d*.93,c[(k+1)%3]);
      }
      g.block(-.06,.047,-.232,.80,.089,.049,pal.wood);
    },
    stoneTable(g,s){
      const slab=s==="arid"?0xb6a084:s==="pine"?0xa4a49b:0xaaa594;
      for(const x of [-.295,.295]){g.block(x,.023,0,.143,.267,.383,pal.ash);g.block(x,.225,0,.183,.089,.397,slab);}
      g.block(0,.316,.012,.826,.097,.444,slab);
      g.block(.112,.420,.022,.387,.103,.274,pal.ash);
      g.block(-.213,.407,.074,.142,.041,.086,pal.iron);
      g.beam([-.202,.449,.073],[-.366,.426,-.058],.024,.026,pal.oak);
      for(let j=0;j<4;j++)g.block(-.198+j*.144,.03,.267+j*.011,.076,.034,.054,j%2?slab:pal.ash);
    },
    curbPalisade(g,s){
      const wood=s==="arid"?0x907151:s==="pine"?0x645b4d:0x80654b;
      const posts=[-.167,0,.167];
      for(let j=0;j<posts.length;j++){
        const x=posts[j],z=[.006,-.014,.004][j], h=[.775,.842,.722][j];
        g.cylinder(x,0,z,h,.075,.061,[wood,pal.wood,pal.edge][j],undefined,6);
        g.cylinder(x,h-.002,z,.095,.061,.011,pal.cut,pal.cut,6);
        if(j<2){
          g.beam([x-.022,.17,z+.053],[x+.009,h-.084,z+.058],.015,.009,pal.dark);
          g.block(x,.49,z-.063,.033,.039,.023,pal.wood);
        }
      }
      for(const y of [.255,.495])g.beam([-.23,y,-.064],[.23,y+.025,-.06],.072,.086,wood);
    },
    stoneEdge(g){
      for(let j=0;j<5;j++){
        const x=(j-2)*.181,z=.015*(j%3-1);
        // low, interrupted edging, not a full wall
        g.block(x,.002,z,.169,.114+(j%3)*.022,.19,stone[j%4]);
        if(j!==1)g.block(x+.027,.103+(j%3)*.018,z+.016,.126,.044,.144,stone[(j+1)%4]);
      }
    },
    flowers(g,s){
      const blooms=s==="arid"?[0xe9b253,0xdb843f]:[0xe6c25f,0xd6b1b5,0xe4d9a4];
      for(let i=0;i<9;i++){
        const a=i*2.40,r=.04+i*.020,x=Math.sin(a)*r,z=Math.cos(a)*r,h=.10+(i%3)*.044;
        g.beam([x,.004,z],[x*.96,h,z*.95],.013,.013,pal.darkLeaf);
        g.cylinder(x,h,z,.021,.032,.027,blooms[i%blooms.length],undefined,5);
      }
    },
    depot(g,s){
      const roof=s==="arid"?0x866141:s==="pine"?0x586367:0x695642;
      g.block(0,.01,-.46,1.43,.82,.076,pal.oak);
      for(let j=0;j<11;j++)g.block((j-5)*.126,.036,-.392,.115,.752,.034,j%3?pal.wood:pal.edge);
      for(const x of [-.679,.678])for(const z of [-.421,.349])g.block(x,.009,z,.068,.813,.062,pal.dark);
      for(const side of [-1,1]){
        const x=side*.676;
        g.block(x,.04,-.164,.061,.705,.558,pal.wood);
        g.beam([x,.041,.33],[x,.79,-.41],.043,.046,pal.oak);
      }
      for(let j=0;j<11;j++){
        const a=(j-5.5)*.14,b=a+.133;
        const tint=j%3===0?pal.edge:roof;
        g.quad([a,.754,-.518],[a,1.12,-.029],[b,1.12,-.029],[b,.754,-.518],tint);
        g.quad([a,1.12,-.029],[a,.749,.540],[b,.749,.540],[b,1.12,-.029],tint);
      }
      g.beam([-.812,1.125,-.029],[.809,1.125,-.029],.05,.063,pal.wood);
      g.block(0,.019,0,1.44,.042,.99,0x8a7359);
      g.append(asset("planks",s),-.293,.049,-.133,PI*.5,.78);
      g.append(asset("crate",s),.364,.047,-.078,.16,.86);
    }
  };
  return Object.freeze({asset,bake,names:Object.freeze(Object.keys(build))});
})();
  /* Group decoration by activity, with a clear door, square and outer entries.
   * Each little yard is one static Three.js mesh, independent of navigation.
   * Civic props whose footprint overlaps a later player's structure are hidden.
   */
  // Native neutral production specialties. Reuse the already-reserved
  // decorative yards; no additional scene nodes or simulation objects.
  function cvDressTownTrade(yards,resource,style,paint){
    if(resource==="wood")return;
    let work=[],depot=[],trade=[];
    if(resource==="food"){
      work=[paint("fieldRows",-.24,.016,.14,1.05),paint("grainRicks",.55,-.52,.34,.80),paint("grainSacks",.57,.57,-.14,.83)];
      depot=[paint("granary",-.18,-.075,.21,1.03),paint("grainSacks",.58,.37,-.2,.92),paint("grainRicks",.01,.62,-.33,.70),paint("pot",.76,-.49,.2,.75)];
      trade=[paint("workbench",-.18,-.37,-.90,.87),paint("baskets",-.18,.073,-.22,.88),
        paint("grainSacks",.46,.423,.2,1.08),paint("grainRicks",.442,-.691,.65,.83),
        paint("cart",.727,-.185,.74,.82),paint("baskets",-.49,.568,.33,1.16),
        paint("pot",.692,.879,.18,.92)];
    }else if(resource==="gold"){
      work=[paint("assayHearth",-.10,-.09,-.15,1.04),paint("orePile",.62,-.17,.24,1.04),
        paint("orePile",-.58,.59,-.41,.79),paint("bench",.43,.60,.42,.91)];
      depot=[paint("oreBin",-.26,-.17,-.36,1.18),paint("orePile",.54,.27,.41,1.18),
        paint("cart",.488,-.345,.61,.85),paint("barrel",-.67,.51,.27,.90),
        paint("orePile",-.26,.58,-.41,.86)];
      trade=[paint("stall",-.23,-.37,-1.49,.91),paint("oreBin",.33,.55,-.37,1.09),
        paint("crate",.49,-.61,.1,.83),paint("pot",-.794,.42,.13,.87),
        paint("orePile",.946,.30,.75,.81),paint("barrel",.99,-.64,.27,.81)];
    }else if(resource==="stone"){
      work=[paint("stoneTable",-.24,-.14,-.30,1.0),paint("cutBlocks",.51,.287,.12,.96),
        paint("cutBlocks",.438,-.521,-.54,.78),paint("stoneEdge",-.601,.59,.26,.94)];
      depot=[paint("masonryShelter",-.065,-.09,.17,1.0),paint("cutBlocks",.45,.547,.243,.79),
        paint("stoneEdge",-.58,.496,.21,.81),paint("crate",.693,-.449,.32,.68)];
      trade=[paint("cutBlocks",-.133,-.339,.39,1.14),paint("cutBlocks",.47,.51,-.22,1.11),
        paint("stoneTable",.71,-.344,.11,.76),paint("cart",.88,.415,.385,.81),
        paint("stoneEdge",-.673,.526,-.24,.80),paint("pot",-.801,-.26,.24,.76)];
    }else return;
    const byName={workyard:work,depot,market:trade};
    for(const yard of yards)if(Object.hasOwn(byName,yard[0]))yard[5]=byName[yard[0]];
  }


  const cvTownPropGeometry=new Map();
  function cvTownPropDressing(site,land,terrain) {
    const color=new et(), w=site.size/2+2;
    const style=terrain==="oasis"?"arid":terrain==="fjord"||terrain==="ridge"?"pine":"temperate";
    const paint=(name,x,z,yaw=0,scale=1)=>[name,x,z,yaw,scale];
    const workshop=site.resource==="wood"?
      [paint("logs",-.03,.25,-.21),paint("planks",.55,-.40,1.41,.88),paint("sawhorse",-.55,-.37,-.21,.84)]:
      [paint("workbench",-.27,.21,-.28,.92),paint(site.resource==="food"?"baskets":"crate",.47,-.22,.41,1.06),paint("planks",-.30,-.45,.82,.83)];
    const supply=site.resource==="stone"?"pot":site.resource==="food"?"baskets":"barrel";
    const yards=[
      // Extra working street hugs the industry's *outside*, not the approach to the tower.
      ["workyard", -w-.22,2.87, 1.14, .94, [
        ...workshop,paint("workbench",.41,-.59,1.57,.66),paint("bench",.56,.43,-.39,.82),
        paint("crate",-.62,.58,.17,.65),paint("flowers",-.86,-.61,.14,1.0)]],
      ["depot",-w-.63,-2.16,1.14,.95,[
        paint("depot",-.08,-.018,.12,.93),paint(supply,.66,-.272,.21,.96),
        paint("planks",.28,.711,.21,.78),paint("crate",-.655,.63,.43,.75),
        paint("flowers",.79,.48,.65,1.0)]],
      // Laundry and a vegetable plot make the existing residence read as an inhabited yard.
      ["garden",w-1+.621,-w+.699,.275,.245,[
        paint("kitchenBed",0,0,0,1)]],
      // Small stall awnings and a cart read together as the extended market.
      ["market",w-.89,3.42,1.38,1.31,[
        paint("stall",-.16,-.39,-1.13,1.10),
        paint("stall",.43,.54,-1.32,1.0),
        paint("cart",.99,-.05,.6,.86),paint("crate",-.46,.64,-.16,.83),
        paint("crate",-.20,.89,.43,.63),paint("barrel",.13,.94,.12,.82),
        paint("barrel",.64,-.733,.12,.99),paint("pot",.83,.841,-.23,.92),
        paint("baskets",.53,-.837,.23,.82)]],
      // Low broken borders mark the precinct, with an ample foot entrance in between.
      ["edge",-2.55,5.38,1.22,.57,[
        paint("stoneEdge",-.70,-.34,-.39,1.02),paint("flowers",-.76,-.06,.12,1.05),
        paint("curbPalisade",-.18,-.074,-.47,.91),
        paint("curbPalisade",.19,.12,-.37,.94),
        paint("curbPalisade",.55,.241,-.39,.88),
        paint("flowers",.69,.38,.76,.89)]],
      ["edge-other",2.49,5.34,1.13,.66,[
        paint("stoneEdge",.44,-.35,.47,1.0),paint("flowers",.48,-.083,.13,.89),
        paint("curbPalisade",-.05,-.021,.54,.89),
        paint("curbPalisade",-.429,.21,.56,.97),
        paint("curbPalisade",-.781,.403,.46,.84),
        paint("pot",.68,-.26,.16,.82),paint("flowers",-.68,.49,.22,.83)]]
    ];
    cvDressTownTrade(yards,site.resource,style,paint);
    const groups=new zn();
    groups.name="cvTownPropDressing";
    for(const [name,x,z,hw,hd,layout] of yards){
      const key=[name,style,site.resource].join("/");
      let geometry=cvTownPropGeometry.get(key);
      if(!geometry) {
        const data=CVTownKit.bake(p=>{
          for(const [a,b,c,turn,scale] of layout)p.append(CVTownKit.asset(a,style),b,0,c,turn,scale);
        });
        const rgb=new Float32Array(data.color.length*3);
        data.color.forEach((v,i)=>{color.setHex(v).toArray(rgb,i*3)});
        geometry=new li();
        geometry.setAttribute("position",new qt(data.pos,3));
        geometry.setAttribute("color",new qt(rgb,3));
        geometry.computeVertexNormals();
        geometry.computeBoundingBox();
        geometry.computeBoundingSphere();
        cvTownPropGeometry.set(key,geometry);
      }
      const mesh=new ci(geometry,cvVillageMaterials.get(land));
      mesh.name="cvTownProp:"+name;
      mesh.position.set(site.x+x,.019,site.z+z);
      mesh.raycast=()=>{};
      mesh.castShadow=false; mesh.receiveShadow=true;
      mesh.userData.bounds=[hw,hd];
      if(name==="garden")mesh.userData.cottageLot=site.lots.find(l=>l.variant===1);
      groups.add(mesh);
    }
    return groups;
  }
  function cvTownPropVisibility(group,game,discovered,shade){
    // Do not alter the game or construct a new collision map. On terrain already
    // eligible for ordinary houses, hide a yard if a real building occupies its envelope.
    group.visible=discovered;
    if(!group.visible)return;
    for(const yard of group.children) {
      const {x,z}=yard.position, visible=!!game.explored[Le(x,z)];
      if(!visible){yard.visible=false;continue;}
      if(yard.userData.version!==game.version) {
        yard.userData.version=game.version;
        const [hw,hd]=yard.userData.bounds;
        const lot=yard.userData.cottageLot;
        const inLot=lot&&x-hw>=lot.x-lot.size/2&&z-hd>=lot.z-lot.size/2&&x+hw<=lot.x+lot.size/2&&z+hd<=lot.z+lot.size/2;
        let clear=x-hw>=0&&z-hd>=0&&x+hw<roadW&&z+hd<game.height&&
          (yard.name!=="cvTownProp:garden"||inLot);
        for(let row=Math.floor(z-hd);clear&&row<=Math.floor(z+hd);row++)
          for(let col=Math.floor(x-hw);col<=Math.floor(x+hw);col++){
            const j=Le(col,row), occupied=game.nav.occ[j];
            if(game.grid[j]||occupied?.type==="building"||(lot&&occupied!==lot)){clear=false;break;}
          }
        yard.userData.clear=clear;
      }
      yard.visible=yard.userData.clear;
      // Native batched ground shade, not an extra mesh or shadow-caster pass.
      if(yard.visible&&yard.name==="cvTownProp:depot")shade(x,z,1.65);
      if(yard.visible&&yard.name==="cvTownProp:market"){shade(x-.5,z-.25,1.0);shade(x+.22,z+.64,.9);}
    }
  }
  function sb(i, e, t, n) {
    let s = i.game;
    if(s.camps)rdModels(i,s);for (let r of s.sites) {
      let o = s.get(r.fort), a = i.villages.get(r.id);
      if (!i.inFrame(r, 12)) {
        a && (a.visible = false);
        continue;
      }
      if (!a && tfLater(i)) continue;
      if (!a || a.userData.owner !== r.owner) {
        a?.removeFromParent();
        let c = s.teams[r.owner], d = c ? Ui[r.owner] : pu;
        a = new zn(), a.userData.owner = r.owner, a.userData.entity = r.id;
        for (let l of r.lots) {
          let h = j3(r.resource, d, l.variant);
          h.position.set(l.x, 0.012, l.z), a.add(h);
        }
        let u = Zl(r.kind, c?.faction || "vale", r.kind === "keep" ? 3 : 2, d, 5e3 - r.id, 0, "", r.kind==="keep");
        u.position.set(r.x, 0.012, r.z), a.add(u), i.villages.set(r.id, a), i.scene.add(a);
        a.add(cvVillageSquare(r,i.land,s.options.map));
        a.add(cvTownPropDressing(r,i.land,s.options.map));
      }
      a.visible = lnKnown(s, r);
      a.children[4].visible = !!s.explored[Le(r.x,r.z)];
      cvTownPropVisibility(a.children[5],s,a.children[4].visible,t);
      let f = a.children[3];
      f.visible = !(r.rebuild > s.time) && (!o || !s.seen(o)), f.visible && (y0(f, e, false), t(r.x, r.z, r.size * 1.94));
      for (let c of r.lots) {
        let d = a.children[c.variant];
        t(c.x, c.z, 2.95);
        for (let [u, l, h] of lnOn(i) ? [] : d.userData.smoke || []) for (let p = 0; p < 5; p++) {
          let A = (p / 5 + e * 0.19 + c.variant * 0.14) % 1;
          n(c.x + u + A * A * 0.84, l + A * 1.1, c.z + h + 0.2 * A, 0.27 + 0.27 * Math.sin(A * Math.PI) - 0.16 * A, 14736848);
        }
      }
    }
  }
  function B6(i, e) {
    let t = i.project(e, e.rebuild ? 1.7 : mxDeck(e) + 1.2), n = i.heightPx * Math.sin(i.view.pitch) * (e.size / 2 + 0.55);
    return { x: Math.round(t.x), y: Math.round(t.y - n) - 17 };
  }
  function rb(i, e, t) {
    for (let n of i.game.sites) {
      let s = i.townLabels?.get(n);
      if (s && Math.abs(e - s.x) <= s.w / 2 && t >= s.y - 13 && t <= s.y + (s.detailed ? 33 : 13)) return n;
    }
  }
  function ob(i, e, t, n, s, r) {
    i.fillStyle = "#0c1c23f2", i.strokeStyle = r, i.lineWidth = 1.2, i.beginPath(), i.roundRect(e, t, n, s, 5), i.fill(), i.stroke();
  }
  function L6(i) {
    let e = [], t = (n) => Math.round(n * 100) / 100;
    return i.counter > 1 && e.push("Counter \xD7" + t(i.counter)), i.stance > 1 && e.push("Braced +22%"), i.impact < 1 ? e.push("Charge stopped") : i.impact === 1.35 ? e.push("Rear +35%") : i.impact > 1 && e.push(i.impact > 2 ? "Rear charge" : "Charge +" + t((i.impact - 1) * 100) + "%"), i.block && e.push("Shield \u2212" + 100 * i.block + "%"), i.cover && e.push("Cover \u221225%"), i.wall && e.push("Shield wall \u221215%"), i.inspired && e.push("Inspired +18%"), e.length || e.push(i.armor ? "Armour absorbs " + t(Math.min(i.armor, i.raw - 1)) : "No armour reduction"), e.join("   \xB7   ");
  }
  function lb(i, e) {
    let t = e.hover, n = i.game;
    if (!t || t.hp <= 0 || tmFar(i) || !e.selected?.length || e.drag || e.preview || !n.hostile(0, t.team) || !n.seen(t) || t.post) return;
    let s = /* @__PURE__ */ new Set(), r, o;
    for (let T of e.selected) {
      let v = n.get(T);
      if (!v || v.team !== 0 || v.type !== "unit" || !te[v.kind].damage || v.kind === "villager") continue;
      let S = v.kind + (v.post ? "#" : v.steady >= 8 ? "+" : Ko(v) ? "!" : "");
      if (s.has(S)) continue;
      s.add(S);
      let I = ed(n, v, t), P = v.post ? 1 : Or(te[t.kind], te[v.kind]);
      (!r || I.damage > r.hit.damage) && (r = { u: v, hit: I }), P > 1 && (!o || P > o.risk) && (o = { u: v, risk: P });
    }
    if (!r) return;
    let { u: a, hit: f } = r, c = i.ctx, d = i.screen(t), u = n.stats(t);
    if (d.x < 0 || d.y < 0 || d.x > i.width || d.y > i.height) return;
    let l = te[t.kind] ? troopLabel(n.teams[t.team].faction,t.kind) : Me[t.kind].name, h = o ? "#ffae91" : f.mult > 1 ? "#94edcd" : "#ffda98", p = l + "   \xB7   " + u.armor + " melee   " + u.missile + " missile armour", A = troopLabel(n.teams[a.team].faction,a.kind) + "   \u2248 " + Math.round(f.damage * 10) / 10 + " per hit", m = L6(f), x = o ? l + " counters " + troopLabel(n.teams[o.u.team].faction,o.u.kind) : "";
    c.save(), c.font = "600 12px Inter, sans-serif";
    let b = Math.max(172, ...[p, A, m, x].map((T) => c.measureText(T).width + 24)), w = o ? 86 : 68, y = Ie(d.x + b + 35 < i.width ? d.x + 25 : d.x - 25 - b, 12, i.width - b - 12), g = Ie(d.y - w - 20, 70, i.height - w - 168);
    ob(c, y, g, b, w, h + "b7"), c.textAlign = "left", c.textBaseline = "middle", c.fillStyle = "#f8edd5", c.fillText(p, y + 11, g + 16), c.fillStyle = "#eef6f2", c.fillText(A, y + 11, g + 35), c.font = "500 12px Inter, sans-serif", c.fillStyle = f.mult > 1 ? "#94edcd" : "#ffda98", c.fillText(m, y + 11, g + 53), o && (c.fillStyle = h, c.fillText(x, y + 11, g + 71)), c.restore();
  }
  var Fm = Math.PI * 2, ir = Math.PI, Yl = new ie(), Si = new St(), Nm = new et();
  function fb(i, e = 1) {
    let t = new da(16774633, 10003082, 1.61 * e), n = new Ks(16770752, 2.66 * e);
    n.position.set(-10, 13, 5);
    let s = new Ks(10931967, 0.67 * e);
    return s.position.set(7, 5, -4), i.add(t, n, n.target, s), n;
  }
  function E0(i) {
    return Ui[i.id];
  }
  function C0(i) {
    let e = /* @__PURE__ */ new Set();
    function t(n) {
      !n || e.has(n) || (e.add(n), n.dispose());
    }
    i.traverse((n) => {
      t(n.geometry), t(n.material?.map), t(n.material), t(n.shadow), n.isInstancedMesh && t(n);
    });
  }
  var Um = class {
    constructor(e) {
      this.renderer = e, this.map = /* @__PURE__ */ new Map(), this.scene = new Po(), this.camera = new gr(-1, 1, 1, -1, 0.01, 55), fb(this.scene, 1.18), this.camera.position.set(6, 5, 11), this.surface = new Mf(172);
    }
    image(e, t, n = 0) {
      let s = [e, t.faction, t.id, Me[e] || e === "villager" ? t.age : 0, n].join("_");
      if (this.map.has(s)) return this.map.get(s);
      let r = Me[e]||["oreHouse","freeCompany","silkHall","merchantWagon"].includes(e), o = E0(t), a = r ? Zl(e, t.faction, t.age, o) : knLoosen(ya(e, t.faction, o, t.age, n), 1 + t.id);
      r || (to(a, "idle", 0.25, 0, 0), a.rotation.y = 0.35), r && twShow(a, true, 1, true), this.scene.add(a);
      const dusk = twGlow.value; twGlow.value = 0;
      let f = r ? new an().setFromObject(a) : knFrameBox(a, new an()), c = f.getCenter(new ie()), d = f.getSize(new ie()), u = this.camera;
      u.position.set(7, r ? 7.4 : 4.2, 13).add(c), u.lookAt(c);
      let l = Math.max(d.x * 0.67, d.y * 0.53, d.z * 0.59);
      u.top = u.right = l, u.bottom = u.left = -l, u.updateProjectionMatrix();
      const lamps = r ? [] : this.scene.children.filter((q) => q.isLight);
      for (const q of lamps) q.intensity *= 1.5;
      let h = this.surface.render(this.renderer, this.scene, u).toDataURL(); twGlow.value = dusk;
      for (const q of lamps) q.intensity /= 1.5;
      return this.scene.remove(a), this.map.set(s, h), h;
    }
  }, k0 = class {
    constructor(e, t, n) {
      this.gl = new t0({ canvas: e, antialias: true, stencil: true, powerPreference: "high-performance", alpha: false }), vsFirst(this.gl), this.gl.shadowMap.enabled = true, this.gl.shadowMap.type = ua, this.pipeline = new yf(this.gl), this.canvas = e, this.overlay = t, this.ctx = t.getContext("2d"), this.camera = new gr(-10, 10, 10, -10, 0.1, 185), this.portraits = new Um(this.gl), this.ray = new Pl(), this.quality = 1, this.resize(), this.reset(n), e.addEventListener("webglcontextlost", () => {
        this.lost = true, this.actors?.reset(), C0(this.scene), this.land.shroud.dispose(), this.pipeline.target?.dispose(), C0(this.pipeline.screen), this.portraits.surface.target.dispose(), this.kits && (C0(this.kits.scene), this.kits.surface.target.dispose());
      }), e.addEventListener("webglcontextrestored", () => {
        vsFirst(this.gl), this.lost = false, this.pipeline = new yf(this.gl), this.resize();
      });
    }
    showKits(e, t, n, s = false) {
      this.kits ??= new x0(fb), this.kits.mount(e, t, n, s), this.kits.draw(this.gl, 0);
    }
    reset(e) {
      if (this.scene) {
        this.actors?.reset(), this.remains.reset();
        for (let n of [...this.models.values(), ...this.villages.values(), ...this.ghosts]) n.removeFromParent();
        cvVillageMaterials.get(this.land)?.dispose();
        C0(this.scene), this.land.shroud.dispose();
      }
      this.game = e, this.scene = new Po(), this.scene.background = new et("#193039");
      let t = V3(this.scene);
      this.sun = t.sun, this.sky = t.sky, this.land = new g0(e, this.scene), this.villages = /* @__PURE__ */ new Map(), this.models = /* @__PURE__ */ new Map(), this.remains = new u0(this), this.actors = this.gl.extensions.has("WEBGL_multi_draw") ? new v0(this.scene) : null, this.ghosts = [], this.previewKey = "", this.effects = [], this.pings = [], this.view = { x: e.me.home.x + 1, z: e.me.home.z + 0.16, angle: 0.53, pitch: 0.765, span: 21.4 }, this.syncCamera(), this.initExtras(), this.time = 0;
    }
    resize() {
      let e = this.width = window.innerWidth, t = this.height = window.innerHeight;
      this.ratio = Math.min(devicePixelRatio || 1, this.quality === 2 ? 2 : 1.35), this.gl.setPixelRatio(this.quality === 0 ? 0.75 : this.ratio), this.gl.setSize(e, t, false), this.overlay.width = e * this.ratio, this.overlay.height = t * this.ratio, this.ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0), this.gl.shadowMap.enabled = this.quality !== 0, this.lost || this.pipeline.resize(this.quality), this.view && this.syncCamera();
    }
    pan(e, t) {
      tmPan(this, e, t);
    }
    focus(e, t) {
      tmFocus(this, e, t);
    }
    zoom(e, t = this.width / 2, n = this.height / 2) {
      tmZoom(this, e, t, n);
    }
    syncCamera() {
      tmSync(this);
    }
    inFrame(e, t = 2) {
      let n = this.camera, s = n.matrixWorldInverse.elements;
      return Math.abs(e.x * s[0] + e.z * s[8] + s[12]) < n.right + t && Math.abs(e.x * s[1] + e.z * s[9] + s[13]) < n.top + t;
    }
    project(e, t = 0) {
      return Yl.set(e.x, t, e.z).project(this.camera), { x: (Yl.x + 1) * this.width * 0.5, y: (1 - Yl.y) * this.height * 0.5 };
    }
    at(e, t) {
      let n = this.view, s = Math.cos(n.angle), r = Math.sin(n.angle), o = n.span / this.height, a = (e - this.width * 0.5) * o, f = (t - this.height * 0.5) * o / Math.sin(n.pitch);
      return { x: n.x + s * a + r * f, z: n.z - r * a + s * f };
    }
    elevation(e) {
      return e.climb ? dc(mxDeck(this.game.get(e.climb.fort)) || 0, e.climb.rise) : e.type === "unit" ? e.gallery?.y ?? (e.post && mxDeck(this.game.get(e.post)) || 0) : 0;
    }
    screen(e) {
      let t = this.models.get(e.id);
      return this.project(t?.visible ? t.position : e, this.elevation(e) + (e.type === "unit" ? te[e.kind].role === "Siege" ? e.kind === "siegeTower" || e.kind === "trebuchet" ? 1.1 : 0.67 : te[e.kind].large ? 0.91 : te[e.kind].mounted ? 0.62 : 0.43 : e.type === "building" ? Math.min(e.size * 0.6, 1.5) : 0.4));
    }
    pick(e, t, n = false, s = false) {
      let far = tmPick(this, e, t);
      if (far !== undefined) return far;
      let r = this.game, o = this.at(e, t), a = this.heightPx, f = null, c = 1 / 0, d = null;
      for (let m of r.units) {
        if (sbHost(r,m)||!r.seen(m)) continue;
        let x = this.screen(m), b = yn(x.x - e, x.y - t), w = Math.max(10, a * (te[m.kind].large ? 0.86 : te[m.kind].role === "Siege" ? 0.73 : te[m.kind].mounted ? 0.55 : 0.4));
        b < w * w && b < c && (c = b, f = m);
      }
      if (f?.post && n && (d = r.get(f.post)), f && (!n || s && f.climb && r.hostile(0, f.team))) return f;
      let u = rb(this, e, t);
      if (u) return u;
      let l = [];
      for (let m of r.buildings) {
        if (!r.seen(m) || $(m, o) > 100) continue;
        let x = this.models.get(m.id);
        x?.visible && l.push(x);
      }
      for (let m of r.sites) {
        let x = this.villages.get(m.id);
        if (x?.visible && $(m, o) < 230) for (let b of x.children) b.visible && l.push(b);
      }
      if (this.ray.setFromCamera({ x: e / this.width * 2 - 1, y: 1 - t / this.height * 2 }, this.camera), d) return d;
      let h = this.ray.intersectObjects(l, true);
      if (h.length) {
        let m = h[0].object;
        for (; m && !m.userData.entity; ) m = m.parent;
        if (m) return r.get(m.userData.entity);
      }
      if (f) return f;
      if (gi(o.x, o.z, r.height)) {
        let m = r.nav.occ[Le(o.x, o.z)];
        if (m?.type === "lot") return r.get(m.id);
        if (m && r.seen(m)) return m;
      }
      let p = null, A = 1;
      for (let m of r.nodes) {
        if ($(o, m) > 12 || !r.seen(m)) continue;
        let x = m.kind === "wood", b = this.project(m, x ? 1.3 : 0.36), w = yn((b.x - e) / (a * (x ? 0.78 : 0.49)), (b.y - t) / (a * (x ? 0.87 : 0.39)));
        w < A && (p = m, A = w);
      }
      return p;
    }
    get heightPx() {
      return this.height / this.view.span;
    }
    initExtras() {
      let e = this.scene;
      this.beams = new Ki(new Js(), new Ms({ color: 0x80745f }), 2300), this.beams.frustumCulled = false, this.beams.castShadow = this.beams.receiveShadow = true, e.add(this.beams);
      let t = new li();
      t.setAttribute("position", new qt([0, 0, 0.065, 0.15, 0.012, 0.085, 0.22, 0, -0.03, 0, 0, 0.065, 0.22, 0, -0.03, 0, 0, -0.084, 0.15, 0.012, 0.085, 0.39, 0, -0.087, 0.22, 0, -0.03], 3)), t.computeVertexNormals(), this.wings = new Ki(t, new ln({ color: 15131599, side: pn }), 14), this.wings.frustumCulled = false, this.wings.castShadow = true, e.add(this.wings), this.shade = new Ki(new jn(1, 1).rotateX(-ir / 2), new ln({ color: 2892047, map: ql(), transparent: true, opacity: 0.67, depthWrite: false }), 1300), this.shade.frustumCulled = false, this.shade.renderOrder = 2, e.add(this.shade), this.impacts = new S0(e), this.air = new CvAir(e), this.missiles = ib(), e.add(this.missiles), this.stones = new Ki(new Jr(1, 0), new Ms({ color: 8946809, flatShading: true }), 160), this.stones.frustumCulled = false, this.stones.castShadow = true, e.add(this.stones), this.particles = new Ki(new Jr(1, 0), new ln({ transparent: true, opacity: 0.8, depthWrite: false }), 1050), this.particles.frustumCulled = false, this.particles.renderOrder = 4, e.add(this.particles), this.smoke = new Ki(new jn(1, 1), new ln({ transparent: true, opacity: 0.32, map: ql(), depthWrite: false }), 1200), this.smoke.frustumCulled = false, this.smoke.renderOrder = 5, e.add(this.smoke), this.ghostMaterial = new Ms({ vertexColors: true, transparent: true, opacity: 0.6, depthWrite: false, side: pn }), this.ghostShell = new ln({ colorWrite: false, transparent: true, side: pn, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    }
    changePreview(e) {
      let t = e ? e.kind + ":" + e.points.length : "", n = [];
      if (e && (Me[e.kind].line || e.kind === "gate")) {
        let s = new Map(e.points.map((r) => [Le(r.x, r.z), { ...r, kind: e.kind, size: 1, team: 0, hp: 1 }]));
        n = Array.from(s.values(), (r) => nu(this.game, r, s)), t += ":" + n.join(".");
      }
      if (t !== this.previewKey) {
        for (let s of this.ghosts) s.removeFromParent();
        if (this.ghosts = [], this.previewKey = t, e) for (let s = 0; s < e.points.length; s++) {
          let r = this.game.me, o = Zl(e.kind, r.faction, r.age, E0(r), 0, n[s]);
          // The building itself, pale and half there. A first pass keeps its far walls and insides out of sight.
          const shells = [];
          o.traverse((a) => {
            a.isMesh && (a.material = this.ghostMaterial, a.castShadow = false, a.receiveShadow = false, a.renderOrder = 3.2, shells.push(a));
          });
          for (const a of shells) { const q = a.clone(false); q.material = this.ghostShell, q.renderOrder = 3.1, a.parent.add(q); }
          this.ghosts.push(o), this.scene.add(o);
        }
      }
      e && (this.ghostMaterial.depthTest = !e.unknown, this.ghostShell.depthTest = !e.unknown, this.ghostMaterial.color.set(e.issue ? "#ffb3a4" : e.unknown ? "#fff0d0" : "#ffffff"), this.ghostMaterial.emissive.set(e.issue ? "#6b1d12" : e.unknown ? "#3a3018" : "#242a20"), this.ghosts.forEach((s, r) => {
        s.visible = !e.issue || !Me[e.kind].line; // a refused wall is only its outline
        let o = e.points[r];
        s.position.set(o.x, 0.02, o.z), s.rotation.y = o.rot * ir / 2;
      }));
    }
    ping(e, t = "#f8e692") {
      this.pings.push({ ...e, color: t, age: 0 });
    }
    effect(e) {
      if (gwAsk("effect", this, e)) return;
      if (e.fx !== void 0) {
        e.fx && this.inFrame(e.fx, 2) && this.impacts.add(this.game, e.fx);
        return;
      }
      if ((e.name === "flank" || e.name === "hit") && this.impacts.bursts.some((f) => f.ride && f.victim === e.id && !f.age)) return;
      if (e.name === "brace" || e.name === "flank" || e.name === "dodge") return;
      if (!["hit", "miss", "blast", "complete", "collapse", "heal", "fall", "deposit"].includes(e.name) || !this.game.visible[Le(e.x, e.z)]) return;
      let t = e.name === "collapse" || e.name === "blast", n = e.name === "heal" || e.name === "deposit", s = e.name === "hit", r = te[e.kind]?.mounted ? te[e.kind].large ? 1.19 : 0.86 : 0.48, o = e.name === "miss" ? 2 : t ? 20 : n ? 3 : e.name === "complete" ? 18 : 4, a = e.name === "fall" || e.name === "miss" ? [8676417, 11311737, 11701351] : n ? [0xf0e2b8, 0xe3c98e] : e.name === "complete" ? [16766840, 16775622] : t ? [10712908, 7296583, 16761447] : e.kind === "block" ? [13890806, 11533567, 15333118] : [16045478, 10515028, 13941410];
      for (let f = 0; f < o; f++) this.effects.push({ x: e.x, z: e.z, y: s ? r : n ? 0.43 : 0.27, dx: (Math.random() - 0.5) * (t ? 3 : 1.2), dz: (Math.random() - 0.5) * (t ? 3 : 1.2), dy: (s ? 0.3 : 1) + Math.random() * (t ? 3 : 1.5), elapsed: 0, length: s ? 0.23 : n ? 0.7 : t ? 0.91 : 0.46, good: n, contact: s, big: t, c: a[f % a.length] });
    }
    draw(e, t, n, s = {}) {
      if (this.lost) return;
      let r = this.game, o = this.time = e;
      this.land.update(o, this.camera, this.quality), H3(this, o), tfSun(this), qtBegin(this, s);
      let a = 0, f = 0, c = 0, d = 0, l = 0, h = 0, p = (g, T, v, S, I, P) => {
        l >= this.beams.instanceMatrix.count || (Si.makeScale(S, I, P), Si.setPosition(g, T, v), this.beams.setMatrixAt(l++, Si));
      }, A = (g, T, v, S = 0.012) => {
        f >= this.shade.instanceMatrix.count || (Si.makeScale(v, 1, v), Si.setPosition(g, S, T), this.shade.setMatrixAt(f++, Si));
      }, m = (g, T, v, S, I) => {
        c >= this.smoke.instanceMatrix.count || (Si.makeRotationFromQuaternion(this.camera.quaternion), Si.scale(Yl.setScalar(S)), Si.setPosition(g, T, v), this.smoke.setMatrixAt(c, Si), this.smoke.setColorAt(c++, Nm.set(I)));
      }, x = (g, T, v, S, I, P = 1) => {
        d >= this.particles.instanceMatrix.count || (Si.makeScale(S, S * P, S), Si.setPosition(g, T, v), this.particles.setMatrixAt(d, Si), this.particles.setColorAt(d++, Nm.set(I)));
      };
      if (this.land.water) for (let g = 0; g < 6; g++) {
        let T = ((o * 1.92 + 16 + 49 * (g % 2) - Math.floor(g / 2) * 0.83) % (roadW+20) + roadW + 20) % (roadW+20) - 10, v = Hn(T, r.height) + Math.sin(g * 4.32) * 1.22;
        if (!gi(T, v, r.height) || !r.visible[Le(T, v)]) continue;
        let S = 2.73 + 0.46 * Math.sin(o * 1.85 + g), I = ir / 2 - Math.atan2(Hn(T + 0.16, r.height) - Hn(T - 0.16, r.height), 0.32), P = 0.26 + Math.sin(o * 8.65 + g * 2.3) * (0.22 + 0.48 * Math.sin(o * 0.76 + g));
        for (let k of [-1, 1]) Si.makeRotationFromEuler(new Ei(0, I, P * k, "YXZ")), Si.scale(Yl.set(0.77 * k, 0.77, 0.77)), Si.setPosition(T, S, v), this.wings.setMatrixAt(h++, Si);
      }
      let b = (g, T) => {
        let { from: v, lip: S } = g, I = mxDeck(T) + 0.35, P = S.x - v.x, k = S.z - v.z, L = Math.hypot(P, k) || 1, F = k / L, D = -P / L, U = Math.hypot(L, I), H = (Y, X, se, le, ye, Pe) => {
          l >= this.beams.instanceMatrix.count || (Si.set(F * le, P / U * ye, -D * I / U * Pe, Y, 0, I / U * ye, -L / U * Pe, X, D * le, k / U * ye, F * I / U * Pe, se, 0, 0, 0, 1), this.beams.setMatrixAt(l++, Si));
        };
        for (let Y of [-0.21, 0.21]) H(v.x + P / 2 + Y * F, I / 2, v.z + k / 2 + Y * D, 0.055, U + 0.19, 0.07);
        let q = Math.round(U / 0.31);
        for (let Y = 0; Y < q; Y++) {
          let X = (Y + 0.5) / q;
          H(v.x + P * X, I * X, v.z + k * X, 0.42, 0.056, 0.046);
        }
      };
      this.remains.update(o, A, m, x), sb(this, o, A, m);wrDraw(this,s,o,n,t,A,m,x);
      for (let [g, T] of this.models) r.objects.has(g) || (T.removeFromParent(), this.models.delete(g));
      const {fireA,fireB}=this.pipeline.uniforms
      let nearestFire=Infinity
      fireA.value.set(0,-100,0);fireB.value.set(0,-100,0)
      for (let g of r.buildings) {
        let T = r.teams[g.team], v = g.site ? Math.max(T.age, g.kind === "keep" ? 3 : 2) : T.age, S = this.models.get(g.id);
        if (!r.seen(g) || !this.inFrame(g, g.size + 5)) {
          S && (S.visible = false);
          continue;
        }
        if (!S && tfLater(this)) continue;
        let I = nu(r, g);
        if ((!S || S.userData.stage !== v && !tfLater(this, true) || I !== S.userData.links || S.userData.fitting !== g.upgrade || S.userData.owner !== g.team) && (S && S.removeFromParent(), S = Zl(g.outpost!=null?mxModel(r,g):g.kind, T.faction, v, E0(T), g.id, I, g.upgrade, g.kind==="keep"&&g.site<0&&r.get(g.site)?.fort===g.id), S.userData.fitting = g.upgrade, S.userData.owner = g.team, S.userData.links = I, S.userData.stage = v, S.userData.entity = g.id, S.position.set(g.x, 0.012, g.z), S.rotation.y = g.rot * ir / 2, this.scene.add(S), this.models.set(g.id, S)), S.visible = true) qtPlot(this, g, s);
        if(S.userData.braziers && g.done){
          const dist=(g.x-this.view.x)**2+(g.z-this.view.z)**2
          if(dist<nearestFire){
            nearestFire=dist
            fireA.value.set(-1.8633,2.22,2.627).applyQuaternion(S.quaternion).add(S.position)
            fireB.value.set(1.8633,2.22,2.627).applyQuaternion(S.quaternion).add(S.position)
          }
        }
        if (S.userData.tw && twSite(S, g), S.scale.y = g.done || S.userData.wk || S.userData.tw ? 1 : 0.13 + 0.87 * g.progress, S.userData.wk && wkPose(S, g, o, n), A(g.x, g.z, g.size * 1.94), g.kind === "gate" && S.userData.checked !== r.ticks && (S.userData.checked = r.ticks, S.userData.passing = g.done && qA(r, g)), g.upgrade && g.aim != null) {
          let P = g.aim - S.rotation.y, k = S.userData.yaw || 0;
          S.userData.yaw = k + Math.atan2(Math.sin(P - k), Math.cos(P - k)) * Math.min(1, n * 9);
        }
        if (y0(S, o, S.userData.passing, S.userData.yaw, g.done ? g.hp / g.max : 1), !g.done) {if(S.userData.wk)continue;
          // Scaffolding: a row of poles round the work, ledgers and plank walks at every man's height, the top lift following the masons
          let P = g.size * 0.5 + 0.02, top = 0.53 + g.progress * (S.userData.height || cb(g)) * 0.73, bays = Math.max(1, Math.round(g.size / 1.4)), lifts = Math.max(1, Math.round(top / 1.15));
          for (let i = 0; i < bays; i++) {
            let q = -P + 2 * P * i / bays, k = top + 0.22 + 0.16 * ((g.id * 7 + i * 5) % 4) / 3;
            for (let L of [-1, 1]) p(g.x + q * L, k / 2, g.z + P * L, 0.05, k, 0.05), p(g.x + P * L, k / 2, g.z - q * L, 0.05, k, 0.05);
          }
          for (let j = 1; j <= lifts; j++) {
            let y = top * j / lifts, w = 2 * P + 0.24;
            for (let L of [-1, 1]) {
              p(g.x, y - 0.03, g.z + (P + 0.035) * L, w, 0.036, 0.036), p(g.x + (P + 0.035) * L, y - 0.07, g.z, 0.036, 0.036, w);
              g.size > 1 && (p(g.x, y, g.z + (P - 0.10) * L, 2 * P - 0.1, 0.028, 0.19), p(g.x + (P - 0.10) * L, y - 0.04, g.z, 0.19, 0.028, 2 * P - 0.1));
            }
          }
          continue;
        }
        for (let [P, k, L] of lnOn(this) ? [] : S.userData.smoke || []) {
          let F = S.rotation.y, D = P * Math.cos(F) + L * Math.sin(F), U = L * Math.cos(F) - P * Math.sin(F);
          for (let H = 0; H < 7; H++) {
            let q = (H / 7 + o * 0.25 + g.id * 0.14) % 1;
            m(g.x + D + q * q * 0.8 + 0.09 * Math.cos(q * 6 + o), k + q * 1.43, g.z + U + q * 0.26, 0.39 + 0.48 * Math.sin(q * ir) - q * 0.28, 14803670);
          }
        }
        if (g.hp < g.max * 0.72 && !lnOn(this)) {
          let P = Ie((0.55 - g.hp / g.max) * 2.3, 0, 1), k = Ie(g.size * 0.22 + 0.28, 0.58, 1.4) * (0.55 + P * 0.55), L = S.userData.vents ??= D6(g, S), F = Math.min(L.length, P > 0.66 ? 4 : P > 0.25 ? 2 : 1);
          for (let D = 0; D < F; D++) {
            let { x: U, z: H, high: q } = L[D], Y = g.id * 1.63 + D * 2.54, X = k * (0.87 + 0.13 * Math.sin(Y + 14 * o)), se = g.size === 1 || this.heightPx < 22 ? 4 : 8;
            for (let le = 0; le < se; le++) {
              let ye = o * 3.7 + Y + le * 2.4, Pe = (o * (le % 2 ? 0.99 : 1.56) + le / se + Y) % 1, _ = U + (0.16 * Math.cos(ye) + Pe * Pe * 0.11) * k, re = H + (0.15 * Math.sin(ye) + Pe * 0.04) * k;
              P > 0 && x(_, q + 0.08 + X * Pe * 1.13, re, X * (1 - Pe) * 0.168, Pe < 0.28 ? 16768099 : Pe < 0.53 ? 16747552 : 15943689, 2.12);
              let Ce = (o * 0.39 + Y + le / se) % 1;
              m(U + k * (Ce * Ce * 1.56 + 0.12 * Math.cos(ye * 0.56)), q + k * (0.45 + Ce * 2.79), H + k * (0.13 * Math.sin(ye) + Ce * 0.44), k * (0.55 + 1.27 * Math.sin(Ce * ir) - Ce * 0.5), P > 0 && Ce < 0.15 ? 16217881 : Ce < 0.66 ? 2367261 : 5853001), P > 0 && le % 3 === 0 && x(U + Pe * 0.36 + k * 0.18 * Math.sin(ye), q + k * (0.6 + Pe * 1.62), H + Pe * 0.18, k * (1 - Pe) * 0.041, 16761680, 1.4);
            }
          }
        }
      }
      let w = this.steps ??= [{ x: 0, n: 0 }, { x: 0, n: 0 }];
      for (let g of w) g.x = g.n = 0;
      trBegin(this,s,o)
      this.air.start(this); this.impacts.begin(r, n);
      let y = /* @__PURE__ */ new Set();
      for (let g of tfUnits(this, r, t)) {
        if(sbHost(r,g)&&!sbRanged(g)||g.kind==="villager"&&g.post&&r.get(g.post)?.minePost){const hidden=this.models.get(g.id);if(hidden)hidden.visible=false;continue}if(wrCart(g.kind)){if(!g.wagon&&r.seen(g))A(g.x,g.z,1.3);continue}let T = this.models.get(g.id);
        if (!r.seen(g) || !this.inFrame(g, g.post || g.climb ? 7 : 2.8)) {
          T && (T.visible = false);
          continue;
        }
        let v = r.teams[g.team], S = (g.kind === "villager" ? v.age : 1) + 10 * (g.vrk || 0);
        (!T || S !== T.userData.stage) && (T && T.removeFromParent(), T = ya(g.kind, v.faction, E0(v), S % 10, g.variant, g.vrk || 0, g.kind==="villager"&&workerFemale(r.options.seed,g.id), g.id), this.actors || knLoosen(T, 1 + g.team), T.userData.stage = S, T.traverse((de) => {
          de.isMesh && (de.castShadow = true, de.receiveShadow = true);
        }), T.userData.entity = g.id, T.rotation.y = g.angle, this.actors || this.scene.add(T), this.models.set(g.id, T)), T.visible = true;
        let I = T.userData.motion ??= { tick: -1, previous: 0, locomotion: 0 }, P = g.x - g.px, k = g.z - g.pz, L = Math.hypot(P, k), F = te[g.kind].mounted, D = te[g.kind].role === "Siege", U = g.action === "walk" || g.action === "carry", H = Ie(L / (te[g.kind].speed * 0.088), 0, 1), q = U && (!g.post || Jt(g.kind)) ? Ie(L / 0.035, 0, 1) * (0.52 + 0.48 * H) : 0, Y = I.tick < 0 || Math.abs(r.ticks - I.tick) > 3;
        if (I.tick !== r.ticks) {
          let de = I.tick === r.ticks - 1 && !Y && U;
          I.prevX = de ? I.dx : P, I.prevZ = de ? I.dz : k, I.dx = P, I.dz = k, I.tick = r.ticks;
        }
        let X = Math.min(0.125, t * (1 - t) * (1 - t)) * 0.72, se = g.px + P * t + Ie((I.prevX - P) * X, -0.035, 0.035), le = g.pz + k * t + Ie((I.prevZ - k) * X, -0.035, 0.035), ye = this.land.water && Fa(se, le, r.height), Pe = this.elevation(g);
        if (I.climbing = false, g.climb) {
          let de = r.get(g.climb.fort), oe = g.climb;
          if (I.climbing = oe.rise > 0 && oe.rise < 0.86, Pe = dc(mxDeck(de), oe.rise + ((oe.prev ?? oe.rise) - oe.rise) * (1 - t)), !y.has(de.id)) {
            y.add(de.id);
            for (let st of Cu(r, de)) b(st, de);
          }
        }
        let kr = knRoom(T, g, se, le, r); kr && (se += kr.x, le += kr.z);
        let _ = Pe + (ye ? 0.134 + 0.115 * Math.cos((le - Hn(ye, r.height)) * 0.51) : 0.024);
        T.position.set(se, _, le);
        let re = g.angle - T.rotation.y, Ce = Math.atan2(Math.sin(re), Math.cos(re)), me = g.swing && !g.swing.spent, Ae = me ? 17 : D ? 7.5 : F ? 10.8 : 13.6, ne = n * (me ? 16 : D ? 4.2 : F ? 6.7 : 8.9);
        if (Y ? T.rotation.y = g.angle : T.rotation.y += Ie(Ce * (1 - Math.exp(-n * Ae)), -ne, ne), I.locomotion = Y ? q : I.locomotion + (q - I.locomotion) * (1 - Math.exp(-n * (q > 0 ? 14 : 18))), I.attack = g.swing ? Ie((o - g.swing.at) * zi / g.swing.delay, 0, 1) : null, g.swing?.mobile && !g.swing.spent) {
          let de = r.get(g.swing.to);
          if (de) {
            let oe = Math.atan2(de.x - se, de.z - le) - T.rotation.y, st = Math.atan2(Math.sin(oe), Math.cos(oe));
            I.aimAt === g.swing.at && Math.abs(st) > 2.72 && Math.sign(st) !== Math.sign(I.aimYaw) && (st = -st), I.aimYaw = Ie(st, -1.55, 1.55), I.aimAt = g.swing.at;
          }
        } else g.swing?.mobile || (I.aimYaw = 0);
        let Oe = g.blocked != null && o - g.blocked < 0.39 ? Math.sin(ir * Ie((o - g.blocked) / 0.39, 0, 1)) : 0;
        I.guard = Math.max(Oe, ps(g,r) ? 0.55 : 0);
        let pe = g.walk - (U ? L * (1 - t) : 0), pt = po(r, g) && !us(r, r.get(g.post));
        pt !== !!T.userData.stoneCrew && (bf(T, pt), T.userData.stoneCrew = pt);
        knHeed(T, g);
        let nt = Ko(g), B = g.recoil ? Math.sin(ir * Ie((o - g.recoil) / 0.35, 0, 1)) : 0;
        if (I.hit = Math.max(B, Math.sin(ir * Ie((o - g.hit) / 0.28, 0, 1)) * (Oe ? 0.27 : 0.62)), to(T, g.action, o + g.id * 1.6, pe, Ie(1 - g.cd / te[g.kind].interval, 0, 1), ps(g,r), nt, B, I, g.kind === "trebuchet" ? Ie((g.setup || 0) - (g.setting || 0) * (1 - t) * 0.1 / (g.setting > 0 ? rc : oc), 0, 1) : 1), !F && I.landed && U && n > 0 && !Y && !g.post && !g.climb && !D && this.inFrame(g, 0)) {
          let de = w[F ? 1 : 0], oe = this.project(T.position).x / this.width;
          de.x += oe, de.n++;
        }
        if (this.impacts.pose(T, g.id), D && plainDraw(this,g,T,o,pe,I,ye), knShow(this, g, T), F && I.landed && !Y && !ye && U && n > 0 && this.quality && this.effects.length < 260) {
          let de = I.lastFoot % 2 ? 0.16 : -0.16, oe = Math.sin(T.rotation.y), st = Math.cos(T.rotation.y);
          this.effects.push({ x: se - 0.2 * oe + de * st, z: le - 0.2 * st - de * oe, y: _ + 0.04, dx: 0.08 - oe * 0.39 + de * st, dz: -st * 0.39 - de * oe, dust: nt ? 0.77 : te[g.kind].large ? 0.64 : 0.45, elapsed: 0, length: nt ? 0.51 : 0.36, c: r.options.map === "fjord" ? 14409950 : r.options.map === "oasis" ? 14990730 : 12164991 });
        }
        A(se, le, te[g.kind].large ? 2.3 : te[g.kind].role === "Siege" ? 1.9 : te[g.kind].mounted ? 1.26 : 0.91, _ + 6e-3), qtRing(this, g, T);
      }
      this.actors?.finish(), this.missiles.count = 0, this.impacts.draw(this, m, A);
      for (let g of r.projectiles) {
        let T = tb(g, t), v = r.get(g.to), S = Hu(r, g, v);
        if (T > 0.6 && r.visible[Le(g.tx, g.tz)] && (!v && !g.to || v?.type === "unit" && r.seen(v) && $(v, { x: g.tx, z: g.tz }) > 0.75 ** 2) && (S = { ...S, ty: S.ty * (1 - ((T - 0.6) / 0.4) ** 2) }), !!r.visible[Le(S.x + (S.tx - S.x) * T, S.z + (S.tz - S.z) * T)]) {
          if(S.big && !qg.has(g)) this.air.wake(S,T);
          if (!S.volley && !S.stone && (!S.big || S.flight === "bolt") && S.flight !== "sling") {
            nb(this, S, T, x, m);
            continue;
          }
          if (S.stone || S.flight === "sling" || S.big && !S.volley) {
            if (a < this.stones.instanceMatrix.count) {
              Si.makeRotationY(T * 11);
              let I = S.stone ? 0.12 : S.big ? 0.177 : 0.056;
              Si.scale(Yl.set(I, I * 0.92, I * 1.09)), Si.setPosition(S.x + (S.tx - S.x) * T, S.high * (1 - T) + S.ty * T + Math.sin(T * ir) * (S.stone ? 0.88 : S.big ? 2.64 : 0.74), S.z + (S.tz - S.z) * T), this.stones.setMatrixAt(a++, Si), S.big && A(Si.elements[12], Si.elements[14], 0.48 + 0.22 * T);
            }
            continue;
          }
          if(S.big && S.volley){
            x(S.x+(S.tx-S.x)*T,S.high*(1-T)+S.ty*T+.15*Math.sin(T*ir),S.z+(S.tz-S.z)*T,.078,0x544b42);
            continue;
          }
          for (let I = 0; I < (S.volley ? 6 : S.big ? 1 : 5); I++) {
            let P = T - I * 0.012;
            if (P < 0) break;
            x(S.x + (S.tx - S.x) * P, S.high * (1 - P) + S.ty * P + Math.sin(P * ir) * (S.volley ? 0.15 : S.big ? 3 : 1.1), S.z + (S.tz - S.z) * P, S.volley ? 0.061 - I * 9e-3 : S.big ? 0.136 : 0.046 - I * 6e-3, S.volley ? 16765296 : S.big ? 5324085 : r.hostile(0, S.team) ? 16744034 : 16771986);
          }
        }
      }
      this.effects = this.effects.filter((g) => {
        g.elapsed += n;
        let T = g.elapsed;
        if (T > g.length) return false;
        if (g.dust) {
          let S = T / g.length;
          return m(g.x + g.dx * T, g.y + 0.18 * (1 - (1 - S) ** 2), g.z + g.dz * T, g.dust * (0.28 + 2.85 * S) * (1 - S), g.c), true;
        }
        let v = Math.max(0, g.y + g.dy * T - (g.good ? 0.71 : 4) * T * T);
        return (g.big || g.contact && T < 0.15) && m(g.x + g.dx * T, v * 0.54, g.z + g.dz * T, (g.big ? 0.96 : 0.15) * (1 - T / g.length), g.big ? 9009514 : 10389088), x(g.x + g.dx * T, v, g.z + g.dz * T, (g.big ? 0.105 : g.contact ? 0.034 : 0.048) * (1 - T / g.length), g.c), true;
      });
      gwRun("scene", this, s, { shade: A, smoke: m, spark: x, beam: p }, o, n), qtEnd(this);
      for (let [g, T] of [[this.missiles, this.missiles.count], [this.stones, a], [this.shade, f], [this.smoke, c], [this.particles, d], [this.beams, l], [this.wings, h]]) g.count = T, g.instanceMatrix.needsUpdate = true, g.instanceColor && (g.instanceColor.needsUpdate = true);
      this.air.end(), this.changePreview(s.preview), this.pipeline.render(this), gwRun("after", this, s, o, n), this.drawOverlay(s, n), gwRun("overlay", this, s, this.ctx, o, n), qtTags(this);
    }
    drawOverlay(e, t) {
      let n = this.ctx;
      n.clearRect(0, 0, this.width, this.height), gwRun("underlay", this, e, n), qtOverlay(this, e, n, t);
    }
  };
  function D6(i, e) {
    let t = mxDeck(i), n = t ? [[-0.36, 0.23], [0.36, -0.36], [0.095, 0.38], [0.33, 0.25]] : [[-0.15, 0.09], [0.19, -0.16], [0.11, 0.25], [-0.26, -0.16]];
    t || e.updateMatrixWorld(true);
    let s = t ? null : new Pl();
    return n.slice(0, i.size === 1 ? 1 : i.size < 5 ? 2 : 4).map(([r, o]) => {
      let a = i.x + r * i.size, f = i.z + o * i.size;
      if (t) return { x: a, z: f, high: t + 0.06 };
      s.ray.origin.set(a, 15, f), s.ray.direction.set(0, -1, 0);
      let c = s.intersectObject(e.children[0], false)[0]?.point.y;
      return (!c || c < 0.12) && (a = i.x, f = i.z, s.ray.origin.set(a, 15, f), c = s.intersectObject(e.children[0], false)[0]?.point.y ?? 0.2), { x: a, z: f, high: c + 0.02 };
    });
  }
  function cb(i) {
    return mxDeck(i) || { hall: 3.68, house: 1.9, mill: 2.7, farm: 0.66, market: 1.8 }[i.kind] || 2.2;
  }