  // ===== Eras: the soft edge of bare earth =====
  // Every page of shapes gets a second drawing of its soil, blended over the ground (rsSoilPaint, 04zp-cloth.js). Only in scenes that have bare earth.
  {
    const finish = v0.prototype.finish; v0.prototype.finish = function () {
      finish.call(this); if (!rsSoiled) return;
      for (const p of this.pages) { const m = p.mesh; if (!m.rsEdge) { m.rsEdge = new ClGhost(m, rsSoilPaint), m.rsEdge.renderOrder = 2, m.rsEdge.receiveShadow = true, this.scene.add(m.rsEdge); const off = m.dispose; m.dispose = function () { m.rsEdge.removeFromParent(); return off.call(this); }; } m.rsEdge.visible = m.visible; }
    };
  }
