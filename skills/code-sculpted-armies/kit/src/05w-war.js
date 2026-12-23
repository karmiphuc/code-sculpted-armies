  // ===== The land on screen: growing towns, folk, wagons, supply marks, the town card =====
  // Rules are in 02w-war.js. wrDraw is called by draw() right after the towns, before the figures are sent to the GPU.
  var wrGeoms = new Map(), wrStyleOf = { oasis: "arid", fjord: "pine", ridge: "pine" };
  // Town houses follow the land, not the lord. Only the cloth on them changes with the owner.
  var wrHouseOf = { river: "vale", woods: "vale", ridge: "france", mere: "vale", oasis: "dune", fjord: "fjord", bloom: "japan", caldera: "rome" };
  var wrWear = ["#8b7b58", "#6f7f68", "#7f6a72", "#6d7480", "#94714f", "#5f6f5a"];
  function wrGeo(key, make) {
    let g = wrGeoms.get(key);
    if (g) return g;
    const data = CVTownKit.bake(make), rgb = new Float32Array(data.color.length * 3), c = new et();
    data.color.forEach((v, i) => c.setHex(v).toArray(rgb, i * 3));
    g = new li(), g.setAttribute("position", new qt(data.pos, 3)), g.setAttribute("color", new qt(rgb, 3)), g.computeVertexNormals(), g.computeBoundingSphere(), wrGeoms.set(key, g);
    return g;
  }
  function wrMesh(W, key, make, shadow = true) {
    const m = new ci(wrGeo(key, make), W.mat);
    return m.castShadow = shadow, m.receiveShadow = true, m.raycast = () => {}, m;
  }
  function wrHex(css) {
    return new et(css).getHex();
  }

  // ----- Models -----
  function wrRuinArt(g) {
    const r = (k) => (Math.sin(k * 91.7) * 43758.5 % 1 + 1) % 1, ring = Array.from({ length: 11 }, (_, k) => { const a = k / 11 * Math.PI * 2, d = 1.02 + 0.16 * r(k); return [Math.cos(a) * d, Math.sin(a) * d]; });
    g.polyY(ring, 0.012, 0x2c2622), g.polyY(ring.map(([x, z]) => [x * 0.66, z * 0.66]), 0.02, 0x1f1b19);
    for (let k = 0; k < 15; k++) {
      const side = k % 4, s = r(k + 3) * 1.4 - 0.7, x = side === 0 ? -0.74 : side === 1 ? 0.74 : s, z = side === 2 ? -0.74 : side === 3 ? 0.74 : s;
      g.block(x, 0, z, 0.2 + 0.12 * r(k), 0.1 + 0.17 * r(k + 9), 0.19 + 0.08 * r(k + 5), [0x6d665c, 0x585149, 0x7b7468][k % 3]);
    }
    for (const [x, z, h] of [[-0.7, -0.7, 1.02], [0.7, -0.7, 0.62], [-0.7, 0.7, 0.42], [0.7, 0.68, 0.84]]) g.beam([x, 0, z], [x * 0.95, h, z * 0.97], 0.1, 0.1, 0x2a211c);
    g.beam([-0.7, 0.96, -0.68], [0.36, 0.07, 0.24], 0.09, 0.09, 0x33271f), g.beam([0.7, 0.6, -0.68], [-0.42, 0.08, -0.1], 0.08, 0.08, 0x2a211c), g.beam([-0.5, 0.1, 0.62], [0.66, 0.19, 0.42], 0.09, 0.07, 0x3a2c22);
    g.block(0.26, 0, -0.56, 0.34, 0.92, 0.3, 0x7a6f64), g.block(0.26, 0.92, -0.56, 0.22, 0.16, 0.3, 0x60564d);
  }
  function wrPoleArt(g) {
    g.cylinder(0, 0, 0, 0.1, 0.11, 0.075, 0x7d776c, 0x8e887c, 7), g.cylinder(0, 0.08, 0, 2.05, 0.037, 0.028, 0x5b4431, 0x5b4431, 6);
    g.beam([-0.3, 1.95, 0], [0.3, 1.95, 0], 0.045, 0.045, 0x6b5038), g.lathe([[0, 2.12, 0, 0.02], [0, 2.17, 0, 0.055], [0, 2.24, 0, 0.045], [0, 2.32, 0, 0.004]], 6, 0xd8ab4f, null);
  }
  // Hanging cloth, hinged at its top edge so the wind can lift it.
  function wrClothArt(tone) {
    return (g) => {
      const w = 0.25, rows = [0, -0.2, -0.42, -0.64, -0.86], bow = [0, 0.03, 0.012, 0.045, 0.02], cream = 0xf0dfb5;
      for (let j = 1; j < rows.length; j++) for (const [a, b, t] of [[-w, -w + 0.05, cream], [-w + 0.05, w - 0.05, tone], [w - 0.05, w, cream]]) g.quad([a, rows[j - 1], bow[j - 1]], [a, rows[j], bow[j]], [b, rows[j], bow[j]], [b, rows[j - 1], bow[j - 1]], t);
      g.tri([-w, -0.86, 0.02], [-w, -1.06, 0.045], [0, -0.86, 0.02], tone), g.tri([w, -0.86, 0.02], [0, -0.86, 0.02], [w, -1.06, 0.045], tone);
      for (const z of [0.052, -0.014]) g.quad([0, -0.24, z], [-0.11, -0.42, z], [0, -0.6, z], [0.11, -0.42, z], cream);
    };
  }
  function wrBuntingArt(tone, span) {
    return (g) => {
      const n = 13, y = (u) => 1.86 - 0.5 * (1 - (2 * u - 1) ** 2), at = (k) => [(k / n - 0.5) * span, y(k / n), 0];
      for (let k = 0; k < n; k++) {
        const a = at(k), b = at(k + 1), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.2, 0.03];
        g.beam(a, b, 0.016, 0.016, 0x4b3a2a), g.tri([a[0] + 0.03, a[1] - 0.012, 0], m, [b[0] - 0.03, b[1] - 0.012, 0], k % 2 ? 0xf0dfb5 : tone);
      }
    };
  }
  function wrWheelArt(g) {
    g.discX(0, 0, 0, 0.27, 0.065, 0x3c2d22, 0x6b5038, 12);
    for (const x of [-0.037, 0.037]) {
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4, c = Math.cos(a) * 0.235, s = Math.sin(a) * 0.235; g.beam([x, -s, -c], [x, s, c], 0.012, 0.04, 0xa98458); }
      g.discX(x, 0, 0, 0.062, 0.03, 0x4d5452, 0x8a8f8a, 7);
    }
  }
  function wrCargoArt(g, res, z, big) {
    if (res === "food") {
      for (const [x, y, dz, s] of [[-0.19, 0, -0.1, 1], [0.17, 0, -0.14, 1.08], [-0.02, 0.17, 0.02, 0.92], [0.2, 0, 0.17, 0.9], [-0.2, 0, 0.2, 0.96]]) g.lathe([[x, 0.37 + y, z + dz, 0.1 * s], [x, 0.44 + y, z + dz, 0.15 * s], [x, 0.58 + y, z + dz, 0.13 * s], [x, 0.64 + y, z + dz, 0.05 * s], [x, 0.69 + y, z + dz, 0.075 * s]], 7, [0xcdb486, 0xbfa477, 0xd9c394], 0xe0b34c);
    } else if (res === "wood") {
      for (const [x, y] of [[-0.21, 0], [0, 0], [0.21, 0], [-0.1, 0.17], [0.11, 0.17], [0, 0.33]]) {
        const a = z - 0.42, b = z + 0.24, t = [0x6d4c36, 0x7d5b3f, 0x5f4431][Math.round((x + 1) * 10) % 3];
        for (let k = 0; k < 7; k++) { const p = (q, zz) => [x + Math.cos(q * Math.PI * 2 / 7) * 0.098, 0.47 + y + Math.sin(q * Math.PI * 2 / 7) * 0.098, zz]; g.quad(p(k, a), p(k + 1, a), p(k + 1, b), p(k, b), t), g.tri([x, 0.47 + y, a], p(k + 1, a), p(k, a), 0xcfa673); }
      }
    } else if (res === "gold") {
      g.block(0, 0.37, z, 0.5, 0.2, 0.36, 0x5b3f2a);
      for (const x of [-0.2, 0, 0.2]) g.block(x, 0.36, z, 0.045, 0.22, 0.375, 0xb9914a);
      for (const [x, dz, h] of [[-0.14, -0.06, 0.07], [0.02, 0.05, 0.11], [0.15, -0.05, 0.08], [-0.03, -0.08, 0.05], [0.1, 0.1, 0.05]]) g.lathe([[x, 0.56, z + dz, 0.09], [x, 0.56 + h * 0.6, z + dz, 0.065], [x, 0.56 + h, z + dz, 0.01]], 6, [0xf2c14b, 0xe0a935, 0xffd978], null);
    } else for (const [x, y, dz, w, h] of [[-0.17, 0, -0.08, 0.28, 0.18], [0.16, 0, -0.1, 0.27, 0.2], [-0.02, 0, 0.14, 0.5, 0.15], [-0.05, 0.19, -0.07, 0.3, 0.15]]) g.block(x, 0.37 + y, z + dz, w, h, 0.22, [0xa7a69c, 0x918f86, 0xb7b4a6][Math.round(Math.abs(x) * 10) % 3]);
  }
  // Wagon, forward is +z. Cities send the long one with two horses.
  function wrWagonArt(res, tone, big, wreck = false) {
    return (g) => {
      const L = big ? 0.92 : 0.7, oak = 0x674b31, wood = 0x876844, edge = 0x9c7652, dark = 0x3f2f24, cream = 0xeadbb6;
      g.block(0, 0.3, 0, 0.7, 0.07, L * 2, oak);
      for (const s of [-1, 1]) {
        for (let j = 0; j < 3; j++) g.block(s * 0.36, 0.385 + j * 0.095, 0, 0.042, 0.082, L * 2 - 0.02, j % 2 ? edge : wood);
        for (let k = 0; k < 4; k++) g.block(s * 0.385, 0.3, -L + 0.05 + k * (L * 2 - 0.1) / 3, 0.045, 0.41, 0.06, dark);
        g.beam([s * 0.2, 0.31, L - 0.05], [s * (big ? 0.42 : 0.2), 0.4, L + 1.02], 0.05, 0.05, oak);
      }
      g.block(0, 0.37, -L, 0.7, 0.2, 0.045, wood), g.block(0, 0.37, L, 0.7, 0.3, 0.045, edge), g.block(0, 0.62, L - 0.16, 0.7, 0.045, 0.24, 0xc19b6d);
      for (const z of [-L * 0.62, L * 0.62]) g.beam([-0.47, 0.27, z], [0.47, 0.27, z], 0.06, 0.06, dark);
      wrCargoArt(g, res, -L + 0.36, big);
      if (wreck) return;
      // The tilt: bent hoops under striped cloth in the owner's colour.
      const from = big ? -0.12 : -0.05, to = L - 0.3, bands = big ? 6 : 4, arch = (k, z, o = 0) => { const a = Math.PI * k / 8; return [Math.cos(a) * (0.41 + o), 0.6 + Math.sin(a) * (0.56 + o), z]; };
      for (let j = 0; j < bands; j++) {
        const a = from + (to - from) * j / bands, b = from + (to - from) * (j + 1) / bands;
        for (let k = 0; k < 8; k++) g.quad(arch(k, a), arch(k + 1, a), arch(k + 1, b), arch(k, b), j % 2 ? cream : tone);
      }
      for (const z of [from, to]) for (let k = 0; k < 8; k++) g.beam(arch(k, z, 0.012), arch(k + 1, z, 0.012), 0.04, 0.035, dark);
      for (const s of [-1, 1]) g.quad([s * 0.415, 0.6, from], [s * 0.425, 0.4, from], [s * 0.425, 0.4, to], [s * 0.415, 0.6, to], tone), g.quad([s * 0.42, 0.43, from], [s * 0.43, 0.38, from], [s * 0.43, 0.38, to], [s * 0.42, 0.43, to], cream);
      g.beam([-0.33, 0.38, -L + 0.02], [-0.33, 1.28, -L - 0.02], 0.03, 0.03, dark), g.quad([-0.33, 1.27, -L - 0.02], [-0.33, 1.04, -L - 0.02], [-0.33, 1.09, -L - 0.42], [-0.33, 1.2, -L - 0.42], tone);
    };
  }

  // ----- One town -----
  // Free spots for yards and stalls around a town, off the roads, the plots and the old workshops. Same land, same spots.
  function wrSpots(g, site) {
    const w = site.size / 2 + 2, front = Hs(site), roads = wrRoads(g).filter((q) => Math.abs(q.x - site.x) < 16 && Math.abs(q.z - site.z) < 16), taken = [...site.lots.map((l) => [l.x - site.x, l.z - site.z, 2.5]), ...wrPlots(g, site).map(([x, z]) => [x, z, 2.3]), [-w - 0.22, 2.87, 2.1], [-w - 0.63, -2.16, 2.1], [w - 0.4, -w + 0.7, 1.2], [w - 0.89, 3.42, 2.3], [-2.55, 5.38, 1.6], [2.49, 5.34, 1.6], [front.x - site.x, front.z - site.z, 2.6]];
    const out = [], all = [];
    for (let k = 0; k < 220; k++) {
      const a = k * 2.399963, d = 5.2 + 6.2 * ((k * 0.618) % 1), x = Math.cos(a) * d, z = Math.sin(a) * d;
      let ok = Math.max(Math.abs(x), Math.abs(z)) > site.size / 2 + 1.5;
      for (let i = -1; ok && i <= 1; i++) for (let j = -1; j <= 1; j++) if (!gi(site.x + x + i, site.z + z + j, g.height) || g.grid[Le(site.x + x + i, site.z + z + j)] || g.nav.occ[Le(site.x + x + i, site.z + z + j)]) { ok = false; break; }
      if (!ok || taken.some(([tx, tz, r]) => Math.hypot(tx - x, tz - z) < r)) continue;
      let road = 9;
      for (const q of roads) road = Math.min(road, Math.hypot(q.x - site.x - x, q.z - site.z - z) - q.radius);
      road > 0.75 && all.push([x, z, Math.abs(road - 1.4) + Math.abs(d - 7) * 0.35 + (z < -3 ? 1.1 : 0)]);
    }
    all.sort((a, b) => a[2] - b[2]);
    for (const p of all) if (out.length < 9 && !out.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 2.35)) out.push(p);
    return out;
  }
  var wrTrade = {
    food: ["fieldRows", "grainRicks", "granary", "fieldRows"], wood: ["logs", "planks", "masonryShelter", "logs"],
    stone: ["cutBlocks", "stoneTable", "masonryShelter", "cutBlocks"], gold: ["oreBin", "assayHearth", "depot", "oreBin"],
  };
  function wrYards(site, lv, spots, style) {
    const trade = wrTrade[site.resource], list = lv > 2 ? ["stall", trade[0], "laundry", "stall", trade[1], "cart", "garden", trade[2], "stall"] : lv > 1 ? ["stall", trade[0], "laundry", "cart", trade[1]] : ["cart"];
    return list.slice(0, spots.length).map((name, k) => [name, spots[k][0], spots[k][1], name === "stall" || name === "laundry" ? 0.24 * Math.sin(k * 2.1) : 0.5 * Math.sin(k * 2.7 + site.x), name === "stall" ? 1.35 : name === "fieldRows" || name === "garden" ? 1.25 : 1.15]);
  }
  // Yards make way for real buildings: one digit per spot, 0 when something stands there.
  function wrClear(g, site, rec) {
    rec.spots ??= wrSpots(g, site);
    return rec.spots.map(([x, z]) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const o = g.nav.occ[Le(site.x + x + i, site.z + z + j)]; if (o && (o.type === "building" || o.type === "lot") && (o.type === "lot" || g.seen(o))) return 0; } return 1; }).join("");
  }
  function wrTownArt(view, g, site, w, rec, time) {
    const W = view.wr, colour = Ui[site.owner] || pu, tone = wrHex(colour), style = wrStyleOf[g.options.map] || "temperate", group = new zn(), realm = wrHouseOf[g.options.map] || "vale";
    rec.group?.removeFromParent(), rec.group = group, rec.houses = [], rec.cloths = [], rec.smoke = [];
    for (let k = 0; k < w.lots.length; k += 3) {
      const i = k / 3, stands = i < w.ok, turn = 0.16 * Math.sin(i * 2.3 + site.x);
      let m;
      if (stands) {
        m = Zl("house", realm, w.lv, colour, w.lots[k + 2]);
        const s = 1.86 / Math.max(2, (Me.house.size || 3));
        m.scale.setScalar(s), m.traverse((o) => { o.isMesh && (o.castShadow = o.receiveShadow = true); });
        w.lv > 1 && i % 2 === 0 && rec.smoke.push(...(m.userData.smoke || []).slice(0, 1).map(([x, y, z]) => [w.lots[k] + (x * Math.cos(turn) + z * Math.sin(turn)) * s, y * s, w.lots[k + 1] + (z * Math.cos(turn) - x * Math.sin(turn)) * s]));
      } else m = wrMesh(W, "ruin", wrRuinArt);
      m.position.set(site.x + w.lots[k], 0.012, site.z + w.lots[k + 1]), m.rotation.y = turn + (stands ? 0 : i * 1.3), m.userData.entity = site.id, group.add(m), rec.houses.push({ m, stands, s: m.scale.y });
    }
    const spots = rec.spots, yards = wrYards(site, w.lv, spots, style);
    if (yards.length) {
      const key = ["yards", g.options.seed, g.options.map, site.id, w.lv, roadW, rec.clear].join("/"), m = wrMesh(W, key, (p) => { for (const [k, [name, x, z, turn, s]] of yards.entries()) rec.clear[k] !== "0" && p.append(CVTownKit.asset(name, style), x, 0, z, turn, s); });
      W.own.add(key), m.position.set(site.x, 0.016, site.z), group.add(m);
    }
    if (site.owner >= 0) {
      const front = Hs(site), poles = w.lv > 2 ? [[-2.1, 0.7], [2.1, 0.7], [-2.5, 3.2], [2.5, 3.2]] : w.lv > 1 ? [[-2.1, 0.7], [2.1, 0.7]] : [];
      for (const [k, [x, z]] of poles.entries()) {
        const px = front.x + x, pz = front.z + z;
        if (!gi(px, pz, g.height) || g.grid[Le(px, pz)]) continue;
        const pole = wrMesh(W, "pole", wrPoleArt), cloth = wrMesh(W, "cloth/" + colour, wrClothArt(tone));
        pole.position.set(px, 0.012, pz), cloth.position.set(px, 1.94, pz + 0.03), cloth.userData.k = k * 1.7 + site.x, group.add(pole, cloth), rec.cloths.push(cloth);
      }
      if (w.lv > 2 && rec.cloths.length === 4) for (const [k, z, span] of [[0, 0.7, 4.2], [2, 3.2, 5]]) {
        const line = wrMesh(W, "bunting/" + colour + span, wrBuntingArt(tone, span), false);
        line.position.set(front.x, 0, front.z + z), line.userData.k = k, line.userData.soft = true, group.add(line), rec.cloths.push(line);
      }
    }
    W.group.add(group);
  }

  // ----- Folk -----
  // A few townspeople walk between doors, stalls and the square. They are scenery: nobody can select or hurt them, and they hide when it gets loud.
  function wrFolk(view, g, site, w, rec, time, dt) {
    const quiet = !(site.contested || site.progress > 0) && site.fort, want = !quiet ? 0 : w.block > g.time ? 1 : [2, 4, 6][w.lv - 1], list = rec.folk ??= [], front = Hs(site);
    const places = rec.places ??= [[front.x, front.z + 0.6], [front.x - 1.4, front.z + 2.2], [front.x + 1.5, front.z + 1.7], ...site.lots.map((l) => [l.x + (front.x - l.x) * 0.3, l.z + 1.9]), ...rec.spots.slice(0, 6).map(([x, z]) => [site.x + x * 0.94, site.z + z + 1.05])].filter(([x, z]) => gi(x, z, g.height) && !g.grid[Le(x, z)]);
    if (places.length < 3) return;
    for (const lot of rec.houses) lot.stands && !lot.door && (lot.door = [lot.m.position.x, lot.m.position.z + 1.35]);
    while (list.length < want) {
      const k = list.length, h = wrHash(-site.id, k * 7 + 3), at = places[h % places.length];
      list.push({ k, h, x: at[0], z: at[1], tx: at[0], tz: at[1], wait: (h >>> 4) % 50 / 10, step: 0, walk: 0, angle: 0, size: rec.met ? 0 : 1 });
    }
    rec.met = true;
    for (const f of list) {
      const out = f.k < want;
      f.size = Math.max(0, Math.min(1, f.size + (out ? dt : -dt) * 2.5));
      if (f.size <= 0) continue;
      const dx = f.tx - f.x, dz = f.tz - f.z, d = Math.hypot(dx, dz), pace = (0.72 + (f.h >>> 9) % 30 / 100) * (out ? 1 : 2);
      let going = false;
      if (d > 0.06) {
        const s = Math.min(d, pace * dt), nx = f.x + dx / d * s, nz = f.z + dz / d * s, cell = g.nav.occ[Le(nx, nz)];
        if (cell && cell.type !== "lot" || g.grid[Le(nx, nz)]) f.tx = f.x, f.tz = f.z;
        else f.x = nx, f.z = nz, f.walk += s, going = s > 0;
        f.angle += Math.atan2(Math.sin(Math.atan2(dx, dz) - f.angle), Math.cos(Math.atan2(dx, dz) - f.angle)) * (1 - Math.exp(-dt * 7));
      } else if ((f.wait -= dt) <= 0) {
        const doors = rec.houses.filter((o) => o.door).map((o) => o.door), all = places.concat(doors), h = wrHash(f.h, ++f.step), aim = all[h % all.length], clear = (a, b) => {
          const n = Math.ceil(Math.hypot(b[0] - a.x, b[1] - a.z) / 0.5);
          for (let i = 1; i < n; i++) { const x = a.x + (b[0] - a.x) * i / n, z = a.z + (b[1] - a.z) * i / n; if (g.grid[Le(x, z)] || g.nav.occ[Le(x, z)]) return false; }
          return true;
        };
        clear(f, aim) ? (f.tx = aim[0], f.tz = aim[1], f.wait = 1.5 + (h >>> 7) % 60 / 10) : f.wait = 0.4;
      }
      f.model ??= (() => { const m = ya("villager", wrHouseOf[g.options.map] || "vale", wrWear[f.h % wrWear.length], 1 + f.h % 2, f.k % 4, 0, (f.h >>> 3) % 2 === 1); m.traverse((o) => { o.isMesh && (o.castShadow = o.receiveShadow = true); }); return m; })();
      f.model.position.set(f.x, 0.024, f.z), f.model.rotation.y = f.angle, f.model.scale.setScalar(0.94 * f.size);
      to(f.model, going ? "walk" : "idle", time + f.k * 1.3, f.walk);
      view.actors ? view.actors.draw(f.model, 0) : f.model.parent || view.scene.add(f.model);
      W_shade?.(f.x, f.z, 0.8 * f.size);
    }
  }
  var W_shade = null;

  // ----- Wagons -----
  function wrWagonRig(view, g, u) {
    const W = view.wr, colour = Ui[u.team], tone = wrHex(colour), big = u.wagon.n >= wrLoad[2], res = u.wagon.res, L = big ? 0.92 : 0.7, group = new zn(), wheels = [];
    group.add(wrMesh(W, ["wagon", res, colour, big].join("/"), wrWagonArt(res, tone, big)));
    for (const z of [-L * 0.62, L * 0.62]) for (const x of [-0.46, 0.46]) { const m = wrMesh(W, "wheel", wrWheelArt); m.position.set(x, 0.27, z), group.add(m), wheels.push(m); }
    W.group.add(group);
    const horse = () => { const m = ya("rider", g.teams[u.team].faction, colour); m.traverse((o) => { o.name === "body" && (o.visible = false), o.isMesh && (o.castShadow = o.receiveShadow = true); }); return m; };
    const driver = ya("villager", g.teams[u.team].faction, colour, 2, u.id % 4, 0, false);
    driver.traverse((o) => { o.isMesh && (o.castShadow = o.receiveShadow = true); });
    return { group, wheels, L, big, horses: big ? [horse(), horse()] : [horse()], driver, yaw: u.angle, lead: u.angle, walk: 0, x: u.x, z: u.z };
  }
  function wrWagonDraw(view, g, u, r, time, dt, alpha, spark) {
    const x = u.px + (u.x - u.px) * alpha, z = u.pz + (u.z - u.pz) * alpha, moved = Math.hypot(x - r.x, z - r.z), swing = (from, to, k) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * (1 - Math.exp(-dt * k));
    moved > 3 ? (r.yaw = r.lead = u.angle) : (r.lead = swing(r.lead, u.angle, 5), r.yaw = swing(r.yaw, r.lead, 2.6)), r.x = x, r.z = z, moved < 3 && (r.walk += moved);
    const going = u.action === "walk" && dt > 0, wet = view.land.water && Fa(x, z, g.height) ? 0.16 : 0, bump = going ? 0.012 * Math.sin(r.walk * 9) : 0;
    r.group.position.set(x, 0.02 + wet, z), r.group.rotation.set(bump * 0.6, r.yaw, bump);
    for (const w of r.wheels) w.rotation.x = r.walk / 0.27;
    for (const [k, h] of r.horses.entries()) {
      const side = r.big ? k ? 0.31 : -0.31 : 0, ahead = r.L + 0.72, hx = x + Math.sin(r.yaw) * r.L * 0.8 + Math.sin(r.lead) * (ahead - r.L * 0.8) + Math.cos(r.lead) * side, hz = z + Math.cos(r.yaw) * r.L * 0.8 + Math.cos(r.lead) * (ahead - r.L * 0.8) - Math.sin(r.lead) * side;
      h.position.set(hx, 0.024 + wet, hz), h.rotation.y = r.lead, to(h, going ? "walk" : "idle", time + k * 0.7 + u.id, r.walk + k * 0.37), view.actors ? view.actors.draw(h, 1 + u.team) : h.parent || view.scene.add(h), W_shade?.(hx, hz, 1.15);
    }
    r.driver.position.set(x + Math.sin(r.yaw) * (r.L - 0.17), 0.36 + wet, z + Math.cos(r.yaw) * (r.L - 0.17)), r.driver.rotation.y = r.yaw, r.driver.scale.setScalar(0.86);
    to(r.driver, "idle", time + u.id, 0), view.actors ? view.actors.draw(r.driver, 1 + u.team) : r.driver.parent || view.scene.add(r.driver);
    W_shade?.(x, z, r.big ? 2.5 : 2);
    if (going && view.quality && (r.dust = (r.dust || 0) + moved) > 0.7 && view.effects.length < 240) {
      r.dust = 0;
      for (const s of [-0.42, 0.42]) view.effects.push({ x: x - Math.sin(r.yaw) * r.L + Math.cos(r.yaw) * s, z: z - Math.cos(r.yaw) * r.L - Math.sin(r.yaw) * s, y: 0.05, dx: -Math.sin(r.yaw) * 0.25, dz: -Math.cos(r.yaw) * 0.25, dust: 0.5, elapsed: 0, length: 0.6, c: g.options.map === "fjord" ? 14409950 : g.options.map === "oasis" ? 14990730 : 12164991 });
    }
  }
  function wrWreckRig(view, g, l) {
    const W = view.wr, group = new zn(), res = l.res, body = wrMesh(W, "wreck/" + res, wrWagonArt(res, 0x6d5a45, false, true)), wheel = wrMesh(W, "wheel", wrWheelArt), other = wrMesh(W, "wheel", wrWheelArt), spill = wrMesh(W, "spill/" + res, (p) => p.append(CVTownKit.asset({ food: "grainSacks", wood: "logs", stone: "cutBlocks", gold: "crate" }[res], "temperate"), 0, 0, 0, 0.4, res === "gold" ? 1.2 : 0.8));
    body.rotation.set(0.05, 0, 0.47), body.position.set(-0.05, -0.02, 0), wheel.rotation.z = Math.PI / 2 - 0.12, wheel.position.set(0.95, 0.05, 0.6), other.rotation.set(0.6, 0.3, 0.3), other.position.set(0.5, 0.2, -0.45), spill.position.set(-0.95, 0.01, -0.25);
    group.add(body, wheel, other, spill), group.position.set(l.x, 0.014, l.z), group.rotation.y = wrHash(l.x * 10 | 0, l.at) % 628 / 100, W.group.add(group);
    return group;
  }

  // ----- Every frame -----
  function wrDraw(view, app, time, dt, alpha, shade, smoke, spark) {
    const g = view.game, S = g.war?.war;
    if (!S || !g.wr || g.trial) return;
    let W = view.wr;
    if (!W || W.scene !== view.scene) {
      if (W) for (const k of W.own) wrGeoms.get(k)?.dispose(), wrGeoms.delete(k);
      W = view.wr = { scene: view.scene, group: new zn(), towns: new Map(), wagons: new Map(), wrecks: new Map(), own: new Set(), mat: view.land.tint(new Qc({ vertexColors: true, roughness: 0.94, side: pn })) }, view.scene.add(W.group);
    }
    W_shade = shade, dt = Math.min(dt, 0.1);
    for (const [i, site] of g.sites.entries()) {
      let rec = W.towns.get(i);
      const near = view.inFrame(site, 15) && g.explored[Le(site.x, site.z)];
      if (!near) { rec?.group && (rec.group.visible = false); continue; }
      // Under the fog the town keeps the look the player last saw.
      const live = !!g.visible[Le(site.x, site.z)] || site.owner === 0, first = !rec, was = live ? null : wrKnown(g, site), w = live ? S.t[i] : { ...S.t[i], lv: was.lv || 1, ok: was.ok };
      rec || W.towns.set(i, rec = { spots: null, folk: [], ok: w.ok, lv: w.lv, seen: null });
      rec.version !== g.version && (rec.version = g.version, rec.clear = wrClear(g, site, rec));
      const key = [site.owner, w.lv, w.ok, w.lots.length, rec.clear].join("/");
      if (rec.key !== key && (live || first)) {
        const from = first ? w.ok : rec.ok, grew = !first && w.lv > rec.lv;
        wrTownArt(view, g, site, w, rec, time), rec.key = key;
        for (const [k, h] of rec.houses.entries()) !first && h.stands && (k >= from || grew) && (h.born = time);
        grew && (rec.feast = time), rec.ok = w.ok, rec.lv = w.lv;
      }
      if (!rec.group) continue;
      rec.group.visible = true;
      for (const h of rec.houses) {
        shade(h.m.position.x, h.m.position.z, h.stands ? 3 : 2.3);
        if (h.born != null) {
          const a = (time - h.born) / 2.2;
          h.m.scale.y = h.s * (a >= 1 || a < 0 ? 1 : 0.12 + 0.88 * (1 - (1 - a) ** 3));
          if (a >= 0 && a < 1) for (let k = 0; k < 4; k++) { const p = (a * 2.4 + k / 4) % 1, q = k * 1.6 + h.m.position.x; smoke(h.m.position.x + Math.cos(q) * (0.9 + p * 0.5), 0.12 + p * 0.5, h.m.position.z + Math.sin(q) * (0.9 + p * 0.5), 0.55 * (1 - p) + 0.12, 0xb9a88c); }
          else h.born = null, h.m.scale.y = h.s;
        }
      }
      if (rec.feast != null) {
        const a = time - rec.feast;
        if (a < 0 || a > 3) rec.feast = null;
        else for (let k = 0; k < 16; k++) { const p = (a * 0.7 + k * 0.137) % 1, q = k * 2.4; spark(site.x + Math.cos(q) * (2.4 + 3.2 * p), 2.4 + 3.4 * p - 3.6 * p * p, site.z + Math.sin(q) * (2.4 + 3.2 * p), 0.075 * (1 - p), k % 3 ? 0xffd77a : 0xfff3cf, 1.2); }
      }
      for (const c of rec.cloths) c.userData.soft ? c.rotation.x = 0.1 * Math.sin(time * 1.5 + c.userData.k) : (c.rotation.x = 0.1 + 0.11 * Math.sin(time * 1.9 + c.userData.k) + 0.04 * Math.sin(time * 5.1 + c.userData.k), c.rotation.y = 0.09 * Math.sin(time * 1.1 + c.userData.k));
      if (view.quality) for (const [k, [x, y, z]] of rec.smoke.entries()) for (let p = 0; p < 4; p++) { const a = (p / 4 + time * 0.17 + k * 0.31) % 1; smoke(site.x + x + a * a * 0.9, y + a * 1.15, site.z + z + 0.18 * a, 0.2 + 0.24 * Math.sin(a * Math.PI) - 0.12 * a, 0xd9d6cc); }
      const burnt = g.time - w.burn;
      if (w.burn && burnt >= 0 && burnt < 70 && live) for (const [k, h] of rec.houses.entries()) if (!h.stands) {
        const heat = Math.max(0, 1 - burnt / 32), x = h.m.position.x, z = h.m.position.z;
        for (let f = 0; f < 2; f++) {
          // Two hearths of fire per house, each a tight tongue of flame under one leaning column of smoke.
          const fx = x + (f ? 0.42 : -0.36), fz = z + (f ? 0.2 : -0.3), size = (f ? 0.62 : 0.86) * (0.35 + 0.65 * heat);
          if (heat > 0) for (let p = 0; p < 9; p++) {
            const b = (time * (p % 2 ? 1.05 : 1.5) + p / 9 + k * 0.37 + f * 0.2) % 1, q = time * 3.7 + p * 2.4 + k;
            spark(fx + (0.17 * Math.cos(q) + b * b * 0.12) * size, 0.14 + b * 1.25 * size, fz + 0.16 * Math.sin(q) * size, size * (1 - b) * 0.2, b < 0.28 ? 0xffdca3 : b < 0.55 ? 0xff9b3c : 0xe85a2c, 2.1);
          }
          for (let p = 0; p < 6; p++) {
            const a = (time * 0.36 + p / 6 + k * 0.21 + f * 0.4) % 1;
            smoke(fx + a * a * 1.7 + 0.12 * Math.cos(time + p * 2), 0.5 + a * 3, fz + 0.4 * a, (0.7 + 1.7 * Math.sin(a * Math.PI) - 0.6 * a) * (0.45 + 0.55 * heat), a < 0.24 ? 0x3b322c : a < 0.6 ? 0x7d736a : 0xa79d92);
          }
        }
      }
      live && view.quality && view.heightPx > 15 && view.inFrame(site, 9) && rec.spots && wrFolk(view, g, site, w, rec, time, dt);
    }
    const alive = new Set();
    for (const u of g.units) {
      if (!u.wagon || u.hp <= 0) continue;
      let r = W.wagons.get(u.id);
      alive.add(u.id);
      if (!g.seen(u) || !view.inFrame(u, 4)) { r && (r.group.visible = false, r.x = u.x, r.z = u.z, r.yaw = r.lead = u.angle); continue; }
      r || W.wagons.set(u.id, r = wrWagonRig(view, g, u)), r.group.visible = true, wrWagonDraw(view, g, u, r, time, dt, alpha, spark);
    }
    for (const [id, r] of W.wagons) alive.has(id) || (r.group.removeFromParent(), W.wagons.delete(id));
    for (const l of S.loss) {
      const key = l.at + "/" + l.x, age = g.time - l.at;
      let r = W.wrecks.get(key);
      if (age > 150 || !g.visible[Le(l.x, l.z)] || !view.inFrame(l, 3)) { r && (r.visible = false); continue; }
      r || W.wrecks.set(key, r = wrWreckRig(view, g, l)), r.visible = true, r.position.y = 0.014 - Math.max(0, age - 140) * 0.09, shade(l.x, l.z, 2);
      if (age < 26) for (let p = 0; p < 5; p++) { const a = (time * 0.45 + p / 5) % 1; smoke(l.x + a * a * 0.9, 0.3 + a * 1.9, l.z + 0.2 * a, (0.4 + 0.9 * Math.sin(a * Math.PI)) * (1 - age / 32), a < 0.3 ? 0x4a4039 : 0x91877c); }
    }
    for (const [key, r] of W.wrecks) S.loss.some((l) => l.at + "/" + l.x === key) || (r.removeFromParent(), W.wrecks.delete(key));
  }

  // ----- Marks over the picture: words only for the wagon that is picked, pointed at or raided. Its line and road lie on the ground -----
  function wrClock(s) {
    return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  }
  function wrGround(view, app) {
    const g = view.game;
    if (!g.war?.war || !g.wr || g.trial || !app.selected) return;
    for (const u of g.units) {
      if (!u.wagon || u.hp <= 0 || !g.seen(u)) continue;
      const on = qtV.picked.has(u.id), over = qtV.over === u.id;
      if (!on && !over || !view.inFrame(u, 2)) continue;
      const foe = g.hostile(0, u.team), run = !foe && g.wr.runs.get(u);
      qtPut(0, u.x, 0.05, u.z, 0.8, 1.35, u.angle, 1.5, qtSide(g, u.team), on ? 0.85 : 0.65);
      if (run) qtTrail([u, ...run.p.slice(run.i)], "own", on ? 0.6 : 0.4, 1.6);
    }
  }
  function wrOverlay(view, app, ctx) {
    const g = view.game, S = g.war?.war;
    if (!S || !g.wr || g.trial || !app.selected || tmFar(view)) return;
    for (const u of g.units) {
      if (!u.wagon || u.hp <= 0 || !g.seen(u) || !view.inFrame(u, 2)) continue;
      const on = qtV.picked.has(u.id) || qtV.over === u.id, foe = g.hostile(0, u.team), hurt = g.time - u.hit < 5 && !foe;
      if (!on && !hurt) continue;
      const p = view.project(u, 1.55);
      u.hp < u.max && qtBar(ctx, p.x, p.y, 34, 3, u.hp / u.max, qtLife(g, u.team, u.hp / u.max), 0.95), ctx.globalAlpha = 1;
      on && qtWord(ctx, u.wagon.n + " " + u.wagon.res + (foe ? ", raid it for half" : ""), p.x, p.y - 12, { size: 12 });
    }
  }

  // ----- Words for the cards -----
  function wrHungryLine(units) {
    const far = Math.max(0, ...units.map((u) => u.team === 0 && u.hungry || 0));
    return far >= 120 ? "No supply \xB7 Attacks \u221220%" : far >= 45 ? "Cut off \xB7 Attacks \u221210%" : far > 8 ? "Out of supply \xB7 " + Math.ceil(45 - far) + "s left" : "";
  }
  function wrRankName(g, site) {
    const lv = wrState(g, site) ? wrKnown(g, site).lv : 0;
    return lv ? wrRank[lv - 1] : "Town";
  }
  function wrShownBeds(g, site) {
    const k = wrKnown(g, site);
    return lcTownBeds(g, site) - (k.live ? 0 : wrBedStep * (wrState(g, site).lv - Math.max(1, k.lv)));
  }
  function wrWagonOf(g, site) {
    const i = -1 - site.id;
    return g.units.find((u) => u.wagon?.s === i && u.hp > 0 && u.team === site.owner);
  }
  function wrWagonWords(g, site, w) {
    if (w.lv < 2) return "Boroughs send wagons";
    const u = wrWagonOf(g, site);
    if (u) return u.wagon.n + " " + u.wagon.res + " on the road";
    if (wrHalt(g, site, w)) return "No wagons for now";
    return w.idle === "danger" ? "Wagon waits: riders on the road" : w.idle === "road" ? "No open road to a Hall" : "Next wagon in " + wrClock(Math.max(0, w.next - g.time));
  }
  // The card of a wagon in the selection panel: [title, status, buttons].
  function wrWagonCard(hud, u, tile) {
    const g = hud.g, w = u.wagon, site = w && g.sites[w.s];
    if (!site) return null;
    const foe = g.hostile(0, u.team);
    return [w.n >= wrLoad[2] ? "City wagon" : "Town wagon", w.n + " " + w.res + (foe ? " \xB7 Raid it for half" : " from " + site.name), (foe ? "" : tile("wrGo:" + site.id, "Its town", "Flag", "Show " + site.name)) + tile("focus", "Center", "Focus", "Center on the wagon") + tile("towns", "Towns", "Home", "All towns and their trade")];
  }
  function wrRowText(g, site) {
    const w = wrState(g, site);
    if (!w) return "";
    if (site.owner === 0) return w.lv > 1 ? wrWagonWords(g, site, w) + (wrHalt(g, site, w) ? " · " + wrHalt(g, site, w) : "") : wrHalt(g, site, w) || "Borough in " + wrClock(wrGrowTime[0] - w.grow);
    const k = wrKnown(g, site);
    if (!k.live) return k.at < 0 ? "Not scouted yet" : "Last seen " + wrClock(g.time - k.at) + " ago";
    return w.lv > 1 ? "Its wagons carry " + wrPerMinute(g, site, w) + " " + site.resource + " a minute" : "";
  }

  // ----- The town card and the question after a capture -----
  var wrStyle = `
#wrCard{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--tray) + var(--gap) + 9px);width:min(748px,calc(100% - 2*clamp(168px,14.6vw,240px) - var(--gap)*4));display:grid;grid-template-columns:178px 1fr 196px;gap:0;padding:0;overflow:hidden;font-size:12px;line-height:1.38;animation:wrIn .16s ease-out}
@keyframes wrIn{from{opacity:0;margin-bottom:-8px}}
#wrCard>div{padding:11px 14px;min-width:0}
#wrCard>div+div{border-left:1px solid #d3b67b2e}
#wrCard h4{margin:0;font:620 15px var(--serif);letter-spacing:.4px;color:var(--pale);display:flex;align-items:center;gap:8px}
#wrCard .roofs{display:flex;gap:3px}
#wrCard .roofs svg{width:15px;height:15px;fill:#2b3d43;stroke:#6b7a78;stroke-width:1.4}
#wrCard .roofs svg.on{fill:#f0c26b;stroke:#6d4c18}
#wrCard .bar{margin:9px 0 6px}
#wrCard small{color:var(--muted);font-size:11.5px;display:block}
#wrCard small.stop{color:#ffc58f}
#wrCard q{display:block;quotes:"\\201C" "\\201D";font-size:13px;font-style:italic;color:#f7ecd2;margin-bottom:4px}
#wrCard .who{color:var(--gold);font-weight:600;font-size:11.5px}
#wrCard .past{margin-top:7px;color:var(--muted);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#wrCard .past b{color:#d9cba6;font-weight:600}
#wrCard .pay{display:flex;align-items:center;gap:6px;margin-bottom:3px;white-space:nowrap}
#wrCard .pay img{width:17px;height:17px}
#wrCard .pay b{color:#f4e6c4;font-weight:650}
#wrCard .pay span{color:var(--muted)}
#wrCard .pay svg{color:var(--gold);flex-shrink:0}
#wrCard.asks{grid-template-columns:178px 1fr}
.wrChoice{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:7px}
.wrChoice button{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:0;white-space:normal;min-width:0;height:auto;text-align:left;padding:7px 11px;border:1px solid #cfa86677;border-radius:6px;background:linear-gradient(#26383f,#1b2a31);line-height:1.32;font-size:11.5px;color:var(--muted)}
.wrChoice button b{display:block;color:var(--pale);font-size:13px;font-weight:650}
.wrChoice button.hard b{color:#ffc4ab}
.wrChoice button.hard{border-color:#d9785c88;background:linear-gradient(#3d2a28,#2a2022)}
.wrChoice button:hover{border-color:var(--gold);filter:brightness(1.12)}
.wrFuse{height:2px;margin-top:8px;background:#ffffff14;border-radius:2px;overflow:hidden}
.wrFuse i{display:block;height:100%;background:var(--gold);transform-origin:left;animation:wrFuse linear forwards}
@keyframes wrFuse{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.wrHalt .wrFuse i{animation-play-state:paused}
#wrAsk{position:absolute;left:0;top:0;width:352px;padding:10px 12px 11px;font-size:12px;z-index:3;will-change:transform}
#wrAsk>b{font:620 13.5px var(--serif);letter-spacing:.3px}
#wrAsk>small{color:var(--muted);margin-left:7px}
@media (max-width:1100px){#wrCard{grid-template-columns:150px 1fr}#wrCard>div:nth-child(3){display:none}}
@media (max-width:695px),(max-height:640px){#wrCard:not(.asks){display:none}}`;
  var wrRoof = `<svg viewBox="0 0 24 24"><path d="M12 2.2L22.4 11.2H19.2V21.8H4.8V11.2H1.6Z"/></svg>`;
  function wrTownOf(g, id) {
    const e = g.get(id);
    return e?.type === "site" ? e : e?.site ? g.get(e.site) : null;
  }
  function wrChoiceHtml(g, site, w) {
    const s = wrSpoils(site, w.ask.lv), left = Math.max(0, w.ask.until - g.time), goods = site.resource === "gold" ? "+" + (s.goods + s.gold) + " gold" : "+" + s.goods + " " + site.resource + ", +" + s.gold + " gold";
    return `<div class="wrChoice"><button data-act="wrSpare:${site.id}"><b>Spare the town</b>Keep it a ${wrRank[w.lv - 1]}. It goes on growing.</button><button class="hard" data-act="wrSack:${site.id}"><b>Sack it · ${goods}</b>Burns to a Hamlet. Other towns resist you for 5 min.</button></div><div class="wrFuse"><i style="animation-duration:${wrAskTime}s;animation-delay:${(left - wrAskTime).toFixed(1)}s"></i></div>`;
  }
  function wrCardHtml(g, site) {
    const w = wrState(g, site), t = wrTown(g, site), mine = site.owner >= 0 && g.friendly(0, site.owner), roofs = [1, 2, 3].map((k) => wrRoof.replace("<svg", `<svg class="${k <= t.level ? "on" : ""}"`)).join(""), warm = t.halt && site.owner >= 0;
    const grow = !t.live || !t.own ? `<small style="margin-top:9px">${t.live ? "In sight now" : t.seen < 0 ? "No scout has seen it yet" : "Last seen " + wrClock(g.time - t.seen) + " ago"}</small>` : !t.grow ? `<div class="bar gold"><i style="width:100%"></i></div><small>${warm ? "" : "As big as towns get here"}</small>` : `<div class="bar gold"><i style="width:${Math.round(100 * t.grow.now / t.grow.need)}%"></i></div>` + (warm ? "" : `<small>${site.owner < 0 ? "Hold it to help it grow" : t.grow.next + " in " + wrClock(t.grow.need - t.grow.now)}</small>`);
    const first = `<div><h4>${t.name}<span class="roofs">${roofs}</span></h4>${grow}${warm ? `<small class="stop">${t.halt}</small>` : ""}</div>`;
    if (w.ask && site.owner === 0) return first + `<div><b>${site.name} is yours.</b> What becomes of it?${wrChoiceHtml(g, site, w)}</div>`;
    const past = t.history.slice(-2).reverse().map((h) => `<b>${wrClock(h.at)}</b> ${h.text}`).join(" &nbsp;·&nbsp; ") || (t.live ? "No banner has flown here yet" : "");
    const middle = `<div>${site.owner < 0 || mine ? `<q>${t.reeve.line}</q><span class="who">Reeve ${t.reeve.name}</span>` : `<span class="who">Under ${$t(g.teams[site.owner])}</span><div>${t.level > 1 ? "Take it and it drops to " + (t.level > 2 ? "a Borough" : "a Hamlet") : t.level ? "Take it and it will grow under your banner" : "Send a scout to learn how big it is"}${t.level > 1 ? ". You then spare it or sack it for " + (site.resource === "gold" ? t.spoils.goods + t.spoils.gold + " gold" : t.spoils.goods + " " + site.resource + " and " + t.spoils.gold + " gold") : ""}.</div>`}<div class="past">${past}</div></div>`;
    const pay = `<div><div class="pay">${Ir(site.resource, 17)}<b>+${lcTownIncome(g, site)}</b><span>a minute</span></div>${t.level > 1 ? `<div class="pay">${De("Truck", 16)}<b>+${t.income.wagon}</b><span>a minute by wagon</span></div>` : ""}<div class="pay">${De("Home", 15)}<b>+${wrShownBeds(g, site)}</b><span>population</span></div>${site.owner === 0 ? `<small>${wrWagonWords(g, site, w)}</small>` : ""}</div>`;
    return first + middle + pay;
  }
  function wrHud(hud) {
    const app = hud.app, g = app.game, card = Bt("wrCard");
    if (!card) return;
    const site = g.war?.war && !g.trial && app.selected.length === 1 && !app.mode && !app.preview && !hud.modal ? wrTownOf(g, app.selected[0]) : null, busy = !!Bt("prompt").childElementCount && !Bt("prompt").classList.contains("above");
    card.hidden = !site || busy;
    app.wrShown = card.hidden ? null : site.id;
    if (!card.hidden) card.classList.toggle("asks", !!wrState(g, site).ask && site.owner === 0), Yi("wrCard", wrCardHtml(g, site));
    // Your own forts carry a strip of garrison controls over the panel. The card sits above it, never on it.
    if (!card.hidden) {
      const strip = Bt("selection").querySelector(".ranks"), low = strip?.offsetHeight ? Math.round((Bt("hud").getBoundingClientRect().bottom - strip.getBoundingClientRect().top) / huZoom() + 8) + "px" : "";
      card.style.bottom !== low && (card.style.bottom = low);
    }
    Bt("hud").classList.toggle("wrHalt", !!(app.paused || app.frozen));
  }
  // Right after a capture the question also floats beside the town. No answer spares the town.
  function wrFrame(app) {
    const box = Bt("wrAsk"), g = app.game, v = app.view;
    if (!box) return;
    let site = null;
    if (g.war?.war && !g.trial && g.winner === null && !app.hud.modal) for (const [i, w] of g.war.war.t.entries()) if (w.ask && w.ask.until > g.time && g.sites[i].owner === 0 && app.wrShown !== g.sites[i].id && v.inFrame(g.sites[i], 0)) { site = g.sites[i]; break; }
    if (!site) return void (box.hidden || (box.hidden = true, box._html = ""));
    const w = wrState(g, site), html = `<b>${site.name} is yours</b><small>Taken as a ${wrRank[w.ask.lv - 1]}</small>`;
    if (box._key !== site.id + "/" + w.ask.until || !box._html) box._key = site.id + "/" + w.ask.until, box._html = html, box.innerHTML = html + wrChoiceHtml(g, site, w);
    box.hidden = false;
    const z = huZoom(), p = v.project(site, 0), x = Math.max(12, Math.min(v.width / z - 364, p.x / z - 176)), y = Math.max(150, Math.min(v.height / z - 320, (p.y + v.heightPx * 3.4) / z));
    box.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
  }

  // ----- Map symbols -----
  function wrIcons(g, add) {
    const W = g.war?.war;
    if (!W || g.trial) return;
    // Towns, forts and camps have their plates from the strategic map itself (05t-theatre.js); only what moves is added here.
    for (const u of g.units) u.wagon && u.hp > 0 && (g.friendly(0, u.team) || g.seen(u)) && add({ x: u.x, z: u.z, glyph: "wagon", team: u.team, size: 13, pulse: g.time - u.hit < 5, priority: 2 });
  }
  function wrLines(g, add) {
    const map = g.wr?.sup[g.me.alliance];
    if (!map || g.trial) return;
    const roots = map.d.filter((d) => d.root), fed = map.d.filter((d) => d.on);
    for (const d of map.d) {
      if (d.root) continue;
      const alpha = d.on ? 0.85 : 0.22;
      if (d.kind === "town") {
        const site = g.get(g.get(d.id)?.site), road = site && site.owner >= 0 && wrTownRoad(g, site);
        if (road) { add({ points: [{ x: site.x, z: site.z }, ...road.filter((_, k) => k % 2 === 0), { x: g.teams[site.owner].home.x, z: g.teams[site.owner].home.z }], team: d.team, kind: "supply", alpha }); continue; }
      }
      const near = (fed.length > 1 ? fed : roots).filter((o) => o !== d).reduce((a, o) => !a || $(o, d) < $(a, d) ? o : a, null);
      near && add({ points: [{ x: d.x, z: d.z }, { x: near.x, z: near.z }], team: d.team, kind: "supply", alpha });
    }
  }
  function wrMini(hud, ctx, r) {
    const g = hud.g, W = g.war?.war;
    if (!W || g.trial) return;
    ctx.save();
    for (const u of g.units) if (u.wagon && u.hp > 0 && (g.friendly(0, u.team) || g.seen(u))) ctx.fillStyle = "#0a161c", ctx.fillRect(u.x * r - 4.5, u.z * r - 4.5, 9, 9), ctx.fillStyle = g.friendly(0, u.team) ? "#ffdc8f" : "#ff9a80", ctx.fillRect(u.x * r - 3, u.z * r - 3, 6, 6);
    for (const l of W.loss) if (g.friendly(0, l.team) && g.time - l.at < 45) {
      const x = l.x * r, z = l.z * r;
      for (const [c, w] of [["#0a161c", 6], ["#ff8468", 3]]) ctx.strokeStyle = c, ctx.lineWidth = w, ctx.beginPath(), ctx.moveTo(x - 6, z - 6), ctx.lineTo(x + 6, z + 6), ctx.moveTo(x + 6, z - 6), ctx.lineTo(x - 6, z + 6), ctx.stroke();
    }
    ctx.restore();
  }

  gwOn("warview", {
    install(app) {
      const s = document.createElement("style"), hud = Bt("hud");
      s.textContent = wrStyle, document.head.append(s);
      for (const id of ["wrCard", "wrAsk"]) { const d = document.createElement("section"); d.id = id, d.className = "panel", d.hidden = true, hud.append(d); }
    },
    loaded(app) {
      app.wrShown = null;
      for (const id of ["wrCard", "wrAsk"]) { const d = Bt(id); d && (d.hidden = true, d._html = ""); }
    },
    frame: wrFrame,
    hud(hud) {
      wrHud(hud);
    },
    scene: wrGround,
    overlay: wrOverlay,
    icons(view, app, add) {
      wrIcons(view.game, add);
    },
    lines(view, app, add) {
      wrLines(view.game, add);
    },
    minimap: wrMini,
    act(app, name, a) {
      const g = app.game;
      if (name !== "wrSack" && name !== "wrSpare" && name !== "wrGo") return;
      const site = g.get(+a);
      if (site?.type !== "site") return true;
      name === "wrGo" ? (app.selected = [site.id], app.view.focus(site)) : wrChoose(g, site, name === "wrSack" ? "sack" : "spare");
      return true;
    },
  });
