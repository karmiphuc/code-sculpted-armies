  // ===== The books =====
  // twBook("vale", { house(p, o) { ... }, hall(p, o) { ... } }) tells how a realm builds. p is the pen with every part of the kit,
  // o = { kind, age 1..4, v (0..2, three sorts of house), links (walls and gates: who stands beside), civic (keep of a chartered town), far, look }.
  // The front of a building looks along +z. A function that names a kind of the old builder replaces it; the rest keep their old shape in the new paint.
  // One book may borrow from another: twBooks.vale.farm(p, o). The book "any" (04tr-common.js) holds what all realms share; a realm may still draw its own.
  var twBooks = {}, twKeep = /* @__PURE__ */ new Map(), twNear = false, twSpare = 0;
  function twBook(realm, book) { return Object.assign(twBooks[realm] ??= {}, book); }
  // What a model is made from. Everything is drawn twice: far for play height, near for the eye. The near one waits until somebody looks closely.
  function twMake(kind, realm, age, v, links, civic, key, resource) {
    const book = (twBooks[realm]?.[kind] || twBooks.any?.[kind]);
    if (!book) return twAdopt(resource ? Dm(kind, realm, age, v, links, resource) : Dm(kind, realm, age, v, links, void 0, civic), realm, age, kind);
    const make = (far) => {
      const p = twPen(far, kind.length * 101 + v * 17 + age * 7 + links * 3 + 5), o = { kind, realm, age, v, links, civic, resource, far, look: twBooks[realm]?.look };
      p.realm = realm, p.liv = lvFor(kind, realm, age), book(p, o);
      const kids = p.kids, geo = [p.done(o)];
      p.kids = [];
      for (const k of kids) k.fn(p), geo.push(p.done({ shade: 0.6 }));
      return { geo, kids, smoke: p.smokes, braziers: p.braziers, height: p.height ?? geo[0].boundingBox.max.y };
    };
    const rec = { make, far: make(true), near: null }, g = new zn(), mat = twPaint("#2871c4");
    twKeep.set(key, rec);
    rec.far.geo.forEach((geo, i) => {
      const m = new ci(geo, mat), k = rec.far.kids[i - 1];
      k && (m.name = k.name, m.position.set(...k.at), m.rotation.set(k.tilt || 0, k.turn || 0, 0));
      m.castShadow = m.receiveShadow = true, m.userData = { tw: key, part: i }, g.add(m);
    });
    g.userData = { height: rec.far.height, smoke: rec.far.smoke, tw: 1 }, rec.far.braziers && (g.userData.braziers = true);
    return g;
  }
  function twNearly(rec) { if (!rec.near) { rec.near = rec.make(false); rec.near.geo.forEach((g, i) => g.userData.far = rec.far.geo[i]); } return rec.near; }
  function twWarm(kind, realm, age) { twRoom(48000, 24000); const g = twMake(kind, realm, age, 0, 0, false, "warm"), rec = twKeep.get("warm"); rec && (rec.make(false), twKeep.delete("warm")); for (const m of g.children) m.geometry.dispose(); }
  // Show a model as fine as the eye can use. part 0..1: how much of it is built.
  function twShow(model, near = twNear, part = 1, now = false) {
    for (const m of model.children) {
      const rec = m.userData.tw && twKeep.get(m.userData.tw);
      if (!rec) { part < 1 ? m.visible = part > 0.9 : m.name === "crown" && (m.visible = true); continue; }
      if (near && !rec.near) {
        if (!now && twSpare <= 0) { model.userData.near = null; if (m.geometry && !m.userData.cut === part >= 1) continue; }
        else { const t = performance.now(); twNearly(rec), twSpare -= performance.now() - t; }
      }
      const geo = (near && rec.near || rec.far).geo[m.userData.part];
      if (part >= 1) { m.geometry !== geo && (m.geometry = geo), m.userData.cut && (m.userData.cut = null), m.userData.part && (m.visible = m.name !== "grille" || (model.userData.lift ?? 0) < 1); continue; }
      if (m.userData.part) { m.visible = part > 0.93, m.geometry = geo; continue; }
      // A building site shows the courses that are laid so far
      let c = m.userData.cut;
      if (!c || c.of !== geo) { const n = new li(); for (const k in geo.attributes) n.setAttribute(k, geo.attributes[k]); n.setIndex(geo.index), n.boundingBox = geo.boundingBox, n.boundingSphere = geo.boundingSphere, n.userData = geo.userData, c = m.userData.cut = { of: geo, shell: n }; }
      c.shell.setDrawRange(0, 3 * wkCut(geo, 0.12 + (geo.boundingBox.max.y - 0.1) * part)), m.geometry = c.shell;
    }
  }
  // A building that is not done yet, and the moment it is
  function twSite(model, b) {
    const u = model.userData, part = b.done ? 1 : Math.floor(b.progress * 160) / 160;
    if (b.done ? !u.cut : u.cut === part + 1 && u.fine === twNear) return;
    u.cut = b.done ? 0 : part + 1, u.fine = twNear, b.done && (u.near = twNear), twShow(model, twNear, part);
  }
  // Clicks and the ride camera feel the plain shape
  function twRay(ray, hits) {
    const g = this.geometry, far = g.userData.far;
    far && (this.geometry = far), ci.prototype.raycast.call(this, ray, hits), this.geometry = g;
  }

  // ----- Old shapes in the new paint -----
  // The old builder and the Great Works give every corner a colour and nothing else. Stone, timber, straw and roof are guessed from it.
  var twRoofOf = {
    vale: [["thatch", 0xa58c5e], ["shingle", 0x83725e], ["slate", 0x757371], ["slate", 0x68696b]], fjord: [["turf", 0x5f6b3c], ["shingle", 0x6a5c4c], ["shingle", 0x5c5148], ["shingle", 0x4e4a47]],
    dune: [["thatch", 0xb39a68], ["mud", 0xc2a47a], ["tile", 0xb77a4e], ["glaze", 0x3e7f86]], jade: [["thatch", 0xa08a5c], ["tile", 0x6f716c], ["tile", 0x575c5a], ["glaze", 0x5d7a4a]],
    japan: [["thatch", 0x8f7c58], ["shingle", 0x6c5b49], ["tile", 0x53575b], ["tile", 0x44494f]], france: [["thatch", 0xa58c5e], ["tile", 0x9c5e42], ["slate", 0x5a6470], ["slate", 0x4c5866]],
    spain: [["thatch", 0xb39a62], ["tile", 0xb0683f], ["tile", 0xb86c42], ["tile", 0xb56440]], rome: [["thatch", 0xab9260], ["tile", 0xa85a3c], ["tile", 0xb1603f], ["tile", 0x9e5238]],
  };
  // What the gold trim of the Great Works is really made of
  var twTrimOf = { fjord: ["oak", 0x4d3a2a], jade: ["tile", 0x4f5a4c], japan: ["tile", 0x4c5054], dune: ["ashlar", 0xcdb88e], spain: ["ashlar", 0xc9b48a], rome: ["ashlar", 0xd2c7b0] };
  // say: 127 army colour, 90 roof, 40 glass, 50 lit glass, 20 gold (04x-works.js)
  function twSuit(r, g, b, say, nx, ny, nz, big, realm) {
    // colours come in as light; dyed corners carry the army's colour in the paint
    const hi = Math.max(r, g, b), lo = Math.min(r, g, b), sat = hi > 0 ? (hi - lo) / hi : 0, lum = 0.3 * r + 0.6 * g + 0.1 * b;
    if (say === 90) return { roof: 1 };
    if (say === 40) return { mat: "glass", hex: 0x35424a, glow: 0.35 };
    if (say === 50) return { mat: "glass", hex: 0x4a4a40, glow: 0.9 };
    if (say === 20) { const t = twTrimOf[realm] || ["ashlar", 0xcfc4ab]; return big ? { mat: t[0], hex: t[1] } : { mat: "gilt", hex: 0xa98338 }; }
    if (say === 10) return lum > 0.30 ? { mat: "ashlar", k: 0.82 } : { mat: "rubble", k: 0.95 };
    if (say === 30) return { mat: "ember", hex: 0x5a2a18, glow: 0.4 };
    if (say === 60 || say === 110) return { mat: "cloth", dye: say === 110 ? 1 : 0, k: 0.9 };
    const dyed = say > 100;
    if (dyed) return ny > 0.22 && ny < 0.94 && big ? { roof: 1 } : { mat: "board", dye: 0.9, k: 0.85 };
    if (r > 0.75 && g > 0.36 && g < 0.62 && b < 0.13) return { mat: "glass", hex: 0x3e4a50, glow: 0.3 }; // the old yellow window
    if (r > 0.66 && g > 0.30 && g < 0.72 && b < 0.10) return { mat: "gilt", k: 0.62 }; // gold trim
    if (sat > 0.45 && b > r * 1.3) return realm === "dune" || ny < 0.22 || ny > 0.94 ? { mat: "glaze", k: 0.62 } : { roof: 1 }; // blue domes and planks
    if (r > g * 2.2 && ny > 0.22 && ny < 0.94) return { roof: 1 }; // scarlet planks
    if (g > r * 1.08 && g > b * 1.15) return { mat: "turf" };
    if (lum < 0.012) return { mat: "plaster" };
    if (sat < 0.30) return lum > 0.52 ? { mat: "plaster", k: 0.80 } : lum > 0.30 ? { mat: "ashlar", k: 0.82 } : { mat: "rubble", k: 0.95 };
    if (r > g && g > b) return b / r > 0.45 && lum > 0.30 ? { mat: "ashlar", k: 0.80 } : r > 0.42 && g / r > 0.55 && lum > 0.26 ? { mat: ny > 0.3 && big ? "thatch" : "board", k: 0.8 } : g / r < 0.42 && r > 0.2 ? { mat: ny > 0.22 && ny < 0.94 ? "tile" : "brick", k: 0.8 } : { mat: "oak" };
    return { mat: "lacquer", k: 0.8 };
  }
  function twDress(geo, realm, age, scale = [1, 1, 1]) {
    const P = geo.attributes.position, C = geo.attributes.color.array, F = geo.attributes.flutter.array, n = P.count, idx = geo.index.array, pos = P.array;
    let N = geo.attributes.normal.array;
    for (let i = 0; i < n * 3; i += 3) if (!N[i] && !N[i + 1] && !N[i + 2]) N[i + 2] = 127; // the thin end of a pennon has no side of its own
    // corners of one flat piece share their first corner number: pieces are found by walking the triangles
    const piece = new Int32Array(n).fill(-1), area = new Float32Array(n);
    const find = (a) => { let r = a; while (piece[r] >= 0) r = piece[r]; while (piece[a] >= 0) { const b = piece[a]; piece[a] = r, a = b; } return r; };
    for (let t = 0; t < idx.length; t += 3) {
      const a = find(idx[t]), b = find(idx[t + 1]), c = find(idx[t + 2]), r = Math.min(a, b, c);
      a !== r && (piece[a] = r), b !== r && (piece[b] = r), c !== r && (piece[c] = r);
      const i = idx[t] * 3, j = idx[t + 1] * 3, k = idx[t + 2] * 3, s = scale, ux = (pos[j] - pos[i]) * s[0], uy = (pos[j + 1] - pos[i + 1]) * s[1], uz = (pos[j + 2] - pos[i + 2]) * s[2], vx = (pos[k] - pos[i]) * s[0], vy = (pos[k + 1] - pos[i + 1]) * s[1], vz = (pos[k + 2] - pos[i + 2]) * s[2];
      const A = area[a] + area[b] + area[c] - (a === b ? area[a] : 0) - (b === c || a === c ? area[c] : 0) + 0.5 * Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx);
      area[a] = area[b] = area[c] = 0, area[r] = A;
    }
    const uv = new Float32Array(n * 2), A1 = new Uint8Array(n * 4), B1 = new Uint8Array(n * 4), col = Uint8Array.from(C), roof = (twRoofOf[realm] || twRoofOf.vale)[Ie(age, 1, 4) - 1], known = new Array(n);
    const lin = (hex) => { const c = new et(hex); return [c.r, c.g, c.b]; }, put = (i, c, k) => { for (let j = 0; j < 3; j++) col[i * 3 + j] = Math.min(255, Math.sqrt(c[j] * k * 0.5) * 255); };
    for (let i = 0; i < n; i++) {
      const root = find(i), nx = N[root * 3] / 127, ny = N[root * 3 + 1] / 127, nz = N[root * 3 + 2] / 127, x = pos[i * 3] * scale[0], y = pos[i * 3 + 1] * scale[1], z = pos[i * 3 + 2] * scale[2];
      let s = known[root];
      if (!s) {
        const c = [0, 1, 2].map((j) => (C[root * 3 + j] / 255) ** 2 * 2), cloth = F[i * 4 + 2] > 0 || F[root * 4 + 2] > 0;
        s = cloth ? { mat: "cloth", dye: F[root * 4 + 3] > 100 ? 1 : 0, wave: 1 } : twSuit(c[0], c[1], c[2], F[root * 4 + 3], nx, ny, nz, area[root] > 0.10, realm);
        s.shade = 1, known[root] = s;
        if (s.roof) s.stuff = twStuff[roof[0]], s.col = lin(roof[1]); else s.stuff = twStuff[s.mat], s.hex && (s.col = lin(s.hex));
        s.along = area[root] > 0;
      }
      const u = s.stuff, isRoof = u.freq === 1 / 8, ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz);
      let a, b;
      if (ay > 0.94) a = x, b = z; else { const h = Math.hypot(nx, nz) || 1; a = (x * nz - z * nx) / h, b = isRoof || ay > 0.25 ? y / Math.max(0.2, Math.sqrt(1 - ny * ny)) : y; }
      if (u.id === 3 && ay < 0.94) { const t = a; a = b, b = t; }
      const f = isRoof ? 1 / 0.17 : 1;
      uv[i * 2] = a * f, uv[i * 2 + 1] = b * f;
      if (s.col) { const shade = 0.55 + 0.45 * Math.min(1, Math.max(0, y) / 0.55); put(i, s.col, shade); } else if (s.k) for (let j = 0; j < 3; j++) col[i * 3 + j] = Math.min(255, C[i * 3 + j] * Math.sqrt(s.k));
      A1[i * 4] = u.id, A1[i * 4 + 1] = s.roof ? (u.lean || 0.12) * 255 : (s.dye || 0) * 255, A1[i * 4 + 2] = 255, B1[i * 4 + 2] = (s.glow || 0) * 255 * (0.5 + 0.5 * ((root * 0.618) % 1)), B1[i * 4 + 1] = s.wave ? Math.min(255, F[i * 4 + 2] * 1.2) : 0;
    }
    geo.setAttribute("color", new Xr(col, 3, true)), geo.setAttribute("uv", new qt(uv, 2)), geo.setAttribute("twA", new Xr(A1, 4, true)), geo.setAttribute("twB", new Xr(B1, 4, true)), geo.deleteAttribute("flutter");
    twOldShade(geo, scale);
    return geo;
  }
  // The same shade in the corners for old shapes
  function twOldShade(geo, scale) {
    const P = geo.attributes.position.array, N = geo.attributes.normal.array, I = geo.index.array, A = geo.attributes.twA.array, B = geo.attributes.twB.array, n = P.length / 3;
    twRoom(n, I.length / 3);
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) twP[i * 3 + j] = P[i * 3 + j] * scale[j], twN[i * 3 + j] = N[i * 3 + j] / 127;
    twI.set(I), twA.set(A), twB.set(B), twShade(n, I.length, 0.9), A.set(twA.subarray(0, n * 4));
  }
  function twAdopt(group, realm, age, kind) {
    for (const m of group.children) m.geometry?.attributes.flutter && twDress(m.geometry, realm, age, [m.scale.x, m.scale.y, m.scale.z]);
    return group;
  }

  // ----- Every frame -----
  var twWeather = { river: [0.9, 0, 0, 1], woods: [1, 0, 0, 0.9], ridge: [0.7, 0, 0, 0.8], mere: [1, 0, 0, 1], oasis: [0, 0.55, 0, 0.35], fjord: [0.35, 0, 0.62, 0.9], bloom: [0.75, 0, 0, 0.8], caldera: [0.1, 0.18, 0, 0.6] };
  function twHour(time) { const o = (1 - Math.cos(time * Math.PI * 2 / 405)) / 2, k = Ie((o - 0.42) / 0.4, 0, 1); return k * k * (3 - 2 * k); }
  function twLight(view, time) {
    twGlow.value = twHour(time);
    const w = twWeather[view.game.options.map] || twWeather.river;
    (twAir.value ??= new Oi()).set(...w);
    // Fine shapes from about span 15 in a common window, or whenever somebody rides
    twNear = view.heightPx > 70 || typeof ride !== "undefined" && !!ride.phase;
    twSpare = 9;
  }
  typeof document === "undefined" || gwOn("mason", {
    install() {
      // The pictures are painted in small bites while the title stands. Then a few houses are built and thrown away, so that the first real one does not have to wait for the machine to warm up.
      const jobs = [["hall", "vale", 3], ["house", "fjord", 2], ["smith", "dune", 3], ["market", "fjord", 3], ["house", "vale", 3], ["barracks", "japan", 3]];
      const go = () => { try { if (!twReady(9)) return setTimeout(go, 3); const j = jobs.shift(); j && (twWarm(...j), setTimeout(go, 30)); } catch (e) { gwFail(e, this, "install"); } };
      setTimeout(go, 50);
    },
    frame(app) { app.view?.game && twLight(app.view, app.game?.time || 0); },
  });
