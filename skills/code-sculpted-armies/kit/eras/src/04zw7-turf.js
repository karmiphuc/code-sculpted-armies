  // ===== Eras: short grass that stands =====
  // The meadow was a pattern painted on the ground, and a judge saw squiggles. Near, blades stand on it now, a few to a clump, where the paint of the land (rfGrounded) says that something grows: not on its bare spots, not where a thing stands, pressed flat where many have walked.
  // It is one mesh, made once for a scene, as large as the picture sees
  // The soft chance of the ground, the very numbers of its shader (rfSoft in rfGritCode), or grass would grow on bare earth
  function rfSoftJS(x, y) {
    const fr = (v) => v - Math.floor(v), hash = (a, b) => { let p = fr(a * 0.1031), q = fr(b * 0.1030), r = fr(a * 0.0973), s = fr(b * 0.1099); const d = p * (s + 33.33) + q * (r + 33.33) + r * (p + 33.33) + s * (q + 33.33); return p += d, q += d, r += d, s += d, fr((p + q) * r); };
    const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u), v = v * v * (3 - 2 * v); return knMix(knMix(hash(i, j), hash(i + 1, j), u), knMix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
  }
  // land: from cm of the scene to the world. look: [x, z] the middle of the picture in cm, w and d: half of what it sees, bare: [world x, z, radius squared]
  function rfTurf(V, land, k, look, w, d, bare) {
    const R = knRand(4711), P = [], C = [], I = [], step = Math.max(6.2, Math.sqrt(4 * w * d / 62000)), T = rfTracks.value, [tx, tz, wide] = rfTracksAt.value, px = T ? T.image.width : 0;
    const trod = (X, Z) => { if (!px) return 0; const i = Math.floor(((X - tx) / wide + 0.5) * px), j = Math.floor(((Z - tz) / wide + 0.5) * px); if (i < 0 || j < 0 || i >= px || j >= px) return 0; const o = (j * px + i) * 4; return T.image.data[o + 2] < 2 ? (128 - T.image.data[o]) / 16 : 0; };
    for (let gx = -w; gx < w; gx += step) for (let gz = -d; gz < d; gz += step) {
      const at = land([look[0] + gx + R() * step, 0, look[1] + gz + R() * step]), X = at[0] / 0.00655, Z = at[2] / 0.00655, rare = R();
      const thin = rfSoftJS(X / 150 + 1.7, Z / 150 + 1.7) * 0.62 + rfSoftJS(X / 47 + 3.1, Z / 47 + 3.1) * 0.38, grows = knSmooth(0.20, 0.36, thin + 0.10 * (rfSoftJS(X / 9, Z / 9) - 0.5)), clump = rfSoftJS(X / 23 + 6, Z / 23 + 6), low = trod(X, Z);
      if (rare > grows * (0.45 + 0.75 * clump) || low > 1.6 || bare.some((q) => (q[0] - at[0]) ** 2 + (q[1] - at[2]) ** 2 < q[2])) continue;
      const straw = knClamp(rfSoftJS(X / 95 + 7, Z / 95 + 7) * 0.9 - 0.12 + 0.55 * (R() - 0.5) + 0.25 * (clump - 0.5)), lean = 6.28 * rfSoftJS(X / 210 + 2, Z / 210 + 9) * 1.4, tall = (3.2 + 6.2 * clump * grows + 2.6 * R()) * (low > 0.5 ? 0.45 : 1), n = 4 + (R() * 4 | 0);
      for (let b = 0; b < n; b++) {
        const a = R() * 6.283, r = R() * step * 0.6, x = at[0] + Math.cos(a) * r * k, z = at[2] + Math.sin(a) * r * k, h = tall * (0.55 + 0.7 * R()), t = lean + (R() - 0.5) * 2.6, out = h * (0.35 + 0.75 * R()) * (low > 0.5 ? 2 : 1), f = R() * 3.14159, e = 0.42 + 0.5 * R(), o = P.length / 3, own = knClamp(straw + 0.5 * (R() - 0.5)), g = (0.72 + 0.5 * R()) * (0.8 + 0.4 * clump), c = [0, 1, 2].map((q) => knMix([0.105, 0.150, 0.038][q], [0.40, 0.335, 0.165][q], own) * g);
        P.push(x - Math.cos(f) * e * k, at[1] - 0.6 * k, z - Math.sin(f) * e * k, x + Math.cos(f) * e * k, at[1] - 0.6 * k, z + Math.sin(f) * e * k, x + Math.cos(t) * out * k, at[1] + h * k, z + Math.sin(t) * out * k);
        for (const m of [0.50, 0.50, 1.35]) C.push(c[0] * m, c[1] * m, c[2] * m); I.push(o, o + 1, o + 2);
      }
    }
    const g = new li(), N = new Float32Array(P.length); for (let i = 1; i < N.length; i += 3) N[i] = 1; g.setAttribute("position", new qt(P, 3)), g.setAttribute("normal", new qt(N, 3)), g.setAttribute("color", new qt(C, 3)), g.setIndex(I);
    const m = new ci(g, new Ms({ vertexColors: true, side: 2 })); m.material.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal=normalize(vNormal);"); }, m.material.customProgramCacheKey = () => "rf-turf"; /* (lit as the ground is, whichever side one sees) */ m.frustumCulled = false, m.receiveShadow = true, m.castShadow = false, V.scene.add(m); return m;
  }
