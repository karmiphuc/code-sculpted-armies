  // A second test object of eras/tools/faults.mjs: a field pump, two men, a lever, a rod and a tap that move. No part of the kit. An outside tester built it from docs/ADD-AN-OBJECT.md
  var rfPumpAt = { piv: [0, 102, -10], bar: -44, swing: 0.1, every: 1.6, from: 1.2, to: 7.0, tap: [-12, 60, 9], knob: 6, open: [2.0, 2.8] };
  var rfPumpLever = (t) => rfPumpAt.swing * Math.sin((t - rfPumpAt.from) / rfPumpAt.every * knTau) * knSmooth(rfPumpAt.from, rfPumpAt.from + 0.4, t) * (1 - knSmooth(rfPumpAt.to - 0.4, rfPumpAt.to, t));
  var rfPumpTap = (t) => 1.2 * knSmooth(rfPumpAt.open[0], rfPumpAt.open[1], t);
  function rfPump(p) {
    const n = p.far ? 7 : 12, T = rfPumpAt, [px, py, pz] = T.piv, [tx, ty, tz] = T.tap;
    // Base, body, the pipe out to the right, the pail under it
    p.on(0).use("wood", 0x6a5a3a), p.box(0, 3, 0, 46, 6, 40), p.use("paint", 0x5b6447), p.tube([[0, 6, 0], [0, 8, 0], [0, 78, 0], [0, 80, 0]], [9, 7, 7, 8], { seg: n, cap: "bt" });
    p.use("steel", 0x596066), p.tube([[0, 80, 0], [0, 84, 0]], 3, { seg: n, cap: "bt" });
    p.use("paint", 0x525a40), p.tube([[-6, 50, 0], [tx, 50, 0], [tx - 6, 50, 0], [tx - 6, 40, 0]], 2.4, { seg: 8, cap: "bt" });
    p.use("steel", 0x8d9499), p.tube([[tx - 6, 0, 0], [tx - 6, 0.6, 0], [tx - 6, 24, 0]], [7, 7.5, 9], { seg: n, cap: "b" });
    // The fork that carries the lever
    p.use("paint", 0x525a40), p.box(0, 76, -8, 5, 5, 6); for (const k of [-1, 1]) p.box(k * 2.6, (74 + py + 2) / 2, pz, 1.4, py + 2 - 74, 4);
    // The tap: a spindle up from the pipe, behind it the bar he steadies himself by
    p.use("steel", 0x8d9499), p.tube([[tx, 50, 0], [tx, 50, tz], [tx, ty - 5, tz]], 1.6, { seg: 8, cap: "bt" });
    p.use("paint", 0x525a40), p.tube([[-5, 58, -5], [-13, 58, -11], [-13, 66, -11], [-13, 74, -11], [-5, 74, -5]], 1.5, { seg: 8, cap: "bt" }), rfMark(p, "steady", [-13, 66, -11], { bar: [0, 1, 0], from: [-1, 0, 0], r: 1.5 });
    // The lever turns on bone 1 about its pin: the cross bar both hands work
    p.on(1).use("steel", 0x8d9499), p.tube([[-4.5, py, pz], [4.5, py, pz]], 1.0, { seg: 8, cap: "bt" }), p.tube([[0, py, 1], [0, py, T.bar]], 1.4, { seg: 8, cap: "bt" });
    p.use("bone", 0x2b2f2c), p.tube([[-19, py, T.bar], [19, py, T.bar]], 1.6, { seg: n, cap: "bt" });
    rfMark(p, "barL", [10, py, T.bar], { bar: [-1, 0, 0], from: [0, 0.3, -1], r: 1.6 }), rfMark(p, "barR", [-10, py, T.bar], { bar: [1, 0, 0], from: [0, 0.3, -1], r: 1.6 });
    // The rod goes down into the body on bone 2
    p.on(2).use("steel", 0xb4bbbe), p.tube([[0, 72, 0], [0, py, 0]], 1.0, { seg: 8, cap: "bt" });
    // The tap handle turns on bone 3 about its spindle: an arm and a knob a fist closes round
    p.on(3).use("steel", 0x596066), p.tube([[tx, ty - 5, tz], [tx, ty - 3, tz]], 2.2, { seg: 8, cap: "bt" }), p.box(tx - T.knob / 2, ty - 3.6, tz, T.knob + 2, 1.2, 2);
    p.use("bone", 0x2b2f2c), p.tube([[tx - T.knob, ty - 4, tz], [tx - T.knob, ty + 6, tz]], 1.6, { seg: 10, cap: "bt" }), rfMark(p, "tap", [tx - T.knob, ty + 1, tz], { bar: [0, 1, 0], from: [-1, 0.3, 0], r: 1.6 });
  }
  rfObject("rfPump", {
    build: rfPump, touch: "solid",
    grips: { barL: { hand: "L" }, barR: { hand: "R" }, tap: { hand: "R" }, steady: { hand: "L" } }, openings: "none",
    moves: { lever: { bone: 1, how: "up and down about its pin, 3.4 cm at the bar" }, rod: { bone: 2, how: "1 cm up and down with the lever" }, tap: { bone: 3, how: "a fifth of a turn when he opens it" } },
    stands: {
      pumper: { at: [0, -82], faces: 0, role: "mortar", plan: "pumpWork", left: "barL", right: "barR", works: [1.0, 7.0], hands: ["grip", "grip"] },
      tapman: { at: [-50, 0], faces: 90, role: "mortar", plan: "pumpTap", left: "steady", right: "tap", works: [1.8, 7.0], hands: ["grip", "grip"] },
    },
  });
  rfPropMoves.rfPump = (B, t) => { const a = rfPumpLever(t), T = rfPumpAt; knPut(B, 1, rfRot(a, 0, 0), T.piv, T.piv); B[2 * 12 + 7] = 10 * Math.sin(a); const c = [T.tap[0], T.tap[1], T.tap[2]]; knPut(B, 3, rfRot(0, rfPumpTap(t), 0), c, c); };
  { const L = rfHandTables, R = rfRightTables;
    L.pump = [rfFrom(0), [0.5, 8, "barL", 9], [0.8, 8, "barL"], [8, 8, "barL"]], R.pump = [rfFrom(1), [0.5, 8, "barR", 9], [0.8, 8, "barR"], [8, 8, "barR"]]; rfStays.add("pump");
    L.tapman = [rfFrom(0), [0.5, 8, "steady", 9], [0.8, 8, "steady"], [8, 8, "steady"]], R.tapman = [rfFrom(1), [0.5, 8, "tap", 9], [0.8, 8, "tap"], [8, 8, "tap"]]; rfStays.add("tapman");
    rfPlans.pumpWork = [[0, "duty", "rfPump.pumper", [], []], [0.02, "hand", "pump"], [0.02, "right", "pump"], [8, "end"]];
    rfPlans.pumpTap = [[0, "duty", "rfPump.tapman", [], []], [0, "post", "kneel"], [0.95, "hand", "tapman"], [0.95, "right", "tapman"], [8, "end"]];
  }
