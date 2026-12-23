  // ===== The shadows of the men are cut from a coarser cloth =====
  // A shadow on the grass is a soft shape of a few pixels, so the sun does not need every fold: a close-up throws the shadow of
  // the play level, the play level the shadow of the far one. Both shapes lie in the same page (one draw for each page as
  // before); only the list of what to draw is another one while the shadow map is painted.
  {
    const add = v0.prototype.add, finish = v0.prototype.finish, before = zc.prototype.onBeforeShadow;
    // The coarser partner of a shape, if it is known by now and much smaller
    const lesser = (g) => {
      const piece = knPieces.get(g.userData.piece), level = piece?.cut ? piece.cut.indexOf(g) : -1; if (level < 1) return null;
      const under = level > 1 ? 1 : 0, less = piece.cut[under] || knCut(piece, under);
      return less.index.count < g.index.count * 0.85 ? less : null;
    };
    const list = function (page) {
      const m = page.mesh, info = m._geometryInfo, inst = m._instanceInfo, bytes = m._multiDrawBytesPerElement, n = m._multiDrawStarts.length;
      page.S?.length === n || (page.S = new Int32Array(n), page.N = new Int32Array(n));
      let w = 0;
      for (let i = 0; i < inst.length; i++) if (inst[i].visible && inst[i].active) { const id = inst[i].geometryIndex, g = info[page.shade[id] ?? id]; page.S[w] = g.start * bytes, page.N[w++] = g.count; }
      page.stale = false;
    };
    // A shape comes into the page together with its partner. It remembers its place, so the next man who wears it finds it at once.
    const enter = function (book, n, more) {
      const less = n.userData.piece ? lesser(n) : null, l = book.pages.at(-1), u = less ? less.attributes.position.count : 0, h = less ? less.index.count : 0;
      // No room for both: the last page counts as full, and add() opens a new one
      const full = l && less && (l.mesh.unusedVertexCount < n.attributes.position.count + u || l.mesh.unusedIndexCount < n.index.count + h);
      full && Object.defineProperty(l.mesh, "unusedVertexCount", { value: 0, configurable: true });
      add.call(book, n, ...more);
      full && delete l.mesh.unusedVertexCount;
      const { page, id } = book.parts.get(n), m = page.mesh;
      if (!page.shade) {
        page.shade = [], page.book = book;
        m.onBeforeShadow = function (...a) { before.apply(this, a), (page.stale || page.S?.length !== this._multiDrawStarts.length) && list(page), page.keep = [this._multiDrawStarts, this._multiDrawCounts], this._multiDrawStarts = page.S, this._multiDrawCounts = page.N; };
        m.onAfterShadow = function () { page.keep && ([this._multiDrawStarts, this._multiDrawCounts] = page.keep, page.keep = null); };
      }
      less && m.unusedVertexCount >= u && m.unusedIndexCount >= h && (page.shade[id] = m.addGeometry(less)), page.stale = true;
      n.inPage = { page, id };
    };
    v0.prototype.add = function (n, matrix, base, army, seed, state) {
      const r = n.inPage;
      if (r === undefined || r.page.book !== this) return enter(this, n, [matrix, base, army, seed, state]);
      // The same as add() in 05-view.js, without a search and a check for each of some thousand pieces
      const o = r.page, a = r.id, f = o.mesh, c = o.current, d = o.count++;
      if (d === f.instanceCount) d === f.maxInstanceCount && f.setInstanceCount(d * 2), f.addInstance(a);
      else d >= o.drawn && f.setVisibleAt(d, true), c[d] !== a && (f.setGeometryIdAt(d, a), f._visibilityChanged = true);
      c[d] = a;
      const e = matrix.elements, M = f._matricesTexture.image.data, C = f._colorsTexture.image.data, k = d * 4;
      for (let i = 0, j = d * 16; i < 16; i++) M[j + i] = e[i];
      C[k] = base, C[k + 1] = army, C[k + 2] = seed, C[k + 3] = state, state > 0 && (o.chosen = true);
    };
    // All shapes of one man at once, with the places his kit remembers (knDraw, 04z-troops.js). e: the matrix they share
    v0.prototype.wear = function (kit, e, base, army, seed, state) {
      const { pages, ids } = kit;
      let o = null, f, c, M, C;
      for (let n = 0; n < pages.length; n++) {
        if (pages[n] !== o) o = pages[n], f = o.mesh, c = o.current, state > 0 && (o.chosen = true);
        const a = ids[n], d = o.count++;
        if (d === f.instanceCount) d === f.maxInstanceCount && f.setInstanceCount(d * 2), f.addInstance(a);
        else d >= o.drawn && f.setVisibleAt(d, true), c[d] !== a && (f.setGeometryIdAt(d, a), f._visibilityChanged = true);
        c[d] = a, M = f._matricesTexture.image.data, C = f._colorsTexture.image.data;
        const j = d * 16, k = d * 4;
        M[j] = e[0], M[j + 1] = e[1], M[j + 2] = e[2], M[j + 3] = e[3], M[j + 4] = e[4], M[j + 5] = e[5], M[j + 6] = e[6], M[j + 7] = e[7], M[j + 8] = e[8], M[j + 9] = e[9], M[j + 10] = e[10], M[j + 11] = e[11], M[j + 12] = e[12], M[j + 13] = e[13], M[j + 14] = e[14], M[j + 15] = e[15];
        C[k] = base, C[k + 1] = army, C[k + 2] = seed, C[k + 3] = state;
      }
    };
    v0.prototype.finish = function () {
      const old = this.pages.length > 4 ? this.pages.slice() : null;
      for (const p of this.pages) p.count && (p.mesh._matricesTexture.needsUpdate = true, p.mesh._colorsTexture.needsUpdate = true);
      finish.call(this);
      for (const p of this.pages) p.mesh._visibilityChanged && (p.stale = true);
      // A page that was given back is no place any more
      if (old) for (const p of old) this.pages.includes(p) || (p.book = null, this.age = (this.age || 0) + 1);
    };
    const reset = v0.prototype.reset;
    v0.prototype.reset = function () { for (const p of this.pages) p.book = null; this.age = (this.age || 0) + 1, reset.call(this); };
    // Pages twice as large, because each holds two shapes: as many draws as before
    T6 = 393216;
  }
