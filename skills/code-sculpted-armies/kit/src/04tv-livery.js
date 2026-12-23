  // ===== The owner's colour on the roofs =====
  // From the height of play nobody sees doors, shutters and flags: whose town this is must be told by the roofs.
  // The colour is never a sign laid on top. It is in the stuff: coloured slate, glazed tile, limewash and red ochre, copper gone green, gilded bronze.
  // Great houses wear it whole, the houses of war and trade along eaves and ridge, homes only on the ridge.
  // The kit marks what it lays (state.lv: 1 a roof's face, 2 ridge and hips, 3 the cap of a battlement's tooth, 4 the boards of a gable) and how far up the slope (state.glow, 0 the eaves, 1 the ridge).
  // body: [how strongly, 1 the whole face or 2 the courses at eaves and ridge]; ridge, barge, cap, glaze (glazed tile on walls): how strongly
  // In the paint: twA.y the strength, twB.w 20 whole or 40 bands (of 255; stone that runs on has 255), twB.z the height up the slope.
  var lvGreat = { hall: 1, abbey: 1, keep: 1 }, lvMid = { barracks: 1, range: 1, stable: 1, market: 1, smith: 1, workshop: 1, tower: 1, lookout: 1, gate: 1 };
  // teeth: the battlement itself, limewashed or painted; small: domes of turrets and halls that are not tiled; trim: another stuff's colour for the ridge; tone: a lighter or darker dye on the whole face
  // mute: [how much, warm | cool | green]: a natural roof that would look like another owner's is greyed by so much (clay is France's orange, blue slate is Vale's, green glaze the Sands')
  var lvLooks = {
    vale: [{ body: [0.66, 1], ridge: 0.85, barge: 0.6, teeth: 0.55, cap: 0.75 }, { body: [0.74, 2], ridge: 0.85, barge: 0.6, teeth: 0.5, cap: 0.75, mute: [0.45, "warm"] }, { ridge: 0.65, mute: [0.35, "warm"] }],
    fjord: [{ body: [0.84, 1], ridge: 0.85, barge: 0.6, teeth: 0.72, cap: 0.7, tone: 0.9 }, { body: [0.80, 2], ridge: 0.9, barge: 0.8, teeth: 0.68, cap: 0.7 }, { ridge: 0.75, barge: 0.7 }],
    dune: [{ body: [0.86, 1], ridge: 0.85, glaze: 0.80, cap: 0.80, small: 0.80 }, { body: [0.80, 1], ridge: 0.85, glaze: 0.75, cap: 0.75, small: 0.75 }, { body: [0.7, 1], ridge: 0.6 }],
    jade: [{ body: [0.80, 1], ridge: 0.05, trim: 0xb08a42, teeth: 0.5, cap: 0.7 }, { body: [0.78, 2], ridge: 0.85, teeth: 0.45, cap: 0.7, mute: [0.7, "green"] }, { ridge: 0.7, mute: [0.7, "green"] }],
    japan: [{ body: [0.84, 1], ridge: 0.9, cap: 0.7, tone: 1.15 }, { body: [0.84, 2], ridge: 0.9, cap: 0.7, mute: [0.55, "cool"] }, { ridge: 0.75, mute: [0.55, "cool"] }],
    france: [{ body: [0.70, 1], ridge: 0.85, barge: 0.6, teeth: 0.55, cap: 0.7 }, { body: [0.76, 2], ridge: 0.85, barge: 0.6, teeth: 0.5, cap: 0.7, mute: [0.8, "cool"] }, { ridge: 0.65, mute: [0.8, "cool"] }],
    spain: [{ body: [0.52, 1], ridge: 0.80, teeth: 0.5, cap: 0.66, tone: 0.80 }, { body: [0.76, 2], ridge: 0.85, teeth: 0.45, cap: 0.75, mute: [0.35, "warm"] }, { ridge: 0.65, mute: [0.35, "warm"] }],
    rome: [{ body: [0.76, 1], ridge: 0.85, teeth: 0.6, cap: 0.75, small: 0.7 }, { body: [0.80, 2], ridge: 0.85, teeth: 0.55, cap: 0.75, mute: [0.25, "warm"] }, { ridge: 0.7, mute: [0.25, "warm"] }],
  };
  for (const L of Object.values(lvLooks)) L[0].great = 1;
  function lvFor(kind, realm, age) { const L = lvLooks[realm]; return L ? L[lvGreat[kind] ? 0 : lvMid[kind] ? 1 : 2] : null; }
  // Called for every corner the pen sets down (twPen.vert). up: how much it faces the sky (a row of tiles also shows its lower edge, which looks down the slope)
  function lvInk(L, S, up, i, j) {
    const m = S.mat, tiled = m > 5 && m < 9 || m === 20 || m === 4 && L.great && S.lv === 1; let k = 0, way = 20;
    if (S.lv === 2) k = m === 5 ? L.great ? 0.8 : 0.62 : L.ridge;
    else if (S.lv === 3) k = L.cap;
    else if (S.lv === 4) k = L.barge;
    else if (S.lv === 5 && !tiled) k = L.small;
    else if (S.lv === 6) k = L.teeth;
    else if (L.body && tiled && (S.lv ? up > 0.12 || up < -0.2 && up > -0.97 : up > 0.22 && up < 0.985)) k = L.body[0], way = L.body[1] === 2 ? 40 : 20;
    if (!k && L.glaze && m === 20) k = L.glaze;
    if (S.lv === 2 && L.trim && m !== 5) { const e = Math.sqrt(S.tone * 0.5) * 255; twC[i] = Math.min(255, e * Math.sqrt(twSrgb[L.trim >> 16 & 255])), twC[i + 1] = Math.min(255, e * Math.sqrt(twSrgb[L.trim >> 8 & 255])), twC[i + 2] = Math.min(255, e * Math.sqrt(twSrgb[L.trim & 255])); }
    else if (tiled && L.mute && (way === 40 || !k)) {
      const r = twC[i], g = twC[i + 1], b = twC[i + 2], c = L.mute[1];
      if (c === "warm" ? r > b * 1.18 : c === "cool" ? b > r * 0.9 : g > r * 1.06) { const y = 0.3 * r + 0.6 * g + 0.1 * b, q = L.mute[0]; const h = c === "cool" ? 0.10 : 0.02; twC[i] += (y * (1 + h) - r) * q, twC[i + 1] += (y - g) * q, twC[i + 2] += (y * (0.97 - h) - b) * q; }
    } else if (L.tone && k && S.lv < 2) { const q = Math.sqrt(L.tone); for (let n = 0; n < 3; n++) twC[i + n] = Math.min(255, twC[i + n] * q); }
    if (k) twA[j + 1] = k * 255, twB[j + 3] = way;
  }
  // The cap on a tooth of the battlement: a glazed tile in the owner's colour
  function lvCap(p) { if (p.liv?.cap) p.use("glaze", 0x9c988c, { vary: 0.08, lv: 3 }); }
  function lvTooth(p, fn) { const o = p.state.lv; p.state.lv = 6, fn(), p.state.lv = o; }
