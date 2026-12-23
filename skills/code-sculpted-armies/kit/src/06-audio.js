  var db = { melee: "", melee2: "", block: "", block2: "", bow: "", bow2: "", hit: "", miss: "", gun: "", siege: "", crash: "", ground: "", melee3: "", melee4: "", melee5: "", melee6: "", heavy: "", heavy2: "", pierce: "", pierce2: "", block3: "", block4: "", bow3: "", bow4: "", crossbow: "", crossbow2: "", cast: "", hit2: "", hit3: "", miss2: "", miss3: "", structure: "", structure2: "", gun2: "", gun3: "", cannon: "", cannon2: "", bolt: "", siege2: "", crash2: "", ground2: "", fall: "", fall2: "", dismount: "", wreck: "", collapse: "", charge: "", brace: "", battle: "", sling: "", stoneHit: "", wallHit: "", beamHit: "", ram: "", boltHit: "", bolt2: "", sling2: "", stoneHit2: "", wallHit2: "", beamHit2: "", ram2: "", boltHit2: "", salvo: "", salvo2: "", wallBlast: "", beamBlast: "", ramStone: "", boltStone: "", boltWood: "", stoneCrack: "", woodCrack: "", kindle: "", rubble: "", fire: "", powder: "", mail: "", plate: "", mail2: "", plate2: "", charge2: "", mail3: "", plate3: "", charge3: "", trot: "", gallop: "", troop: "", trot2: "", gallop2: "", troop2: "", snort: "", neigh: "", neigh2: "" };
  var hb = (i) => te[i.kind]?.mounted && !["camel", "elephant", "towerElephant"].includes(i.kind), ub = /^(hoof|stride|charge|neigh|snort|trot|gallop|troop|dismount|whinny|tack)\d*$/, F6 = { melee: [[0, 0.042, 0, 0.16, 0.35], [5e-3, 0.07, 184, 0.14, -46], [8e-3, 0.105, 895, 0.062], [9e-3, 0.064, 1360, 0.04]], block: [[0, 0.028, 0, 0.23, 0.18], [0, 0.061, 248, 0.12, -45], [4e-3, 0.245, 636, 0.083], [4e-3, 0.15, 973, 0.052], [6e-3, 0.105, 1710, 0.039]], bow: [[0, 0.021, 0, 0.105, 0.15], [3e-3, 0.072, 384, 0.076, -216], [4e-3, 0.05, 779, 0.036, -369], [0.022, 0.077, 0, 0.063, 0.62]], hit: [[0, 0.025, 0, 0.16, 0.39], [0, 0.047, 171, 0.157, -73], [6e-3, 0.031, 410, 0.071, -98], [0.014, 0.06, 0, 0.1, 0.8]], miss: [[0, 0.04, 0, 0.055, 0.52], [0.029, 0.049, 0, 0.065, 0.81]], gun: [[0, 0.034, 0, 0.27, 0.17], [1e-3, 0.048, 332, 0.117, -216], [0.01, 0.09, 0, 0.21, 0.77]], siege: [[0, 0.065, 127, 0.13, -44], [0.023, 0.078, 337, 0.065, 168], [0.071, 0.048, 0, 0.18, 0.5], [0.092, 0.151, 0, 0.28, 0.91], [0.096, 0.11, 86, 0.13, -38]], crash: [[0, 0.055, 0, 0.29, 0.55], [0, 0.16, 103, 0.22, -61], [6e-3, 0.24, 0, 0.51, 0.94], [0.041, 0.077, 174, 0.087, -66], [0.102, 0.05, 0, 0.12, 0.54], [0.168, 0.044, 0, 0.08, 0.7]], ground: [[0, 0.09, 68, 0.115, -32], [0, 0.18, 0, 0.35, 0.91], [0.056, 0.082, 0, 0.15, 0.73]], fall: [[0, 0.083, 0, 0.094, 0.52], [0.106, 0.078, 122, 0.115, -52], [0.11, 0.113, 0, 0.18, 0.8], [0.149, 0.091, 548, 0.029]], stride: Array.from({ length: 4 }, (i, e) => [e * 0.057, 0.05, 126 + e * 6, 0.13, -49]), collapse: Array.from({ length: 8 }, (i, e) => [e * 0.123, 0.22, 0, 0.48 - e * 0.033, 0.93 - e * 0.018]) }, N6 = { cast: ["miss", 1.38], brace: ["block", 0.69], flank: ["melee", 1.12], dismount: ["fall", 0.76], wreck: ["collapse", 1.55] };
  function U6(i) {
    let e = /* @__PURE__ */ new Map(), t = 24e3, n = 6357;
    for (let [s, r] of Object.entries(F6)) {
      let o = Math.ceil(t * Math.max(...r.map(([c, d]) => c + d * 4))), a = i.createBuffer(1, o, t), f = a.getChannelData(0);
      for (let [c, d, u, l, h = 0] of r) {
        let p = 0, A = 0;
        for (let m = Math.round(c * t), x = 0; m < o && x < 4 * d * t; m++, x++) {
          let b = x / t, w = Math.exp(-b / d);
          u ? (A += 2 * Math.PI * (u + h * (1 - w)) / t, p = Math.sin(A)) : (n = Math.imul(n, 1664525) + 1013904223 >>> 0, p = p * h + (1 - h) * (n / 2147483648 - 1)), f[m] += l * p * w * Math.min(1, x / 22, (4 * d * t - x) / 128);
        }
      }
      e.set(s, a);
    }
    return e;
  }
  var R0 = (i) => i === "alarm" ? 3 : ["damage", "collapse", "ram"].includes(i) ? 2 : ["block", "crash", "brace", "collapse", "siege"].includes(i) ? 1 : 0, z6 = { plate: "hit", mail: "hit", wallHit: "crash", beamHit: "crash", wallBlast: "crash", beamBlast: "crash", boltHit: "hit", boltWood: "hit", boltStone: "hit", powder: "crash", rubble: "collapse", ram: "melee", ramStone: "melee", stoneHit: "hit", stoneCrack: "wreck", woodCrack: "wreck", kindle: "collapse", sling: "siege", salvo: "siege", heavy: "melee", pierce: "melee", structure: "hit", cannon: "siege", bolt: "siege", crossbow: "bow" }, wf = class {
    constructor(e) {
      cvFreesoundLoad(this,e);
      this.bank = U6(e), this.decoded = /* @__PURE__ */ new Set(), this.ready = e.decodeAudioData ? Promise.all(Object.entries(db).map(async ([t, n]) => {
        try {
          let s = Uint8Array.from(atob(n), (o) => o.charCodeAt(0)), r = await e.decodeAudioData(s.buffer);
          if (!r.length || r.numberOfChannels !== 1) return;
          this.bank.set(t, r), this.decoded.add(t), this.bags?.clear();
        } catch {
        }
      })) : Promise.resolve(), this.turn = /* @__PURE__ */ new Map(), this.recent = [], this.nextOffset = 0, this.duckUntil = 0, this.nextRide = 0, this.live = /* @__PURE__ */ new Set(), this.last = /* @__PURE__ */ new Map(), this.stats = { peak: 0, played: {}, dropped: {}, merged: {} };
    }
    track(e) {
      this.live.add(e), this.stats.peak = Math.max(this.stats.peak, this.live.size), e.addEventListener("ended", () => this.live.delete(e), { once: true });
    }
    stopFire(e) {
      this.fire && (this.fire.level.gain.setTargetAtTime(0, e.currentTime, 0.028), this.fire.node.stop(e.currentTime + 0.15), this.fire = null);
    }
    flames(e, t, n, s, r) {
      let o = e.ctx, a = o.currentTime;
      if (!this.bank.has("fire") || !t.buildings || a < this.nextScan) return;
      this.nextScan = a + 0.085;
      let f = 0, c = 0;
      for (let u of t.buildings) {
        if (!(u.hp > 0 && u.hp < u.max * 0.55) || !t.seen(u)) continue;
        let l = n.project(u);
        if (!l || l.x <= 0 || l.x >= s || l.y <= 0 || l.y >= r) continue;
        let h = Math.min(1, (0.55 - u.hp / u.max) * 2.3) * Math.min(1, 0.36 * u.size);
        f += h, c += h * (l.x / s - 0.5);
      }
      if (!f) return this.stopFire(o);
      if (!this.fire) {
        if (this.live.size >= 14) return;
        let u = o.createBufferSource(), l = o.createGain(), h = o.createStereoPanner();
        u.buffer = this.bank.get("fire"), u.loop = true, l.gain.value = 0, u.connect(l).connect(h).connect(e.effects), this.track(u), this.fire = { node: u, level: l, stereo: h }, u.start(a, a % u.buffer.duration);
      }
      let d = (a < this.duckUntil ? 0.085 : 0.26) * Math.min(1, Math.sqrt(f)) * Math.min(1, 23 / n.view.span);
      this.fire.level.gain.setTargetAtTime(d, a, 0.11), this.fire.stereo.pan.setTargetAtTime(1.5 * c / f, a, 0.12);
    }
    watchOrder(e, t) {
      let n = e.game, s = e.audio, r = s.ctx;
      if (e.frozen || !s.master || r.state !== "running" || r.currentTime < this.nextRide) return;
      let o = t.filter((a) => hb(a) && a.team === 0).map((a) => ({ u: a, band: a.band, order: a.order, target: a.target, manual: a.manual }));
      if (o.length) return () => {
        let a = o.filter(({ u: f, band: c, order: d, target: u, manual: l }) => f.manual && ["move", "march", "attack"].includes(f.order) && (f.band !== c || f.order !== d || f.target !== u || !l)).map(({ u: f }) => ({ u: f, band: f.band, order: f.order, target: f.target }));
        a.length && (this.stopRide(r), this.rideOrder = { app: e, g: n, members: a, tick: n.ticks, expires: r.currentTime + 0.75 });
      };
    }
    stopRide(e) {
      this.rideOrder = null;
      let t = this.hooves;
      if (!t) return;
      this.hooves = null;
      let n = e.currentTime;
      t.level.gain.cancelScheduledValues(n), t.level.gain.setTargetAtTime(0, n, 6e-3), t.node.stop(n + 0.032);
    }
    ride(e, t, n, s, r) {
      let o = this.rideOrder;
      if (!o) return;
      let a = e.ctx, f = a.currentTime, c = n.view, { app: d, tick: u, expires: l } = o;
      if (o.g !== t || d.frozen || !e.master || e.paused || a.state !== "running" || c.span > 30 || f < this.duckUntil || !this.hooves && f > l) return this.stopRide(a);
      let h = 0, p = 0, A = 0, m = new Set(d.selected);
      if (o.members = o.members.filter(({ u: I, band: P, order: k, target: L }) => {
        if (!m.has(I.id) || t.get(I.id) !== I || !hb(I) || !I.manual || I.team !== 0 || I.hp <= 0 || I.post || I.climb || I.band !== P || I.order !== k || I.target !== L || !t.visible[Le(I.x, I.z)] || Math.hypot(c.x - I.x, c.z - I.z) > 9) return false;
        let F = n.project(I);
        if (!F || F.x <= 0 || F.x >= s || F.y <= 0 || F.y >= r) return false;
        let D = Math.hypot(I.x - I.px, I.z - I.pz);
        return t.ticks === u || I.action !== "walk" || !(D > 0.01) ? !this.hooves : (h++, p += F.x / s - 0.5, A += D, true);
      }), !o.members.length) return this.stopRide(a);
      if (!h || this.hooves) return;
      if (this.live.size >= 14) return this.stats.dropped.ride = (this.stats.dropped.ride || 0) + 1, this.stopRide(a);
      let x = h >= 3 ? "troop" : A / h > 0.27 ? "gallop" : "trot", b = this.bank.has(x) ? this.choose(x)[0] : "stride", w = a.createBufferSource(), y = a.createGain(), g = a.createStereoPanner();
      w.buffer = this.bank.get(b);
      let T = Math.min(0.52, w.buffer.duration), v = 0.145 * Math.min(1, 21 / c.span);
      y.gain.setValueAtTime(0, f), y.gain.linearRampToValueAtTime(v, f + 0.012), y.gain.setValueAtTime(v, f + T - 0.105), y.gain.linearRampToValueAtTime(0, f + T), g.pan.value = 1.6 * p / h, w.connect(y).connect(g).connect(e.effects), this.track(w), this.hooves = { node: w, level: y }, this.nextRide = f + 4, w.addEventListener("ended", () => {
        this.hooves?.node === w && (this.hooves = this.rideOrder = null);
      }, { once: true }), w.start(f, 0, T), this.stats.played.ride = (this.stats.played.ride || 0) + 1;
      let S = this.stats.buffers ??= {};
      S[b] = (S[b] || 0) + 1;
    }
    quiet(e) {
      this.stopRide(e), this.stopFire(e), this.nextScan = 0, this.stopCrowd(e);
    }
    stopCrowd(e) {
      if (this.recent.length = 0, !this.bed) return;
      let { node: t, level: n } = this.bed;
      n.gain.setTargetAtTime(0, e.currentTime, 0.035), t.stop(e.currentTime + 0.16), this.bed = null;
    }
    scene(e, t, n, s, r) {
      let o = e.ctx, a = o.currentTime;
      if (!e.master || e.paused || o.state !== "running") return this.quiet(o);
      if (this.rideOrder && this.ride(e, t, n, s, r), this.flames(e, t, n, s, r), !this.recent.length && !this.bed) return;
      let f = 0, c = 0;
      if (this.recent = this.recent.filter(({ point: A, at: m, weight: x }) => {
        if (a - m > 1.7 || !A.tiles.every((y) => t.visible[y])) return false;
        let b = n.project(A);
        if (!b || b.x <= 0 || b.x >= s || b.y <= 0 || b.y >= r) return false;
        let w = x * Math.exp(-(a - m) * 1.85);
        return f += w, c += w * (b.x / s - 0.5), true;
      }), !this.bed) return;
      if (f < 0.35) return this.stopCrowd(o);
      let { level: d, stereo: u } = this.bed, l = Math.min(1, 22 / n.view.span), h = Math.min(1, Math.sqrt(f / 19)), p = (a < this.duckUntil ? 0.12 : 0.36) * h * (0.72 + 0.28 * l);
      d.gain.setTargetAtTime(p, a, 0.14), u.pan.setTargetAtTime(c / f, a, 0.19);
    }
    crowd(e, t) {
      let n = e.ctx, s = n.currentTime;
      if (e.paused || !this.bank.has("battle")) return;
      t.some((c) => c.cue === "alarm") && (this.duckUntil = s + 1.45);
      for (let { cue: c, point: d, n: u } of t) {
        if (!d || c === "alarm" || !d.tiles.length) continue;
        let l = Math.min(u, 8) * (["melee", "brace", "block"].includes(c) ? 1 : 0.52);
        this.recent.push({ point: d, at: s, weight: l });
      }
      if (this.recent.length > 40 && this.recent.splice(0, this.recent.length - 40), this.bed || this.live.size >= 14 || this.recent.reduce((c, d) => c + d.weight * Math.exp(-(s - d.at) * 2), 0) < 5) return;
      let o = n.createBufferSource(), a = n.createGain(), f = n.createStereoPanner();
      o.buffer = this.bank.get("battle"), o.loop = true, a.gain.value = 0, o.connect(a).connect(f).connect(e.effects), this.track(o), this.bed = { node: o, level: a, stereo: f }, o.start(s, this.nextOffset), this.nextOffset = (this.nextOffset + 5.37) % o.buffer.duration, this.stats.crowds = (this.stats.crowds || 0) + 1;
    }
    choose(e) {
      let t = this.turn.get(e) || 0;
      if (this.turn.set(e, t + 1), !this.bank.has(e)) return N6[e] || [z6[e] || e, 1];
      let n = this.bags ??= /* @__PURE__ */ new Map(), s = n.get(e);
      if (!s || !s.items.length) {
        let r = [e];
        for (let o = 2; o <= 6; o++) this.bank.has(e + o) && r.push(e + o);
        for (let o = r.length - 1; o > 0; o--) {
          this.seed = Math.imul(this.seed ?? 91437, 1664525) + 1013904223 >>> 0;
          let a = Math.floor(this.seed / 4294967296 * (o + 1));
          [r[o], r[a]] = [r[a], r[o]];
        }
        r.length > 1 && s?.last === r[0] && ([r[0], r[1]] = [r[1], r[0]]), s = { items: r }, n.set(e, s);
      }
      return s.last = s.items.shift(), [s.last, 1];
    }
    play(e, t) {
      if (t = t.filter(({ cue: r, voice: o = r }) => !ub.test(r) && !ub.test(o)), !t.length) return;
      this.crowd(e, t);
      let n = e.ctx, s = n.currentTime;
      for (let { cue: r, voice: o = r, tone, key: a, pan: f, n: c } of t.sort((d, u) => R0(u.cue) - R0(d.cue))) {
        let d = (I, P = 1) => I[r] = (I[r] || 0) + P, { played: u, dropped: l, merged: h } = this.stats;
        c > 1 && d(h, c - 1);
        let p = r === "alarm", A = p ? 6 : r === "damage" ? 0.55 : ["siege", "crash", "ground", "collapse", "wreck"].includes(r) ? 0.32 : r === "hit" || r === "bow" || r === "miss" ? 0.24 : 0.155;
        if (s - this.last.get(a) < A) {
          d(h);
          continue;
        }
        let m = r === "hit" || r === "siege" || r === "crash" || r === "ground", x = r + ":" + a.slice(-1);
        if (m && this.live.size >= 9 && s - this.last.get(x) < 0.26) {
          d(h);
          continue;
        }
        if (this.live.size >= (R0(r) ? 18 : 14) && !p || p && this.live.size + 6 > 24) {
          d(l);
          continue;
        }
        if (this.last.set(a, s), m && this.last.set(x, s), d(u), p) {
          e.trackingAlarm = true;
          try {
            e.play("alarm");
          } finally {
            e.trackingAlarm = false;
          }
          continue;
        }
        let b = this.turn.get(o) || 0, [w, y] = this.choose(o), g = this.stats.buffers ??= {};
        const tag = tone || (r === "block" ? "shield" : r === "bow" && o === "bow" ? "bow" : r === "hit" && o === "plate" ? "steel" : r === "hit" && o === "mail" ? "mail" : null);
        const anchor = cvSfxBuffer(this, n, tag, b);
        const mixed = cvFreesoundMix(this, n, r, o, tag, b, anchor || this.bank.get(w), w);
        const custom = mixed?.buffer || anchor, stat = mixed?.label || (custom ? "original:" + tag : w);
        g[stat] = (g[stat] || 0) + 1;
        let T = n.createBufferSource(), v = n.createGain(), S = n.createStereoPanner();
        T.buffer = custom || this.bank.get(w), T.playbackRate.value = custom ? 1 : y * [1, 0.96, 1.05, 1.02, 0.935, 1.07][b % 6], v.gain.value = ({ hit: 0.3, miss: 0.2, block: 0.36, bow: 0.26, cast: 0.26, gun: 0.5, melee: 0.4, siege: 0.62, crash: 0.62, ground: 0.48, blast: 0.6, collapse: 0.6, wreck: 0.52, fall: 0.38, charge: 0.5, brace: 0.42, flank: 0.42, damage: 0.36 }[r] ?? 0.46) * Math.min(1.15, 1 + 0.045 * (c - 1)) / Math.sqrt(1 + Math.max(0, this.live.size - 3) * 0.095), S.pan.value = f / c, T.connect(v).connect(S).connect(e.effects), this.track(T), T.start(s + 7e-3 + (R0(r) ? 0 : 0.018 * Math.abs(f / c)));
      }
    }
  };
  // Crownvale combat audio prototype. All waveforms are original synthesis.
  const cvSfxNew = new URLSearchParams(location.search).get("combatAudio") !== "legacy";
  const cvSfxDuration = { steel: .43, mail: .25, contact: .19, heavy: .25, pierce: .18, shield: .27, bow: .27 };
  function cvSfxRender(ctx, tag, variant) {
    const sr = 24000, dur = cvSfxDuration[tag], buf = ctx.createBuffer(1, Math.ceil(sr * dur), sr);
    const x = buf.getChannelData(0), tau = Math.PI * 2, pitch = [1,.96,1.035,.98,1.061,.925][variant];
    let seed = ((tag.charCodeAt(0) + 171) * 92411 + variant * 33991) >>> 0, low = 0, mid = 0, air = 0;
    const ring = (t,f,d,a) => t < 0 ? 0 : a * Math.sin(tau*f*pitch*t) * Math.exp(-t*d);
    const puff = (t,d) => t < 0 ? 0 : Math.min(1,t*390) * Math.exp(-d*t);
    for (let j=0; j<x.length; j++) {
      const t = j / sr;
      seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
      const noise = seed / 2147483648 - 1;
      low += .048*(noise-low); mid += .29*(noise-mid); air += .54*(noise-air);
      const body = (low*1.8+mid*.35), grit = mid-low;
      let v=0;
      if (tag === "shield") {
        v = ring(t,91,30,.40)+ring(t,154,37,.25)+ring(t,.5*425,88,.19)+body*puff(t,24)*.67
          +ring(t-.015,112,39,.12)+ring(t-.031,176,47,.11)+grit*puff(t-.023,62)*.27;
      } else if (tag === "bow") {
        v = (ring(t,106,41,.18)+ring(t,214,62,.11)+ring(t,311,83,.077)+ring(t,435,95,.05))
          + Math.max(0, (t-.014)*29) * Math.exp(-30*Math.max(0,t-.014)) * (mid*.57+air*.24+low*.2);
      } else if (tag === "steel") {
        v = ring(t,128,43,.28)+ring(t,304,23,.18)+body*puff(t,39)*.45+grit*puff(t,158)*.50
          +ring(t,545,26,.15)+ring(t,816,19,.10)+ring(t,1183,22,.105)+ring(t,1755,41,.072)
          +ring(t-.041,545,29,.042)+ring(t-.061,816,28,.029)+ring(t-.073,304,24,.033);
      } else if (tag === "mail") {
        v = ring(t,142,36,.24)+body*puff(t,36)*.39+grit*puff(t,70)*.64
          +ring(t,654,49,.11)+ring(t-.009,1229,42,.13)+ring(t-.026,901,53,.103)+ring(t-.042,715,59,.074);
      } else {
        const heavy = tag === "heavy", pierce=tag === "pierce";
        v = ring(t,heavy?87:131,39,heavy?.37:.22)+ring(t,heavy?145:217,53,.16)
          +body*puff(t,30)*.56+grit*puff(t,83)*(pierce?.64:.41)+ring(t-.011,heavy?227:429,69,.079);
      }
      x[j] = v * Math.min(1, j/15, (x.length-j-1)/320);
    }
    return buf;
  }
  // Optional layers. One mixed buffer per existing voice: no extra Web Audio sources.
  const cvPrivateVariantBuild = false;
  const cvFreesoundBank = {}; // the sound samples are not part of this kit
  const cvFreesoundOn = cvSfxNew && new URLSearchParams(location.search).get("combatAudio") !== "synth";
  function cvFreesoundLoad(field,ctx) {
    field.fsClips = new Map();
    field.fsMix = new Map();
    if (!cvFreesoundOn) return;
    field.fsReady = Promise.all(Object.entries(cvFreesoundBank).map(async ([name, formats]) => {
      for (const b64 of formats) try {
        const b=await ctx.decodeAudioData(Uint8Array.from(atob(b64),x=>x.charCodeAt(0)).buffer);
        if (b.numberOfChannels===1 && b.duration<.31) { field.fsClips.set(name,b); return; }
      } catch {}
    }));
  }
  // One buffer source per combat event. Choose a variant before consulting the mixed-buffer cache.
  const cvVariantRecipes = {
    bow: [
      [.55, [["bowstring",.34,.001],["arrow-air",.19,.044]]],
      [.56, [["bowstring",.29,.001],["arrow-air",.22,.057]]],
      [.57, [["bowstring",.35,.001],["arrow-air",.15,.030]]]
    ],
    crossbow: [
      [.67,[["crossbow-snap",.32,.002]]],
      [.69,[["crossbow-latch",.28,.002]]],
      [.68,[["crossbow-field",.31,.002]]]
    ],
    sword:[
      [.83,[["slash-1",.23,.001]]],[.82,[["slash-2",.23,.001]]],
      [.82,[["slash-3",.22,.001]]],[.86,[["slash-air",.19,.001]]]
    ],
    axe:[
      [.83,[["axe-body",.24,.004]]],
      [.82,[["axe-body",.22,.005],["axe-air",.105,.022]]],
      [.81,[["axe-body",.25,.011]]]
    ],
    thrust:[
      [.79,[["stab-low",.21,.004]]],[.77,[["stab-fibres",.24,.004]]],[.80,[["stab-deep",.22,.004]]]
    ],
    wood:[
      [.85,[["crossbow-wood",.18,.003]]],
      [.83,[["crossbow-wood",.19,.009]]]
    ],
    steel:[]
  };
  function cvVariantTake(field,family,eligible) {
    const bags=field.fsVariationBags ??= new Map();
    let bag=bags.get(family);
    if(!bag || !bag.remaining.length){
      const remaining=eligible.slice();
      for(let j=remaining.length-1;j>0;j--){
        field.fsVariationSeed=(Math.imul(field.fsVariationSeed??2017447,1664525)+1013904223)>>>0;
        const k=Math.floor(field.fsVariationSeed*(j+1)/4294967296);
        [remaining[j],remaining[k]]=[remaining[k],remaining[j]];
      }
      if(remaining.length>1&&remaining[0]===bag?.last)[remaining[0],remaining[1]]=[remaining[1],remaining[0]];
      bag={remaining,last:bag?.last};bags.set(family,bag);
    }
    return bag.last=bag.remaining.shift();
  }
  function cvFreesoundMix(field,ctx,cue,voice,tag,index,base,baseKey) {
    if (!cvFreesoundOn || !field.fsClips.size || !base) return null;
    const family=tag==="bow"?"bow":cue==="bow"&&voice==="crossbow"?"crossbow":
      tag==="contact"?"sword":tag==="heavy"?"axe":tag==="pierce"?"thrust":
      tag==="boltWoodHit"?"wood":tag==="steel"&&cvPrivateVariantBuild?"steel":null;
    if(!family)return null;
    const variants=cvVariantRecipes[family];
    const eligible=variants.map((v,j)=>v[1].every(([name])=>field.fsClips.has(name))?j:-1).filter(j=>j>=0);
    if(!eligible.length)return null;
    const selected=cvVariantTake(field,family,eligible), [gain,recipe]=variants[selected];
    if(!recipe.length)return null;
    const v=index%6, key=family+":"+selected+":"+baseKey+":"+v;
    if(field.fsMix.has(key))return field.fsMix.get(key);
    const layers=recipe.map(([s,g,t])=>[field.fsClips.get(s),g,t,s]);
    const pitch=[1,.965,1.045,.985,1.062,.94][v],sr=24000;
    const dur=Math.min(.455,Math.max(base.duration,...layers.map(([b,g,t])=>b.duration/pitch+t)));
    const out=ctx.createBuffer(1,Math.ceil(sr*dur),sr),dst=out.getChannelData(0);
    for(const [b,g,d,rate] of [[base,gain,0,1],...layers.map(([b,g,d])=>[b,g,d,pitch])]){
      const x=b.getChannelData(0),s=Math.round(d*sr),ratio=b.sampleRate/sr*rate;
      for(let j=s;j<dst.length;j++){const f=(j-s)*ratio,i=Math.floor(f),q=f-i;if(i>=x.length-1)break;dst[j]+=g*(x[i]*(1-q)+x[i+1]*q);}
    }
    let pk=0;for(let i=0;i<dst.length;i++){dst[i]*=Math.min(1,(dst.length-1-i)/168);pk=Math.max(pk,Math.abs(dst[i]));}
    if(pk>.85)for(let i=0;i<dst.length;i++)dst[i]*=.85/pk;
    const result={buffer:out,label:"freesound:"+family+":"+layers.map(a=>a[3]).join("+"),variant:selected};
    if(field.fsMix.size>=96)field.fsMix.delete(field.fsMix.keys().next().value);
    field.fsMix.set(key,result);
    return result;
  }
  function cvSfxBuffer(field, ctx, tag, index) {
    if (!cvSfxNew || !Object.hasOwn(cvSfxDuration, tag)) return null;
    const cache = field.cvSfxCache ??= new Map(), variant = index % 6, key = tag + ":" + variant;
    if (!cache.has(key)) cache.set(key, cvSfxRender(ctx, tag, variant));
    return cache.get(key);
  }
  var Ta = { vale: { midi: 62, scale: [0, 2, 3, 5, 7, 9, 10], pulse: 0.325, strains: ["1..13-4 55--.32 74-32-- 11--..5 66-58-- 47-654- 32-3432 11---..", "58--75- 36-55-- 45-64-3 72---.3 14-35-6 77--.54 42-34-2 11---..", "3.35.78 79--87- 46-546- 15---.. 35-73-2 41-24-6 55--3-2 11----."] }, fjord: { midi: 59, scale: [0, 2, 3, 5, 7, 8, 10], pulse: 0.364, strains: ["15--.31 71-2--- 63--21- 15---.. 44-61-- 37-55-- 74--.32 11----.", "38--7-5 77--49- 68-65-- 44---.6 18--53- 65-31-- 54-32-- 11---..", "1.1-5-- 47-64-6 15--3-2 71-2-.. 65-68-- 37--5-3 72-342- 11----."] }, dune: { midi: 60, scale: [0, 1, 4, 5, 7, 8, 10], pulse: 0.286, strains: ["13--432 24-.6-4 13-232- 11---.. 45-654- 26-4.24 13--232 11---..", "15-.568 49-86-- 27-64-2 13---.4 45-64-6 25-42-- 13-4232 11---..", "4.46.86 15--345 26-42-4 13--... 21-242- 46--54- 13-232- 11----."] }, jade: { midi: 60, scale: [0, 2, 4, 5, 7, 9, 11], pulse: 0.306, strains: ["1.12.35 66--53- 52----. 13--... 65-68-- 19-85-- 53-23-2 11----.", "38--5-3 66-58-9 28--.65 13---.. 51-25-- 66--8-5 23-2.32 11----.", "6.65.31 22--3-6 55-2-35 13---.. 25-69-8 16-53-- 52-352- 11---.."] }, japan: { midi: 62, scale: [0, 2, 3, 5, 7, 8, 10], pulse: 0.342, strains: ["1.5--.6 15--3-2 63-5.32 11----. 66--58- 35--.32 12-3-2. 11---..", "3.35.68 69-8-65 18--..5 63----. 15-3.21 23-5-6. 15--.32 11----.", "1.12.35 66---.5 38-6-53 12--... 65-6.89 38--65- 13-52-- 11----."] }, france: { midi: 60, scale: [0, 2, 4, 5, 7, 9, 11], pulse: 0.297, strains: ["11-35-8 58--75- 46-45-4 13---.5 68-65-3 44--.65 52-3452 11----.", "35-78-9 68--653 44-6-8- 55---.. 18-35-8 29-86-4 57--.32 11----.", "13.5135 56-7-5. 68--653 45-4--- 22-46-8 15--3.4 55-7242 11----."] }, spain: { midi: 64, scale: [0, 1, 4, 5, 7, 8, 10], pulse: 0.268, strains: ["1.35-43 24-6.54 73-2-12 11--.35 45-68-6 75-4.32 24-32-2 11---..", "48-68-9 77-5.64 26-45-4 13---.2 45.6-54 75-43-2 22-4.32 11----.", "15.31.5 26.42.6 75-45-7 18--.65 44-6.85 73-242- 24.32-2 11---.."] }, rome: { midi: 57, scale: [0, 1, 4, 5, 7, 8, 11], pulse: 0.387, strains: ["11---.2 13-45-- 46--54- 13---.. 25-4.21 43-45-4 12----. 11----.", "15---68 18--75- 46-54-- 13---.. 22-4-6- 45--.43 12-32-- 11----.", "1.1-3-5 48----. 25-46-5 14--3-- 43-45-6 25--.42 13--.32 11----."] } };
  for (let i of Object.values(Ta)) i.strains = i.strains.map((e) => e.split(" "));
  var pb = [0, 1, 2, 1, -1, 0, 2, 1, -2], O6 = [[0, 2, 1, 3, 2, -1], [0, -1, 2, 1, 3, 2], [0, 2, 3, 1, -1, 2], [0, 3, -1, 2, 1, -1]], G6 = { boot: 0.136, hoof: 0.115, block: 0.21, melee: 0.18, charge: 0.86, brace: 0.74, flank: 0.78, fall: 0.42, wreck: 0.65, dismount: 0.56, bow: 0.21, hit: 0.15, siege: 0.48, collapse: 1, wood: 0.49, stone: 0.56, coin: 0.75, alarm: 6, horn: 3, select: 0.12, order: 0.11, error: 0.28, build: 0.16, train: 0.4, complete: 0.45, tech: 0.5 }, I0 = (i) => Math.max(0, Math.min(1, i)), ni = (i, e) => i + (e - i) * Math.random(), P0 = (i) => 440 * 2 ** ((i - 69) / 12);
  function V6(i, e) {
    let n = Math.ceil(64800.00000000001), s = i.createBuffer(1, n, 24e3), r = s.getChannelData(0), o = ni(0.15, 0.22), a = 0.01;
    for (let f = 1; f <= 15; f++) {
      let c = e * f * Math.sqrt(1 + 75e-6 * f * f);
      if (c > 7600) break;
      let u = (1 + 0.64 / (1 + ((c - 270) / 85) ** 2)) * Math.sin(f * Math.PI * o) / f ** 1.19, l = Math.exp(-(1.8 + f * 0.49 + c * 14e-4) / 24e3), h = Math.PI * 2 * c / 24e3, p = 2 * Math.cos(h) * l, A = l * l, m = 0, x = Math.sin(h) * u, b = Math.min(n, Math.ceil(-8 / Math.log(l)));
      for (let w = 0; w < b; w++) {
        r[w] += x;
        let y = p * x - A * m;
        m = x, x = y;
      }
    }
    for (let f = 0; f < n; f++) a = Math.max(a, Math.abs(r[f]));
    for (let f = 0; f < n; f++) r[f] *= Math.min(f / 60, 1, (n - f) / 960) / a;
    return s;
  }
  var B0 = class {
    constructor() {
      this.master = 0.75, this.music = 0.65, this.theme = Ta.vale, this.strings = /* @__PURE__ */ new Map(), this.last = /* @__PURE__ */ new Map(), this.paused = false, this.step = 0, this.next = this.wind = this.birds = this.rest = 0;
    }
    unlock() {
      let e = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!(!e || this.disabled)) try {
        this.ctx || (this.ctx = new e(), this.setup(), this.field = new wf(this.ctx)), this.ctx.state !== "running" && this.ctx.resume().catch(() => {
        });
      } catch {
        this.disabled = true, this.ctx?.close().catch(() => {
        }), this.ctx = null;
      }
    }
    setup() {
      let e = this.ctx, t = e.sampleRate;
      this.output = e.createGain();
      let n = e.createDynamicsCompressor();
      n.threshold.value = -12, n.ratio.value = 6, n.knee.value = 9, n.attack.value = 3e-3, n.release.value = 0.22, n.connect(this.output).connect(e.destination);
      let s = e.createConvolver(), r = e.createGain(), o = e.createBuffer(2, Math.ceil(t * 1.65), t);
      for (let c = 0; c < 2; c++) {
        let d = o.getChannelData(c), u = 0;
        for (let l = Math.round(t * 0.018); l < d.length; l++) u = u * 0.78 + ni(-1, 1) * 0.22, d[l] = u * (1 - l / d.length) ** 3;
      }
      s.buffer = o, r.gain.value = 0.22, s.connect(r).connect(n), this.score = e.createGain(), this.air = e.createGain(), this.effects = e.createGain();
      for (let c of [this.score, this.air, this.effects]) c.connect(n), c.connect(s);
      this.output.gain.value = this.master, this.score.gain.value = this.paused ? 0 : this.music, this.air.gain.value = this.paused ? 0 : 1, this.noise = e.createBuffer(1, t * 2, t);
      let a = this.noise.getChannelData(0);
      for (let c = 0; c < a.length; c++) a[c] = ni(-1, 1);
      let f = (c) => e.createPeriodicWave(new Float32Array(c.length), new Float32Array(c));
      this.waves = { flute: f([0, 1, 0.23, 0.092, 0.025, 0.033, 9e-3]), viol: f([0, 0.8, 0.6, 0.44, 0.25, 0.25, 0.13, 0.09, 0.08, 0.035, 0.022, 0.016]), horn: f([0, 0.72, 0.9, 0.64, 0.4, 0.22, 0.12, 0.066, 0.03]) };
    }
    setVolume(e, t) {
      if (this.master = I0(e), this.master || this.field?.quiet(this.ctx), this.music = I0(t), !this.ctx) return;
      let n = this.ctx.currentTime;
      this.output.gain.setTargetAtTime(this.master, n, 0.025), this.score.gain.setTargetAtTime(this.paused ? 0 : this.music, n, 0.055);
    }
    voice(e, t, n, s, r, o, a) {
      let f = this.ctx.createGain(), c = this.ctx.createStereoPanner();
      c.pan.value = Math.max(-1, Math.min(1, t)), f.connect(c).connect(e);
      let d = f.gain, u = Math.min(o, s * 0.45);
      return d.setValueAtTime(0, n), d.linearRampToValueAtTime(r, n + u), a ? (d.linearRampToValueAtTime(r * 0.76, n + s * 0.72), d.linearRampToValueAtTime(0, n + s)) : d.exponentialRampToValueAtTime(1e-5, n + s), f;
    }
    rustle(e, t, n, s, r, o, a = 0.8, f = 4e-3, c = false) {
      let d = this.ctx, u = d.createBufferSource(), l = d.createBiquadFilter();
      u.buffer = this.noise, u.loop = true, l.type = "bandpass", l.frequency.value = o, l.Q.value = a, u.connect(l).connect(this.voice(e, t, n, s, r, f, c)), this.trackingAlarm && this.field.track(u), u.start(n, ni(0, 2)), u.stop(n + s);
    }
    tone(e, t, n, s, r, o, a = o, f = "sine", c = 3e-3) {
      let d = this.ctx, u = d.createOscillator(), l = !!this.waves[f];
      if (l ? u.setPeriodicWave(this.waves[f]) : u.type = f, u.frequency.setValueAtTime(o, n), u.frequency.exponentialRampToValueAtTime(a, n + s * (l ? 0.22 : 0.72)), l) {
        let h = d.createOscillator(), p = d.createGain();
        h.frequency.value = ni(4.1, 5.3), p.gain.setValueAtTime(0.7, n), p.gain.linearRampToValueAtTime(f === "viol" ? 5 : 10, n + Math.min(0.6, s)), h.connect(p).connect(u.detune), this.trackingAlarm && this.field.track(h), h.start(n), h.stop(n + s);
      }
      u.connect(this.voice(e, t, n, s, r, c, l)), this.trackingAlarm && this.field.track(u), u.start(n), u.stop(n + s);
    }
    lute(e, t, n, s, r) {
      this.strings.has(s) || this.strings.set(s, V6(this.ctx, P0(s)));
      let o = this.ctx.createBufferSource();
      o.buffer = this.strings.get(s), o.detune.value = ni(-3.5, 3.5), o.connect(this.voice(e, t, n, 2.7, r, 2e-3, true)), o.start(n);
    }
    drum(e, t, n, s, r) {
      this.tone(e, t, n, 0.44, s, r * 1.46, r * 0.75), this.tone(e, t, n, 0.25, s * 0.48, r * 2.07, r * 1.7), this.rustle(e, t, n, 0.17, s * 1.3, r * 6);
    }
    update({ time: e, age: t, faction: n, battle: s, paused: r }) {
      let o = Ta[n] || Ta.vale;
      (this.theme !== o || e < this.time - 0.5) && (this.step = this.next = this.birds = this.rest = 0, this.theme = o, this.last.clear()), this.time = e;
      let a = this.paused !== r;
      this.paused = r, r && this.field?.quiet(this.ctx);
      let f = this.ctx;
      if (!f) return;
      let c = f.currentTime;
      if (a && (this.score.gain.setTargetAtTime(r ? 0 : this.music, c, 0.08), this.air.gain.setTargetAtTime(r ? 0 : 1, c, 0.13)), !(r || !this.master || f.state !== "running")) {
        if (this.next < c && (this.next = c + 0.025), this.wind <= c && (this.wind = c + ni(3.6, 5.7), this.rustle(this.air, ni(-0.7, 0.7), c, 8, 0.095, ni(170, 330), 0.85, 3.4), this.rustle(this.air, ni(-0.8, 0.8), c, 6, 0.015, ni(1100, 1800), 0.62, 2.4)), !s && this.birds <= c) {
          this.birds = c + ni(8, 24);
          let d = ni(-0.9, 0.9), u = ni(1550, 2700), l = Math.floor(ni(2, 5));
          for (let h = 0; h < l; h++) {
            let p = c + 0.46 + h * 0.19, A = u * ni(0.95, 1.09);
            this.tone(this.air, d, p, 0.12, 9e-3, A, A * 1.38, "sine", 0.033), this.tone(this.air, d, p + 0.075, 0.115, 6e-3, A * 1.38, A * 0.89, "sine", 0.018);
          }
        }
        for (; this.next < c + 0.21; ) this.music && this.next >= this.rest && this.measure(this.next, this.step, t, s), this.step++, this.next += o.pulse * (s ? 0.89 : 1);
      }
    }
    measure(e, t, n, s) {
      let { midi: r, scale: o, strains: a, pulse: f } = this.theme, c = f * (s ? 0.89 : 1), d = t % 6, u = Math.floor(t / 6) % 8, l = Math.floor(t / 48), h = pb[l % pb.length];
      if (h === -2 && !s) return;
      let p = a[Math.max(0, h)][u], A = (I) => r + o[(I - 1) % 7] + 12 * Math.floor((I - 1) / 7), m = +p[0], x = m < 4 ? 12 : 24, b = A(m) - x, w = [b, A(m + 4) - x, b + 12, A(m + 2) - x + 12];
      this.theme === Ta.jade && (m === 3 && (w[1] = b + 5), (m === 2 || m === 5) && (w[3] = b + 14)), this.theme === Ta.japan ? (w[1] = b + (m === 6 ? 7 : 5), w[3] = b + (m === 1 ? 14 : 12)) : this.theme === Ta.rome && (w[1] = b + 7, w[3] = r);
      let y = O6[(l + Math.floor(u / 2)) % 4][d], g = d === 0 ? 0.126 : d === 3 ? 0.086 : 0.057;
      if (e += ni(0, 0.015), y >= 0 && (d % 3 === 0 || h !== -1 && Math.random() < 0.79) && (this.lute(this.score, -0.34, e, w[y], g * ni(0.86, 1.08)), n >= 3 && d === 0 && u % 2 === 0 && this.lute(this.score, -0.17, e + 0.045, b + 12, 0.053)), d === 0 && (s || h >= 0 && (n >= 2 || u % 2 === 0))) {
        let I = P0(b - (b >= 45 ? 12 : 0));
        this.tone(this.score, -0.09, e, c * 7, 0.038, I * 0.993, I, "viol", 0.41), n >= 4 && h === 1 && w[1] === b + 7 && this.tone(this.score, 0.34, e, c * 6.5, 0.018, I * 1.505, I * 1.5, "viol", 0.47);
      }
      (s || n >= 3 && h === 2) && ((d === 0 || d === 3 || d === 5 && u % 2) && this.drum(this.score, -0.15, e, (d === 0 ? 0.105 : 0.057) * (s ? 1 : 0.55), d === 0 ? 87 : 116), s && d % 3 === 2 && this.rustle(this.score, 0.41, e, 0.21, 0.041, 2300, 0.8, 0.022));
      let T = +p[d + 1];
      if (!T || h < 0) return;
      let v = 1;
      for (; p[d + 1 + v] === "-"; ) v++;
      let S = A(T);
      if (l % 4 === 2 || s && u % 2) this.lute(this.score, 0.31, e, S, 0.104);
      else {
        let I = c * (v + 0.02), P = P0(S), k = s ? "horn" : "flute", L = ni(0.042, 0.058) * (v === 1 ? 0.76 : 1);
        this.tone(this.score, 0.22, e, I, L, P * ni(0.981, 0.998), P, k, 0.061), this.rustle(this.score, 0.22, e, I, 0.012, 1950, 1.35, 0.055, true);
      }
    }
    burst(e) {
      !e.length || !this.master || this.ctx?.state !== "running" || (this.field ??= new wf(this.ctx), this.field.play(this, e));
    }
    footfalls(e, t) {
      if (!e || !this.ctx || !this.master) return;
      let n = I0(17 / t);
      for (let s = 0; s < e.length; s++) {
        if (s) continue;
        let { x: r, n: o } = e[s];
        o && this.play(s ? "hoof" : "boot", r * 1.7 / o - 0.85, n * Math.min(0.85, 0.31 + 0.13 * Math.sqrt(o)));
      }
    }
    play(e, t = 0, n = 1) {
      if (["hoof", "charge", "dismount"].includes(e)) return;
      let s = this.ctx;
      if (!s || !this.master || !(n > 0)) return;
      let r = s.currentTime + 7e-3;
      if (r - this.last.get(e) < (G6[e] || 0.06)) return;
      this.last.set(e, r);
      let o = this.effects, a = I0(n), f = ni(0.91, 1.09), c = (m, x, b, w = 0, y = 0.8) => this.rustle(o, t, r + w, x, a * b, m * f, y), d = (m, x, b, w = 0, y = m) => this.tone(o, t, r + w, x, b * a, m * f, y * f), u = (m, x, b = 0) => {
        d(m, 0.16, x, b, m * 0.86), d(m * 2.42, 0.083, x * 0.6, b), c(m * 4, 0.12, x * 1.44, b);
      }, l = (m, x, b = 0) => {
        for (let [w, y] of [[1, 1], [1.47, 0.61], [2.56, 0.43], [3.97, 0.27]]) d(m * w, 0.78 / w, x * y, b);
        c(3200, 0.12, x * 2.3, b);
      }, h = this.theme.midi, p = (m, x, b) => m.forEach((w, y) => this.lute(o, t, r + y * x, h + w, b * a)), A = (m, x, b, w) => {
        let y = P0(h + m);
        this.tone(o, t, r + x, b, w * a, y * 0.947, y, "horn", 0.079), c(830, 0.25, w * 0.68, x);
      };
      switch (e) {
        case "click":
          u(510, 0.072);
          break;
        case "toggle":
          u(460, 0.083), u(630, 0.051, 0.055);
          break;
        case "select":
          c(1200, 0.16, 0.076), u(325, 0.061);
          break;
        case "order":
          u(270, 0.086), u(440, 0.071, 0.072), c(920, 0.25, 0.045);
          break;
        case "error":
          u(179, 0.12), u(127, 0.11, 0.136);
          break;
        case "build":
          u(193, 0.16), u(338, 0.116, 0.18), c(490, 0.43, 0.14, 0.13);
          break;
        case "complete":
          u(244, 0.11), p([-12, -5, 0], 0.139, 0.165);
          break;
        case "train":
          c(820, 0.42, 0.087), p([-5, 0], 0.105, 0.144);
          break;
        case "tech":
          p([0, 7, 12, 14, 19], 0.092, 0.115);
          break;
        case "age":
          p([-12, -5, 0, 7, 12], 0.13, 0.16), A(-5, 0.21, 0.51, 0.095), A(0, 0.67, 1.69, 0.1);
          break;
        case "alarm":
          A(-5, 0, 0.55, 0.15), A(-5, 0.49, 0.89, 0.16);
          break;
        case "horn":
          A(-12, 0, 0.54, 0.132), A(-5, 0.42, 1.33, 0.13);
          break;
        case "victory":
          this.rest = r + 5, p([-12, -5, 0, 4, 7, 12], 0.155, 0.15), A(-5, 0, 0.61, 0.125), A(0, 0.55, 0.48, 0.14), A(4, 0.96, 0.46, 0.126), A(7, 1.37, 2.78, 0.118), A(0, 1.37, 2.91, 0.11);
          break;
        case "defeat":
          this.rest = r + 5, A(0, 0, 0.9, 0.123), A(-2, 0.74, 0.88, 0.113), A(-5, 1.51, 2.38, 0.12), A(-12, 1.6, 2.8, 0.1), this.drum(o, t, r + 1.6, 0.19 * a, 75);
          break;
        case "charge":
          this.drum(o, t, r, 0.26 * a, 74);
          for (let m of [0, 1, 2, 3]) u(113 + m * 7, 0.082, m * 0.055);
          c(212, 0.74, 0.26);
          break;
        case "brace":
          u(122, 0.176), l(438, 0.085, 0.03), l(615, 0.04, 0.13);
          break;
        case "flank":
          c(555, 0.28, 0.19), u(147, 0.124, 0.07);
          break;
        case "boot":
          c(ni(220, 320), 0.11, 0.076), c(ni(1e3, 1650), 0.12, 0.038, 0.019), d(ni(83, 110), 0.09, 0.018, 3e-3, 67);
          break;
        case "hoof":
          u(ni(95, 132), 0.049), c(421, 0.121, 0.046, 0.021), u(ni(139, 182), 0.025, ni(0.044, 0.074));
          break;
        case "block":
          u(ni(173, 220), 0.095), l(ni(547, 726), 0.034, 7e-3), c(1200, 0.17, 0.054, 0.069);
          break;
        case "melee":
          c(930, 0.19, 0.11), l(ni(740, 1120), 0.049, 0.045), u(202, 0.076, 0.045);
          break;
        case "bow":
          c(2800, 0.255, 0.086), d(315, 0.174, 0.068, 0.013, 137), c(940, 0.31, 0.071, 0.07);
          break;
        case "siege":
          this.drum(o, t, r, 0.184 * a, 73), c(173, 0.98, 0.43), u(224, 0.085, 0.18);
          break;
        case "hit":
          u(140, 0.098), c(465, 0.25, 0.127);
          break;
        case "fall":
        case "dismount": {
          let m = e === "dismount" ? 1.45 : 1;
          c(1270, 0.31, 0.065), c(357, 0.41, 0.15 * m, 0.21), u(ni(110, 160), 0.081 * m, 0.36), l(ni(590, 730), 0.018, 0.45), u(174, 0.04, 0.54);
          break;
        }
        case "wreck":
          c(274, 0.9, 0.27);
          for (let m = 0; m < 6; m++) u(ni(112, 263), 0.091 - m * 9e-3, m * 0.138);
          l(453, 0.035, 0.31);
          break;
        case "collapse":
          c(134, 1.94, 0.61), c(435, 1.47, 0.28, 0.14);
          for (let m = 0; m < 9; m++) u(ni(84, 326), 0.09 - m * 7e-3, m * ni(0.087, 0.16));
          break;
        case "wood":
          u(254, 0.098), c(1200, 0.24, 0.052, 0.017);
          break;
        case "stone":
          u(375, 0.077), l(1333, 0.028), c(2270, 0.18, 0.07, 0.046);
          break;
        case "coin":
          l(1720, 0.03), l(2130, 0.026, 0.067);
          break;
      }
    }
  };