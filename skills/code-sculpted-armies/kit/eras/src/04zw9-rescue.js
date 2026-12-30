  // ===== Eras: a wounded man is pulled out of the fire =====
  // One takes him by both shoulder straps of his vest, the head between his forearms, and goes backwards, bent low, both arms long: that is how it is taught, and one man can do it. His heels trail, his shoulders are off the ground.
  // Scene: { plan: "haul", role: "bearer" } and { plan: "dragged", role: "wounded", ride: { on: number of the one who pulls, ahead: rfDragged, y: 0 } }
  var rfVestStrap = [14, 146, 1], rfDragged = 112; // where a strap runs over the shoulder, on the body of the wounded (bone 3); how far before him who pulls the hips of the wounded are
  {
    const L = rfHandTables, R = rfRightTables, x = 14.5, y = 41, z = 66;
    L.haul = [rfFrom(0), [0.02, 2, [x, y, z], [-1, 0.05, 0.1], [0.1, -0.75, 0.65]], [1, 2, [x, y, z], [-1, 0.05, 0.1], [0.1, -0.75, 0.65]]], R.haul = [rfFrom(1), [0.02, 2, [-x, y, z], [1, 0.05, 0.1], [-0.1, -0.75, 0.65]], [1, 2, [-x, y, z], [1, 0.05, 0.1], [-0.1, -0.75, 0.65]]];
    // He holds on to his thigh with one hand; the other arm lies beside him
    L.thigh = [rfFrom(0), [0.02, 1, [9, 99, 20], [-0.3, 0.6, 0.4], [-0.5, -0.6, -0.3]], [1, 1, [9, 99, 20], [-0.3, 0.6, 0.4], [-0.5, -0.6, -0.3]]], R.thigh = [rfFrom(1), [0.02, 1, [-6, 104, 19], [0.5, 0.6, 0.2], [0.6, -0.5, -0.2]], [1, 1, [-6, 104, 19], [0.5, 0.6, 0.2], [0.6, -0.5, -0.2]]]; ["haul", "thigh"].forEach((n) => rfStays.add(n));
    rfMoves.dragged = [[0.02, { hx: 0, hy: 11.5, hz: 0, hp: -1.12, hw: 0, hr: 0, sp: 0.22, sw: 0, sr: 0, lx: 13, ly: 7, lz: 84, lp: -1.05, lw: 0.40, lkx: 0.3, lky: 1, lkz: 0, lo: 0, rx: -15, ry: 6, rz: 78, rp: -0.95, rw: -0.45, rkx: -0.35, rky: 1, rkz: 0.1, ro: 0, np: 0.12, nw: 0, nr: -0.10 }], [0.03, {}]];
    rfPlans.haul = [[0, "hand", "haul"], [0, "right", "haul"], [0, "go", -0.5], [20, "end"]], rfPlans.dragged = [[0, "post", "dragged"], [0, "hold", "litter"], [0, "hand", "thigh"], [0, "right", "thigh"], [20, "end"]];
    // Bent far over, hips back and not much lower, so that his long arms hang before his knees: who squats for it has his thighs in the way of his arms
    { const bow = rfJolt; rfJolt = function (r, S, I, prone) { bow(r, S, I, prone); const dt = r.dtNow || 0, on = r.hand === "haul" ? 1 : 0; r.haul = r.haul == null ? on : r.haul + (on - r.haul) * (1 - Math.exp(-dt * 5)); if (r.haul < 0.004) return; S[I.hy] -= 24 * r.haul, S[I.hz] -= 15 * r.haul, S[I.hp] += 0.62 * r.haul, S[I.sp] += 0.56 * r.haul, S[I.np] = -0.55 * r.haul, S[I.hw] *= 1 - r.haul, S[I.sr] *= 1 - 0.8 * r.haul, S[I.sw] *= 1 - 0.7 * r.haul, S[I.hx] *= 1 - 0.6 * r.haul; }; }
    rsRoles.wounded = { ...rsRoles.casualty }, rsRoleKits.wounded = rsRoleKits.casualty;
  }
