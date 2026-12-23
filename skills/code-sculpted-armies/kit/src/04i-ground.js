  // ===== Ground cover: crags, tufts, reeds, leaf litter, the country beyond the border, stumps and felled trunks =====
  // b6, u6 and a6 in 04-models.js hand over what they are about to draw; woDress lays it out once the map is known.
  // Same names and rules as 04g-woods.js. View only.

  var woYard = null;
  // First call of a new landscape: remember the map and its measures (road wear, distance to the shore).
  function woField(g, road, shore) {
    if (typeof document === "undefined") return false;
    if (woYard?.g !== g) woYard = { g, road, shore, crags: [], bank: [], lily: [], edge: [], wall: null, foot: woFootOf(g), rise: null };
    return true;
  }
  function woCrag(x, z, heights) { return !!woYard && !!woYard.crags.push([x, z, !!heights]); }
  function woShore(pen, x, z, d, kind, r) {
    if (!woYard) return A6(pen, x, z, d, kind, r);
    const roll = r();
    // Lily pads stay as they were, their flowers are cards. Pebbles and reeds are ours.
    if (d <= -0.15 && roll >= 0.34 && kind !== "fjord") return roll < 0.71 && kind !== "river" && (A6(pen, x, z, d, kind, () => Math.min(roll, 0.55)), roll > 0.6 && woYard.lily.push([x + 0.18, z + 0.18]));
    woYard.bank.push([x, z, d, roll]);
  }
  function woPebble(x, z, d) { woYard.bank.push([x, z, d, 0.1]); }
  function woEdge(x, y, z, size, rock) { return !!woYard && !!woYard.edge.push([x, y, z, size, rock]); }

  // Leaf litter: the floor of a wood is dark and soft, with last year's leaves or this spring's petals on it.
  var woFloors = {
    river: ["58,50,30", 0.40, ["#7a6236", "#54502c", "#8a7444"]], woods: ["84,52,26", 0.46, ["#b0702e", "#8f4a26", "#c49344", "#6b4526"]], ridge: ["62,56,38", 0.40, ["#7a6438", "#5a5a38", "#8c7c4a"]], mere: ["50,54,32", 0.38, ["#6d6a36", "#8a7c44", "#4c5a30"]],
    oasis: ["132,96,54", 0.34, ["#b08a50", "#8f7440", "#c7a566"]], fjord: ["92,104,116", 0.30, ["#5d5648", "#7a7264", "#6d7a84"]], bloom: ["64,66,38", 0.30, ["#eddcd8", "#e3b9be", "#f0e6e0", "#cfa0a8"]], caldera: ["40,32,28", 0.42, ["#5a4434", "#7a4a30", "#4a4238"]],
  };
  // Soil and rubble at the foot of the crags.
  var woRubble = {
    river: ["84,74,50", ["#8d8778", "#6b655a", "#4e4a40"]], woods: ["92,68,40", ["#8f8570", "#6a5f4c", "#4c4234"]], ridge: ["88,80,58", ["#a5a49c", "#77756c", "#55534a"]], mere: ["70,68,46", ["#878a7e", "#64665a", "#484a40"]],
    oasis: ["178,136,88", ["#c79a68", "#9b7448", "#7d5a38"]], fjord: ["112,120,128", ["#8f979e", "#6c747c", "#c9d0d6"]], bloom: ["80,72,48", ["#918c80", "#6c675c", "#504c42"]], caldera: ["44,38,34", ["#5a5450", "#3c3734", "#746a5e"]],
  };
  function woLitter(c, g) {
    if (typeof document === "undefined") return;
    const [soil, dark, leaves] = woFloors[g.options.map] || woFloors.river, r = ji(g.options.seed + 77), S = 60, splats = [], stones = [], ores = [];
    for (let k = 0; k < 9; k++) {
      const [q, d] = vf(S), wood = k < 4, ore = k > 5;
      for (let j = 0; j < 9; j++) { const a = r() * 6.283, l = r() * S * 0.20, x = S / 2 + Math.cos(a) * l, y = S / 2 + Math.sin(a) * l, R = S * (0.20 + 0.10 * r()), w = d.createRadialGradient(x, y, 1, x, y, R), tone = wood ? soil : ore ? "126,92,48" : "96,88,74"; w.addColorStop(0, `rgba(${tone},${dark * 0.42})`), w.addColorStop(1, `rgba(${tone},0)`), d.fillStyle = w, d.fillRect(0, 0, S, S); }
      for (let j = 0; j < (wood ? 74 : 40); j++) { const a = r() * 6.283, l = Math.sqrt(r()) * S * 0.46, L = wood ? 0.8 + 0.9 * r() : 0.6 + 0.9 * r(); d.globalAlpha = (0.35 + 0.5 * r()) * (1 - (l / (S * 0.5)) ** 2 * 0.7), d.fillStyle = wood ? leaves[Math.floor(r() * leaves.length)] : (ore ? ["#8b7658", "#6a563c", "#a88c5c", "#d8a83e"] : ["#8d8778", "#5f5a50", "#a8a08e"])[j % (ore ? 4 : 3)], d.beginPath(), d.ellipse(S / 2 + Math.cos(a) * l, S / 2 + Math.sin(a) * l, L, L * 0.55, r() * 3, 0, 6.283), d.fill(); }
      (wood ? splats : ore ? ores : stones).push(q);
    }
    // Dirt, rubble and trodden grass where the rock comes out of the ground.
    const [grit, rock] = woRubble[g.options.map] || woRubble.river, dirt = Array.from({ length: 4 }, () => {
      const [q, d] = vf(S);
      for (let j = 0; j < 7; j++) { const a = r() * 6.283, l = r() * S * 0.18, x = S / 2 + Math.cos(a) * l, y = S / 2 + Math.sin(a) * l, R = S * (0.20 + 0.12 * r()), w = d.createRadialGradient(x, y, 1, x, y, R); w.addColorStop(0, `rgba(${grit},.20)`), w.addColorStop(1, `rgba(${grit},0)`), d.fillStyle = w, d.fillRect(0, 0, S, S); }
      for (let j = 0; j < 46; j++) { const a = r() * 6.283, l = Math.sqrt(r()) * S * 0.46, L = 0.5 + 1.5 * r() ** 2; d.globalAlpha = (0.3 + 0.5 * r()) * (1 - (l / (S * 0.5)) ** 2 * 0.8), d.fillStyle = rock[j % rock.length], d.beginPath(), d.ellipse(S / 2 + Math.cos(a) * l, S / 2 + Math.sin(a) * l, L, L * 0.6, r() * 3, 0, 6.283), d.fill(); }
      return q;
    });
    // Mud where cattle and boats come down to the water; the same places where reeds stand.
    if (g.options.map !== "fjord") {
      const [mud, d] = vf(S), H = g.height ?? roadW;
      for (let j = 0; j < 8; j++) { const a = r() * 6.283, l = r() * S * 0.2, x = S / 2 + Math.cos(a) * l, y = S / 2 + Math.sin(a) * l, R = S * (0.16 + 0.12 * r()), w = d.createRadialGradient(x, y, 1, x, y, R); w.addColorStop(0, "rgba(70,58,38,.26)"), w.addColorStop(1, "rgba(70,58,38,0)"), d.fillStyle = w, d.fillRect(0, 0, S, S); }
      for (let i = 0; i < g.grid.length; i++) if (g.grid[i] === 1) {
        const x = i % roadW, z = (i - x) / roadW;
        if (x < 1 || z < 1 || x > roadW - 2 || z > H - 2 || g.grid[i - 1] && g.grid[i + 1] && g.grid[i - roadW] && g.grid[i + roadW] || _n(x * 0.42 + 2.2, z * 0.42 + 7.2) < -0.1) continue;
        const s = S * (0.7 + 0.5 * r()); c.drawImage(mud, (x + 0.5) * Cr - s / 2, (z + 0.5) * Cr - s / 2, s, s);
      }
    }
    for (const [k, [x, z]] of woFootOf(g).entries()) for (let j = 0; j < 2; j++) { const s = S * (0.8 + 0.6 * r()); c.drawImage(dirt[(k + j) % 4], (x + (r() - 0.5) * 1.5) * Cr - s / 2, (z + (r() - 0.5) * 1.5) * Cr - s / 2, s, s); }
    for (const n of g.nodes) {
      if (n.kind === "food") continue;
      const list = n.kind === "wood" ? splats : n.kind === "gold" ? ores : stones, q = list[n.id % list.length], s = S * (0.9 + 0.35 * tfHash(n.id * 2.3));
      c.drawImage(q, n.x * Cr - s / 2, n.z * Cr - s / 2, s, s);
    }
  }

  // Tufts, flowers and reeds: single cards that stand up and turn to the eye, dyed with the ground they grow from.
  function woTuftPaint(land) {
    const paint = land.tint(new Ms({ vertexColors: true, side: pn, map: woSheet(), alphaTest: 0.5 })), tint = paint.onBeforeCompile;
    paint.alphaToCoverage = true, paint.defines = { WOTUFT: 1 };
    paint.onBeforeCompile = (s, r) => {
      tint.call(paint, s, r), Object.assign(s.uniforms, woU()), s.uniforms.tfGrass = tfGrass;
      s.vertexShader = "attribute vec2 tuft; uniform float woWind,tfGrass; varying float vRoot; varying vec3 vDye;\n" + s.vertexShader.replace("#include <begin_vertex>", `
        #include <begin_vertex>
        float woWho=fract(position.x*.7548776+position.z*.5698403),woLeft=smoothstep(0.,.25,tfGrass*1.25-woWho)*step(.2,texture2D(lnVeil,position.xz/vec2(textureSize(lnVeil,0))).g);
        vRoot=step(.001,tuft.y);
        float woGust=.5+.8*(.5+.5*sin(woWind*.55-position.x*.085-position.z*.05));
        transformed+=vec3(viewMatrix[0][0],0.,viewMatrix[2][0])*tuft.x*woLeft;
        transformed.y+=tuft.y*woLeft;
        transformed.xz+=vec2(.86,.42)*vRoot*tuft.y*(.10+.22*sin(woWind*1.9+position.x*1.3+position.z*.9))*woGust;
        vDye=color*color*2.;`);
      s.fragmentShader = "varying float vRoot; varying vec3 vDye;\n" + s.fragmentShader.replace("#include <map_fragment>", `
        vec4 woTexel=texture2D(map,vMapUv,-.3);
        {
          float hi=max(woTexel.r,max(woTexel.g,woTexel.b)),lo=min(woTexel.r,min(woTexel.g,woTexel.b)),own=smoothstep(.10,.26,(hi-lo)/(hi+.02));
          vec3 lit=woTexel.rgb*woTexel.rgb;
          diffuseColor.rgb=mix(vDye*mix(.80,.42+1.75*lit.g,smoothstep(.0,.30,vRoot)),lit*.85,own);
          diffuseColor.a=woTexel.a;
        }`).replace("#include <color_fragment>", "").replace("#include <alphatest_fragment>", woEdgeOf).replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal=normalize(vNormal);")
        .replace("#if defined(LAMBERT) && defined(USE_COLOR) && !defined(WIND_GRASS)", "outgoingLight*=mix(.86,1.06,vRoot);\n#if 0");
    };
    paint.customProgramCacheKey = () => "crownvale-woods-tuft";
    return paint;
  }
  // Which plants: [cell, half width, height, share, own colour or 0 for the ground's]
  var woMeadows = {
    river: [["grass", 0.15, 0.36, 8], ["flowers", 0.14, 0.30, 1.4], ["fern", 0.15, 0.32, 0.9], ["heath", 0.13, 0.27, 0.5]], woods: [["grass", 0.15, 0.34, 7], ["heath", 0.13, 0.27, 1.6], ["fern", 0.14, 0.36, 0.7, 0x7c7038]], ridge: [["grass", 0.15, 0.32, 7], ["heath", 0.13, 0.27, 2], ["flowers", 0.13, 0.20, 1]],
    mere: [["grass", 0.16, 0.38, 8], ["flowers", 0.15, 0.32, 1.6], ["fern", 0.15, 0.32, 1]], oasis: [["grass", 0.16, 0.36, 4, 0xb39a58], ["heath", 0.13, 0.27, 3, 0x99864a]], fjord: [["grass", 0.13, 0.28, 3, 0x9a8a66], ["heath", 0.13, 0.27, 2, 0x7d6f5a]],
    bloom: [["grass", 0.15, 0.36, 7], ["flowers", 0.16, 0.33, 4]], caldera: [["grass", 0.14, 0.32, 3, 0x8f7d4e], ["heath", 0.13, 0.27, 4, 0x6e4a3a]],
  };
  function woTufts(land, g, scene, r) {
    const map = g.options.map, plan = woMeadows[map] || woMeadows.river, paint = woTuftPaint(land), H = g.height ?? roadW, total = plan.reduce((s, p) => s + p[3], 0), { road, shore, bank } = woYard;
    // Two samples of the painted ground per tile.
    const [, c] = vf(roadW * 2, H * 2);
    c.imageSmoothingQuality = "medium", c.drawImage(land.map, 0, 0, roadW * 2, H * 2);
    const soil = c.getImageData(0, 0, roadW * 2, H * 2).data, lin = (v) => ((v / 255 + 0.055) / 1.055) ** 2.4, size = 16, sparse = { oasis: 200, fjord: 170, caldera: 620 }[map] || 1300, own = plan.map((p) => p[4] ? woRGB(p[4]) : null), shoreBy = new Map();
    for (const b of bank) { const k = Math.floor(b[0] / size) + "/" + Math.floor(b[1] / size); (shoreBy.get(k) || shoreBy.set(k, []).get(k)).push(b); }
    const footBy = new Map();
    for (const b of woYard.foot) { const k = Math.floor(b[0] / size) + "/" + Math.floor(b[1] / size); (footBy.get(k) || footBy.set(k, []).get(k)).push(b); }
    for (let i = 0; i < roadW; i += size) for (let j = 0; j < H; j += size) {
      const p = [], n = [], col = [], uv = [], tuft = [], index = [];
      let last = null;
      const put = (cell, x, z, w, h, rgb, y = 0) => {
        const k = p.length / 3, q = woCell[cell], flip = r() < 0.5, cx = q % woCols, cy = Math.floor(q / woCols);
        for (const [a, b] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) {
          p.push(x, 0.004 + y, z), n.push(0, 127, 0), tuft.push(a * w, b * h);
          for (const v of rgb) col.push(Math.min(255, Math.sqrt(v) * 180.3));
          uv.push((cx + 0.024 + 0.952 * (flip ? 0.5 - a / 2 : 0.5 + a / 2)) / woCols, (cy + (b ? 0.03 : 0.975)) / woRows);
        }
        index.push(k, k + 1, k + 2, k, k + 2, k + 3);
      };
      for (let t = 0; t < sparse; t++) {
        // Tufts grow in company: every second one stands beside the last.
        const mate = t & 1 && last, x = mate ? last[0] + (r() - 0.5) * 0.5 : i + r() * size, z = mate ? last[1] + (r() - 0.5) * 0.5 : j + r() * size, cell = Le(x, z), roll = r(), pick = r() * total;
        last = null;
        if (g.grid[cell] || g.nav.occ[cell]?.type === "building") continue;
        const wear = road(x, z);
        if (wear > 0.34 || wear > 0.16 && roll > 0.2) continue;
        // Meadows gather in drifts.
        const drift = _n(x * 0.83, z * 0.83) * 0.6 + _n(x * 0.23 + 9, z * 0.23) * 0.6;
        if (drift < -0.12 && roll > 0.14 || drift < 0.18 && roll > 0.5) continue;
        let kind = 0, at = pick;
        for (; kind < plan.length - 1 && (at -= plan[kind][3] * (kind ? Math.exp(2.4 * _n(x * 0.3 + kind * 13, z * 0.3 + kind * 5)) : 1)) > 0; kind++);
        const [name, w, h] = plan[kind], k = (Math.floor(x * 2) + Math.floor(z * 2) * roadW * 2) * 4, lift = 0.78 + 0.50 * r(), s = (0.72 + 0.86 * r() ** 2) * (0.92 + 0.34 * Ie(drift, 0, 1));
        let rgb = [lin(soil[k]), lin(soil[k + 1]), lin(soil[k + 2])];
        if (own[kind]) rgb = rgb.map((v, q) => ti(v, own[kind][q], 0.72)); else { const dry = r() ** 2; rgb = [rgb[0] * (0.84 + 0.34 * dry), rgb[1] * (1.02 - 0.02 * dry), rgb[2] * (0.72 + 0.1 * dry)]; }
        put(name, x, z, w * 1.15 * s, h * s * (0.95 + 0.3 * r()), rgb.map((v) => v * lift)), last = [x, z];
      }
      // The meadow does not stop at the border.
      for (const [ox, oz, wx, wz] of [i ? 0 : [-5, 0, 5, size], i + size < roadW ? 0 : [size, 0, 5, size], j ? 0 : [0, -5, size, 5], j + size < H ? 0 : [0, size, size, 5]].filter(Boolean)) for (let t = 0; t < sparse * 0.26; t++) {
        const x = i + ox + r() * wx, z = j + oz + r() * wz, out = Math.max(-x, x - roadW, -z, z - H), mx = Ie(x < 0 ? -x : x > roadW ? 2 * roadW - x : x, 0, roadW - 0.01), mz = Ie(z < 0 ? -z : z > H ? 2 * H - z : z, 0, H - 0.01), k = (Math.floor(mx * 2) + Math.floor(mz * 2) * roadW * 2) * 4, edge = g.grid[Le(Ie(x, 0.5, roadW - 0.5), Ie(z, 0.5, H - 0.5))];
        if (edge === 1 || edge === 2 || r() < out / 6 || _n(x * 0.83, z * 0.83) * 0.6 + _n(x * 0.23 + 9, z * 0.23) * 0.6 < 0 && r() < 0.7 || woYard.wall && woBrink(woYard.wall, x, z) > -0.1) continue;
        const [name, w, h] = plan[r() < 0.75 ? 0 : Math.floor(r() * plan.length)], s = 0.8 + 0.8 * r();
        put(name, x, z, w * 1.15 * s, h * s, (own[0] || [lin(soil[k]) * 0.95, lin(soil[k + 1]), lin(soil[k + 2]) * 0.76]).map((v) => v * (0.75 + 0.4 * r())), woHill(x, z));
      }
      // Tall grass, heath and fern lean against the rock and grow on its ledges.
      if (woYard.rise) for (const [x0, z0] of footBy.get(i / size + "/" + j / size) || []) for (let k = 0; k < 7; k++) {
        const x = x0 + (r() - 0.5) * 2.4, z = z0 + (r() - 0.5) * 2.4, e = woBrink(woYard.wall, x, z), cell = Le(x, z);
        if (e < -0.55 || e > 0.6 || x < 0 || z < 0 || x >= roadW || z >= H || g.nav.occ[cell]?.type === "building" || road(x, z) > 0.2 || r() > (map === "fjord" || map === "oasis" ? 0.4 : 0.8)) continue;
        const [name, w, h, , mine] = plan[k % 3 === 1 ? Math.min(2, plan.length - 1) : 0], q = (Math.floor(x * 2) + Math.floor(z * 2) * roadW * 2) * 4, s = 0.8 + 0.7 * r(), up = Math.max(0, woYard.rise(x, z));
        if (up > 0.9) continue;
        put(name, x, z, w * s, h * s * 1.15, (mine ? woRGB(mine) : [lin(soil[q]) * 0.95 + 0.02, lin(soil[q + 1]) * 1.0 + 0.03, lin(soil[q + 2]) * 0.7 + 0.01]).map((v) => v * (0.75 + 0.4 * r())), up);
      }
      // Reeds stand in beds with open bank between them.
      if (map !== "fjord") for (const [x, z, d, roll] of shoreBy.get(i / size + "/" + j / size) || []) if (d > -0.42 && d < 0.36) {
        const bed = _n(x * 0.42 + 2, z * 0.42 + 7) + 0.4 * _n(x * 1.3, z * 1.3), n = bed > 0 ? 4 + Math.round(6 * Ie(bed, 0, 1)) : roll > 0.86 ? 1 : 0, reed = woRGB(map === "oasis" ? 0x7f8f4a : 0x6d7f42);
        for (let k = 0; k < n; k++) { const h = (0.34 + 0.46 * r()) * (0.78 + 0.55 * Ie(bed, 0, 1)), v = 0.74 + 0.5 * r(); put(k % 4 === 3 ? "grass" : "reeds", x + (r() - 0.5) * 0.7, z + (r() - 0.5) * 0.7, 0.15 + 0.10 * r(), h, reed.map((q) => q * v)); }
      }
      for (const [x, z] of woYard.lily) if (Math.floor(x / size) * size === i && Math.floor(z / size) * size === j) put("bloom0", x, z, 0.055, 0.09, woRGB(0xc9a0a8));
      if (!index.length) continue;
      const geo = new li();
      geo.setAttribute("position", new qt(p, 3)), geo.setAttribute("normal", new Ar(new Int8Array(n), 3, true)), geo.setAttribute("color", new Xr(new Uint8Array(col), 3, true)), geo.setAttribute("uv", new qt(uv, 2)), geo.setAttribute("tuft", new qt(tuft, 2)), geo.setIndex(index);
      const m = new ci(geo, paint);
      m.receiveShadow = true, scene.add(m), land.grass.push(m);
    }
  }

  // Crags: cells nobody can cross. Every group of them is one mass of rock: heights shared over a fine grid, broken into ledges and
  // sharp faces, with an edge that wanders over the tiles and a foot of boulders, scree and dirt.
  // How far a place lies inside the rock (tiles, below zero outside). Beyond the border the rock runs out within two tiles.
  function woWall(g) {
    const f = Y3(g.grid, 3), H = g.height ?? roadW;
    if (!f) return null;
    return (x, z) => 0.7 * Math.max(-x, x - roadW, -z, z - H, 0) * -1 - (0.36 * f(x, z) + 0.16 * (f(x + 0.6, z) + f(x - 0.6, z) + f(x, z + 0.6) + f(x, z - 0.6)));
  }
  // The rim of the rock, bent by noise.
  function woBrink(wall, x, z) { return wall(x, z) + 0.40 * _n(x * 0.55 + 3, z * 0.55) + 0.20 * _n(x * 1.7 + 5, z * 1.7) - 0.02; }
  // Crag cells that touch open ground.
  function woFootOf(g) {
    const out = [], H = g.height ?? roadW, at = (x, z) => x < 0 || z < 0 || x >= roadW || z >= H ? 3 : g.grid[z * roadW + x];
    for (let z = 0; z < H; z++) for (let x = 0; x < roadW; x++) if (at(x, z) === 3 && (at(x - 1, z) !== 3 || at(x + 1, z) !== 3 || at(x, z - 1) !== 3 || at(x, z + 1) !== 3)) out.push([x + 0.5, z + 0.5]);
    return out;
  }
  // Height of the rock, height of a ledge, how hard its faces are.
  var woPeaks = { caldera: [2.6, 0.55, 0.72], fjord: [1.9, 0.55, 0.62], oasis: [1.7, 0.55, 0.60], ridge: [2.0, 0.80, 0.40] };
  function woCrags(land, g, scene, paint) {
    const map = g.options.map, look = woRocks[map] || woRocks.river, stone = woRGB(look.stone), size = 16, chunks = new Map(), H = g.height ?? roadW, rough = Z3(g.options.seed + 5), wall = woYard.wall = woYard.crags.length ? woWall(g) : null;
    const pen = (x, z) => { const k = Math.floor(x / size) + "/" + Math.floor(z / size); return chunks.get(k) || chunks.set(k, new WoRock(chunks.size * 13 + g.options.seed)).get(k); };
    if (wall) {
      const N = 4, wide = (roadW + 8) * N + 1, known = new Float32Array(wide * ((H + 8) * N + 1)).fill(NaN), ridge = (x, z) => 1 - Math.abs(2 * rough(x, z) - 1), [peak, step, hard] = woPeaks[map] || [1.5, 0.50, 0.60];
      const tall = new Uint8Array(roadW * H);
      for (const [x, z, high] of woYard.crags) high && (tall[Math.floor(z) * roadW + Math.floor(x)] = 1);
      // The corners of the grid are pushed about, so no ledge runs along it.
      const shift = (a, b, k) => (tfHash(a * 1.31 + b * 7.77 + k) - 0.5) * 0.44 / N;
      const rise = (a, b) => {
        const key = (a + 4 * N) + (b + 4 * N) * wide;
        let h = known[key];
        if (h === h) return h;
        const x = a / N + shift(a, b, 0), z = b / N + shift(a, b, 3), e = woBrink(wall, x, z), d = Math.max(0, wall(x, z) + 0.2);
        if (e < -0.4) h = -0.2;
        else {
          const w = _n(x * 0.8, z * 0.8), big = ridge(x * 0.42 + 40, z * 0.42), rib = ridge(x * 1.05 + 9, z * 1.05 + x * 0.3), high = tall[Ie(Math.floor(z), 0, H - 1) * roadW + Ie(Math.floor(x), 0, roadW - 1)];
          let top = high ? Math.min(5.9, Math.sqrt(d) * 2.15 * (1 + 0.30 * _n(x, z))) * (0.58 + 0.60 * big * big) + 0.70 * rib * rib * Math.min(1, d)
            : peak * (0.30 + 0.70 * Ie(d / 1.5, 0, 1)) * (0.30 + 0.90 * big * big) + 0.34 * peak * rib * rib * Ie(d, 0.2, 1);
          // Ledges: long flats and short steep faces, tilted by the noise.
          const s = high ? 1.15 : step, tilt = 0.9 * _n(x * 0.33 + 7, z * 0.33) + 0.35 * w, k = top / s + tilt, i = Math.floor(k), f = k - i;
          top = ti(top, (i + (f < 0.52 ? f * 0.36 : 0.187 + (f - 0.52) * 1.694) - tilt) * s, 0.74) + (high ? 0.05 : 0.09) * (rough(x * 2.9, z * 2.9) - 0.5);
          // Here a sheer wall, there a gully or a slope of rubble.
          const apron = ti(0.30, high ? 2.1 : 0.95, cs(Ie((ridge(x * 0.36 + 11, z * 0.36 + 31) - 0.42) * 2.6 + 0.3 * w, 0, 1)));
          h = Math.max(0, top) * Math.pow(Ie(e / apron, 0, 1), 1.25) + 0.13 * Ie((e + 0.26) / 0.34, 0, 1) - 0.06;
        }
        return known[key] = h;
      };
      const seen = new Set(), P = (a, b) => [a / N + shift(a, b, 0), rise(a, b), b / N + shift(a, b, 3)];
      const slope = (a, b) => { const dx = (rise(a + 1, b) - rise(a - 1, b)) * N / 2, dz = (rise(a, b + 1) - rise(a, b - 1)) * N / 2, l = Math.hypot(dx, 1, dz); return [-dx / l, 1 / l, -dz / l]; };
      const around = (a, b) => (rise(a - 2, b) + rise(a + 2, b) + rise(a, b - 2) + rise(a, b + 2) + rise(a - 1, b - 1) + rise(a + 1, b + 1) + rise(a - 1, b + 1) + rise(a + 1, b - 1)) / 8;
      for (const [cx, cz] of woYard.crags) for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) {
        const i = Math.floor(cx) + u, j = Math.floor(cz) + v, id = i + 4 + (j + 4) * 4096;
        if (seen.has(id)) continue;
        seen.add(id);
        const q = pen(i, j);
        q.big = true;
        for (let b = j * N; b < j * N + N; b++) for (let a = i * N; a < i * N + N; a++) {
          const c = [[a, b], [a + 1, b], [a, b + 1], [a + 1, b + 1]], y = c.map(([m, n]) => rise(m, n));
          if (Math.max(...y) < -0.03) continue;
          for (const t of Math.abs(y[0] - y[3]) > Math.abs(y[1] - y[2]) ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
            const w = t.map((k) => P(...c[k])), e = [0, 1, 2].map((k) => w[1][k] - w[0][k]), f = [0, 1, 2].map((k) => w[2][k] - w[0][k]), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1;
            t.forEach((k, m) => {
              const s = slope(...c[k]), flat = hard * Ie((0.94 - s[1]) * 3.5, 0.25, 1), r = [0, 1, 2].map((o) => s[o] * (1 - flat) + n[o] / l * flat), R = Math.hypot(...r) || 1, lift = y[k] - around(...c[k]);
              q.i.push(q.p.length / 3), q.p.push(...w[m]), q.n.push(r[0] / R * 127, r[1] / R * 127, r[2] / R * 127), q.c.push(...stone.map((o) => Math.min(255, Math.sqrt(o * 0.86) * 180.3))), q.t.push(1, 255 * Ie(lift * 1.6, 0, 1), 255 * Ie(0.70 + lift * 0.62, 0.26, 1), 80);
            });
          }
        }
      }
      // Slabs that stand out of the faces, all leaning the same way, as the rock was once laid down.
      const r = ji(g.options.seed + 313), lay = tfHash(g.options.seed) * 6.283, slab = (x, y, z, size, dark) => pen(x, z).shard(x, y, z, size, stone.map((v) => v * dark), { lean: 0.10, turn: lay + (r() - 0.5) * 0.6, tip: 0.26, sides: 5 + Math.floor(r() * 2), slant: 0.45, taper: 0.72 });
      for (const [x, z, high] of woYard.crags) {
        const X = x + (r() - 0.5) * 0.9, Z = z + (r() - 0.5) * 0.9, a = Math.round(X * N), b = Math.round(Z * N), s = slope(a, b);
        if (r() < (map === "caldera" ? 0.85 : tall[Math.floor(z) * roadW + Math.floor(x)] ? 0.5 : 0.95) && s[1] < (high ? 0.80 : 0.97) && (map === "caldera" || s[1] > 0.42) && rise(a, b) > 0.15) {
          // One big slab with smaller ones splitting off beside it.
          const q = (high || map === "caldera" ? 0.24 : 0.32) + 0.36 * r() ** 1.5, tall2 = map === "caldera" ? 1.5 : high ? 1 : 1.25, deep = map === "caldera" ? 0.1 : 0.32;
          for (let k = 0; k < 3; k++) { const f = k ? 0.35 + 0.35 * r() : 1, o = k ? q * 0.9 : 0, A = a + Math.round((r() - 0.5) * 2 * o * N), B = b + Math.round((r() - 0.5) * 2 * o * N); slab(A / N, rise(A, B) - q * f * deep, B / N, [q * f * (1 + 0.5 * r()), q * f * (0.8 + 0.7 * r()) * tall2, q * f * 0.85], 0.82 + 0.20 * r()); }
        }
      }
      // Fallen blocks and scree along the foot, half in the ground. Big ones lie close to the rock.
      for (const [x, z] of woYard.foot) for (let k = 0; k < 11; k++) {
        const X = x + (r() - 0.5) * 3, Z = z + (r() - 0.5) * 3, e = woBrink(wall, X, Z), s = 0.035 + 0.26 * r() ** (e > -0.25 ? 2 : 4), c = Le(X, Z);
        if (e > 0.25 || e < -1.1 || r() < -e * 0.75 || X < 0 || Z < 0 || X > roadW || Z > H || g.nav.occ[c]?.type === "building" || !g.grid[c] && s > 0.18) continue;
        pen(X, Z).shard(X, Math.max(0, e) * 0.4 + s * 0.12, Z, [s * (1 + 0.6 * r()), s * (0.7 + 0.5 * r()), s], stone.map((v) => v * (0.80 + 0.34 * r())), { lean: 0.6, sides: 4 + Math.floor(r() * 3), slant: 0.5 });
      }
      woYard.rise = (x, z) => rise(Math.round(x * N), Math.round(z * N));
    }
    // Pebbles and field stones, thickest by the water and the crags.
    const r = ji(g.options.seed + 991), pebble = (x, z, s) => { const c = 1.15 + 0.6 * r(); pen(x, z).block(x, s * 0.10, z, [s * 1.35, s * 0.72, s], stone.map((v) => v * c), { detail: s > 0.10 ? 1 : 0, lean: 0.3, planes: 7, soft: 9 }); };
    for (const [x, z, d, roll] of woYard.bank) if (roll < 0.34 && d > -0.35) pebble(x, z, 0.045 + 0.15 * r() ** 2);
    const field = roadW * H / 16384 * ({ oasis: 900, caldera: 1500, fjord: 700 }[map] || 800);
    for (let k = 0; k < field; k++) { const x = r() * roadW, z = r() * H, c = Le(x, z); if (g.grid[c] || g.nav.occ[c]?.type === "building" || _n(x * 0.5, z * 0.5 + 4) < 0.05 && r() < 0.7) continue; pebble(x, z, 0.035 + 0.11 * r() ** 3); }
    for (const q of chunks.values()) { if (!q.p.length) continue; const m = new ci(q.geometry(), paint); m.castShadow = !!q.big, m.receiveShadow = true, scene.add(m); }
  }

  // Ground with vertex colours: without the shade that scenery gets near its foot.
  function woPlain(paint, defines) {
    const tint = paint.onBeforeCompile;
    paint.defines = { ...defines }, paint.onBeforeCompile = (s, r) => { tint.call(paint, s, r), s.fragmentShader = s.fragmentShader.replace("#if defined(LAMBERT) && defined(USE_COLOR) && !defined(WIND_GRASS)", "#if 0"); };
    paint.customProgramCacheKey = () => "crownvale-woods-rim";
  }
  // The ground goes on beyond the border: the painted map continues mirrored, with the same turf, and darkens slowly into the distance.
  // Rivers and lakes run on as well.
  function woRim(land, g, scene) {
    const H = g.height ?? roadW, map = land.ground.material.map, soil = new et(), far = new et(0x223238), high = woYard.high = new Map(), shore = land.surface && woYard.shore, bed = (x, z) => -0.43 * Ie((0.108 - shore(x, z)) / 0.58, 0, 1);
    let turf = null;
    for (const plane of [...scene.children]) {
      const old = plane.name === "border" && plane.geometry.parameters?.width && plane.geometry;
      if (!old) continue;
      const at = old.attributes.position, up = old.attributes.normal, uv = new Float32Array(at.count * 2), col = new Float32Array(at.count * 3);
      for (let i = 0; i < at.count; i++) {
        const x = at.getX(i), z = at.getZ(i), out = Math.max(-x, x - roadW, -z, z - H), t = cs(Ie(out / 9, 0, 1)), flat = cs(Ie(out / 5, 0, 1));
        if (shore) { const s = shore(x, z); s < 1.6 && at.setY(i, at.getY(i) * cs(Ie(s / 1.6, 0, 1)) + bed(x, z)); }
        const y = at.getY(i), v = ti(1, 0.70 + 0.26 * Math.max(0, y) + 0.16 * _n(x * 0.7, z * 0.7), t);
        soil.setRGB(v, v, v).lerp(far, 0.22 * cs(Ie(out / 16, 0, 1))), soil.toArray(col, i * 3), uv[i * 2] = x / roadW, uv[i * 2 + 1] = 1 - z / H, high.set(Math.round(x) + Math.round(z) * 4096, y);
        up.setXYZ(i, up.getX(i) * flat, ti(1, up.getY(i), flat), up.getZ(i) * flat);
      }
      if (!turf) map.wrapS = map.wrapT = 1002, turf = land.tint(new Ms({ map, vertexColors: true })), woPlain(turf, land.ground.material.defines);
      old.setAttribute("uv", new qt(uv, 2)), old.setAttribute("color", new qt(col, 3)), plane.material = turf;
    }
    if (!shore) return;
    // Along a slanting shore every square is split along the bank, not across it: no saw teeth.
    const split = (geo, tall) => {
      const q = geo.index.array;
      for (let k = 0; k + 5 < q.length; k += 6) { const [a, b, c, , d] = q.subarray(k, k + 6); Math.abs(tall(a) - tall(d)) < Math.abs(tall(b) - tall(c)) - 1e-4 && (q[k + 2] = d, q[k + 3] = a, q[k + 4] = d, q[k + 5] = c); }
    };
    const base = land.ground.geometry, water = land.surface.geometry, ys = base.attributes.position, deep = water.attributes.shoreDepth;
    split(base, (i) => ys.getY(i)), split(water, (i) => deep.getX(i));
    // Three thin strips of water per border tile, sixteen tiles out.
    const p = [...water.attributes.position.array], d = [...deep.array], index = [...water.index.array], strip = (at) => {
      const k = p.length / 3;
      for (let a = 0; a < 9; a++) for (let b = 0; b < 4; b++) { const [x, z] = at(a * 2, b / 3); p.push(x, -0.08, z), d.push(-shore(x, z)); }
      const [x0, z0] = at(0, 0), [x1, z1] = at(1, 0), [x2, z2] = at(0, 1), turn = (z1 - z0) * (x2 - x0) - (x1 - x0) * (z2 - z0) > 0;
      for (let a = 0; a < 8; a++) for (let b = 0; b < 3; b++) { const i = k + a * 4 + b; turn ? index.push(i, i + 4, i + 1, i + 1, i + 4, i + 5) : index.push(i, i + 1, i + 4, i + 1, i + 5, i + 4); }
    }, near = (x, z) => shore(x, z) < 1.2;
    for (let z = 0; z < H; z++) near(0, z + 0.5) && strip((a, b) => [-a, z + b]), near(roadW, z + 0.5) && strip((a, b) => [roadW + a, z + b]);
    for (let x = 0; x < roadW; x++) near(x + 0.5, 0) && strip((a, b) => [x + b, -a]), near(x + 0.5, H) && strip((a, b) => [x + b, H + a]);
    if (index.length > water.index.count) { const q = new li(); q.setAttribute("position", new qt(p, 3)), q.setAttribute("shoreDepth", new qt(d, 1)), q.setIndex(index), land.surface.geometry = q; }
  }
  // Height of the ground beyond the border.
  function woHill(x, z) { const i = Math.floor(x), j = Math.floor(z), h = (a, b) => woYard.high?.get(a + b * 4096) ?? 0; return ti(ti(h(i, j), h(i + 1, j), x - i), ti(h(i, j + 1), h(i + 1, j + 1), x - i), z - j); }
  // The country beyond the border: the same woods, no more than two kinds to a stretch.
  function woBorders(land, g, scene, W) {
    const map = g.options.map, plan = woPlans[map] || woPlans.river, runs = new Map(), kinds = plan.map((p, i) => [p[2], i]).sort((a, b) => b[0] - a[0]).slice(0, 5).map((p) => p[1]);
    for (const [x, y, z, size, rock] of woYard.edge) {
      const cx = Math.floor(x / 32), cz = Math.floor(z / 32), h = tfHash(x * 3.7 + z * 9.1), kind = rock ? "rock" : kinds[Math.floor(tfHash(cx * 5.3 + cz * 11.7 + (h < 0.6 ? 0 : 3.3)) * kinds.length)], key = [cx, cz, kind].join("/");
      (runs.get(key) || runs.set(key, { kind, list: [] }).get(key)).list.push([x, y, z, size, h]);
    }
    // Small trees that have found a hold at the foot of the rock and on its ledges.
    const hold = { ridge: 0, fjord: 2, caldera: 3 }[map], rnd = ji(g.options.seed + 515);
    if (hold !== undefined && woYard.rise) for (const [x0, z0] of woYard.foot) {
      const x = x0 + (rnd() - 0.5) * 1.6, z = z0 + (rnd() - 0.5) * 1.6, e = woBrink(woYard.wall, x, z), h = rnd();
      if (rnd() > (map === "caldera" ? 0.10 : 0.26) || e < 0.04 || e > 0.9 || !g.grid[Le(x, z)]) continue;
      const kind = map === "ridge" && h > 0.7 ? 1 : hold, key = [Math.floor(x / 32), Math.floor(z / 32), kind, "hold"].join("/");
      (runs.get(key) || runs.set(key, { kind, list: [] }).get(key)).list.push([x, woYard.rise(x, z), z, -0.95 + 0.55 * rnd(), h]);
    }
    W.edges = [];
    for (const { kind, list } of runs.values()) {
      const geo = kind === "rock" ? woNode(map, "stone", 0) : woTree(map, kind, 0), at = new Cl(new Float32Array(list.length * 16), 16);
      list.forEach(([x, y, z, size, h], i) => { const s = kind === "rock" ? 0.6 + size * 0.7 : 0.72 + 0.40 * size; gn.makeRotationY(h * 40), gn.scale(xn.set(s, s, s)), gn.setPosition(x, Math.max(-0.05, y - 0.05), z), gn.elements[4] = 3e-4, gn.toArray(at.array, i * 16); });
      const set = geo.map((q, l) => { const m = new Ki(q, kind === "rock" ? W.rock : W.paint, list.length); return m.instanceMatrix = at, m.receiveShadow = true, m.visible = l === 1, m.computeBoundingSphere(), m.boundingSphere.radius += 1.2, m.name = "border", scene.add(m), m; });
      W.edges.push(set);
    }
  }

  // ----- Felling: a pale notch while the axe works, a trunk on the ground at half the timber, a stump at the end -----
  function woRemains() {
    if (woRemains.set) return woRemains.set;
    const bark = woRGB(0x75614b), pale = woRGB(0xd2ab74), chips = (pen, n, reach) => { for (let k = 0; k < n; k++) { const a = k * 2.4 + pen.r(), d = reach * (0.5 + 0.6 * pen.r()), x = Math.cos(a) * d, z = Math.sin(a) * d, s = 0.011 + 0.014 * pen.r(); pen.stem([[x - s * 1.6, 0.012, z, s * 0.4], [x, 0.022, z + s, s], [x + s * 1.6, 0.012, z, s * 0.3]], { sides: 4, tint: pale.map((v) => v * (0.7 + 0.4 * pen.r())), cell: "pale", low: 1 }); } };
    const stump = new WoPen(901), notch = new WoPen(902), log = new WoPen(903);
    stump.stem([[0, -0.05, 0, 0.17], [0, 0.07, 0, 0.135], [0.005, 0.20, 0, 0.125]], { sides: 8, tint: bark, low: 0.85 }), stump.stem([[0.005, 0.200, 0, 0.124], [0.008, 0.206, 0, 0.080]], { sides: 8, tint: pale.map((v) => v * 0.82), cell: "pale", low: 1, up: [0, 1, 0] }), stump.stem([[0.008, 0.206, 0, 0.081], [0.01, 0.21, 0, 0.002]], { sides: 8, tint: pale, cell: "pale", low: 1, up: [0, 1, 0] });
    woRoots(stump, 0.115, bark, "bark", 5, 0.85), chips(stump, 7, 0.36), woFoot(stump, [["grass", 0.13, 0.10, 0x7c8450], ["fern", 0.13, 0.10, 0x6c7c46]], 0.3);
    for (const a of [0.53, 0.53 + 2.3, 0.53 - 2.2]) { const c = Math.sin(a), e = Math.cos(a), R = 0.092, at = (u, w, r) => [c * w + e * u, 0.20 + u * 0.2, e * w - c * u, r]; notch.stem([at(-0.085, R - 0.03, 0.006), at(-0.03, R, 0.045), at(0.03, R, 0.045), at(0.085, R - 0.03, 0.006)], { sides: 6, tint: pale, cell: "pale", low: 1 }); }
    chips(notch, 6, 0.40);
    log.stem([[0.24, 0.115, 0, 0.115], [0.9, 0.11, 0.02, 0.098], [1.6, 0.095, 0.0, 0.074], [2.05, 0.08, -0.03, 0.05]], { sides: 7, tint: bark, low: 0.9 }), log.stem([[0.225, 0.115, 0, 0.004], [0.236, 0.115, 0, 0.112]], { sides: 7, tint: pale, cell: "pale", low: 1 }), log.stem([[2.05, 0.08, -0.03, 0.048], [2.065, 0.08, -0.03, 0.003]], { sides: 6, tint: pale, cell: "pale", low: 1 });
    for (const [x, a, l] of [[0.85, 1.1, 0.24], [1.15, -0.9, 0.3], [1.5, 1.4, 0.2], [1.75, -1.2, 0.18]]) log.stem([[x, 0.12, 0, 0.034], [x + 0.10, 0.12 + Math.abs(Math.cos(a)) * l * 0.5, Math.sin(a) * l, 0.020]], { sides: 4, tint: bark, low: 0.9 });
    chips(log, 9, 0.5);
    for (let k = 0; k < 7; k++) log.card({ x: 1.1 + 0.16 * k, y: 0.06, z: (k & 1 ? 1 : -1) * (0.16 + 0.18 * log.r()), w: 0.15, h: 0.10, cell: "twigs0", tint: woRGB(0x6d6040), light: 0.7, sway: 0.1, n: [0, 1, 0], rank: 0.3 });
    return woRemains.set = [stump, notch, log].map((p) => p.mesh(0));
  }
  function woCutters(land, g, scene, W) {
    const n = W.items.length;
    W.down = woRemains().map((q, i) => { const m = new Ki(q, W.paint, Math.max(1, i ? Math.min(600, n) : n)); return m.castShadow = m.receiveShadow = true, m.customDepthMaterial = W.shade, m.frustumCulled = false, m.count = 0, scene.add(m), m; });
    W.falling = 0, W.lookAt = -1;
  }
  var woFallTime = 1.25;
  // Away from the axe, but rather into the open than onto its neighbours.
  function woOpenWay(g, it, a) {
    let best = 1e9, way = a;
    for (const turn of [0, 0.45, -0.45, 0.9, -0.9, 1.35, -1.35]) {
      let cost = Math.abs(turn) * 0.5;
      for (const d of [0.9, 1.5, 2.1]) { const x = it.node.x + (it.dx || 0) + Math.cos(a + turn) * d * it.scale, z = it.node.z + (it.dz || 0) + Math.sin(a + turn) * d * it.scale, c = Le(x, z); g.nav.occ[c] || g.grid[c] ? cost += 1.6 - d * 0.4 : 0; }
      cost < best - 1e-6 && (best = cost, way = a + turn);
    }
    return way;
  }
  // A saved match keeps only the trees that still stand. The wood it began with grows again from the seed; what is missing was felled.
  function woGone(g) {
    if (!g.ticks) return [];
    const homes = g.teams.map((t) => t.home), stand = new Set(g.nodes.map((n) => Le(n.x, n.z))), out = [];
    for (const h of homes) for (const [kind, u, l] of By) { const x = h.x + u * h.sign, z = h.z + l * h.sign, s = Me[kind].size / 2; for (let a = Math.floor(x - s + 0.01); a < x + s - 0.01; a++) for (let b = Math.floor(z - s + 0.01); b < z + s - 0.01; b++) stand.add(Le(a + 0.5, b + 0.5)); }
    Nf(g.options.map, g.options.seed, g.grid, (x, z, kind) => { const c = Le(x, z); if (kind !== "wood" || stand.has(c)) return; stand.add(c), out.push({ id: 90001 + c, kind, x, z, amount: 0, max: 1 }); }, homes, g.sites);
    return out;
  }
  // What is left of each tree and lode. Looked at five times a second, and only where the player's side can see it:
  // a tree cut down behind the fog stays standing until somebody goes and looks.
  function woWatch(land, time) {
    const W = land.woods;
    if (!W?.down) return;
    W.now = time;
    if (W.falling > time - 0.2) W.dirty = land.cameraChanged = true;
    if (W.lookAt >= 0 && time - W.lookAt < 0.2 && time >= W.lookAt) return;
    const first = W.lookAt < 0, g = land.game;
    W.lookAt = time;
    for (const it of W.items) {
      const f = it.node.amount / (it.node.max || 180), state = f <= 0 ? 3 : f < 0.28 ? 2 : f < 0.6 ? 1 : f < 0.997 ? 0.5 : 0;
      if (state === (it.state || 0) || !first && !g.visible[Le(it.node.x, it.node.z)]) continue;
      if (state >= 1 && !(it.state >= 1)) {
        // It falls away from the nearest axe.
        let best = 9, a = tfHash(it.node.id * 4.7) * 6.283;
        for (const u of g.units) if (u.kind === "villager") { const d = (u.x - it.node.x) ** 2 + (u.z - it.node.z) ** 2; d < best && d > 0.01 && (best = d, a = Math.atan2(it.node.z - u.z, it.node.x - u.x) + (tfHash(it.node.id) - 0.5) * 0.9); }
        it.way = woOpenWay(g, it, a), it.fell = first || state > 1 ? -99 : time, it.fell > 0 && (W.falling = time + woFallTime);
      }
      it.state = state, W.dirty = land.cameraChanged = true;
    }
    for (const it of W.lodes) { const f = Math.ceil(Ie(it.node.amount / (it.node.max || 1), 0, 1) * 8) / 8; f !== it.left && (first || g.visible[Le(it.node.x, it.node.z)]) && (it.left = f, W.dirty = land.cameraChanged = true); }
  }
  var woTip = new St(), woAxis = new ie(), woSpin = new St();
  // Writes one tree into gn. Returns true while it still has its crown, standing or lying.
  function woStand(it, x, z, land, put) {
    const d = it.scale, state = it.state || 0, set = () => (gn.makeRotationY(it.angle), gn.scale(xn.set(d, d, d)), gn.setPosition(x, 0, z), gn);
    if (state === 0.5) put(1, set());
    if (state < 1) return set(), true;
    if (state === 3 && land.game.nav.occ[Le(it.node.x, it.node.z)]) return false;
    put(0, set());
    if (state === 3) return false;
    if (state === 2) return gn.makeRotationY(-it.way), gn.scale(xn.set(d, d, d)), gn.setPosition(x, 0, z), put(2, gn), false;
    const t = Ie((land.woods.now - it.fell) / woFallTime, 0, 1), swing = t < 0.8 ? (t / 0.8) ** 2.6 : 1 - 0.05 * Math.sin((t - 0.8) / 0.2 * Math.PI);
    set(), woTip.makeRotationAxis(woAxis.set(Math.sin(it.way), 0, -Math.cos(it.way)), 1.50 * swing), gn.premultiply(woTip), gn.setPosition(x, 0.15 * d * swing, z);
    return true;
  }

  // Everything that belongs to the landscape but is no tree. Called at the end of woPlant.
  function woDress(land, g, scene) {
    const W = land.woods;
    if (woYard?.g !== g) return;
    woCrags(land, g, scene, W.rock), woRim(land, g, scene), woTufts(land, g, scene, ji(g.options.seed + 888)), woBorders(land, g, scene, W), woCutters(land, g, scene, W), woYard = null;
  }
