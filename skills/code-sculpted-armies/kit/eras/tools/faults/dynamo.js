  // The third test object of eras/tools/faults.mjs: a charging bench. One man lifts a battery from a trestle, sets it into its cradle and lets go; the other turns the crank.
  // No part of the kit. An outside tester built it from docs/ADD-AN-OBJECT.md; that it can be set down came after
  var rfDynamoAt = { top: 80, hub: [-30.5, 104, -3], arm: 8, cell: [18, 90.3, 0], put: 3.4, pick: 1.6, spin: 4.2, end: 9 };
  // A battery: a box with a handle over its lid. Origin its middle, the handle along z
  function rfCell(p) {
    p.use("bone", 0x2c3238), p.box(0, 0, 0, 12, 20, 26), p.use("steel", 0x8d9499), p.box(0, 10.4, 0, 12.6, 0.8, 26.6);
    p.use("brass", 0xa9673c), p.tube([[3, 10, -10], [3, 12.5, -10]], 1.0, { seg: 8, cap: "bt" }), p.tube([[-3, 10, 10], [-3, 12.5, 10]], 1.0, { seg: 8, cap: "bt" });
    p.use("steel", 0x596066), p.tube([[0, 10, -7], [0, 15, -7]], 0.7, { seg: 6, cap: "bt" }), p.tube([[0, 10, 7], [0, 15, 7]], 0.7, { seg: 6, cap: "bt" }), p.tube([[0, 15, -7.5], [0, 15, 7.5]], 1.3, { seg: 8, cap: "bt" });
    rfMark(p, "handle", [0, 15, 0], { bar: [0, 0, 1], from: [0, 1, 0], r: 1.3 });
  }
  // The trestle the batteries wait on: the first one is taken (bone 1)
  function rfCellRack(p) {
    p.on(0).use("wood", 0x7d7a4c), p.box(0, 68.5, 0, 34, 3, 20); for (const x of [-14, 14]) for (const z of [-8, 8]) p.box(x, 33.5, z, 3, 67, 3); p.box(0, 20, -8, 28, 3, 2), p.box(0, 20, 8, 28, 3, 2);
    p.on(1).at(0, 80.3, 0, 0, Math.PI / 2, 0, () => { const M = p.marks; p.marks = {}, rfCell(p), p.marks = M; }), p.on(0); rfMark(p, "slot", [0, 80.3, 0], { bar: [0, 1, 0] });
  }
  function rfDynamo(p) {
    const n = p.far ? 6 : 10, T = rfDynamoAt, [hx, hy, hz] = T.hub;
    p.on(0).use("wood", 0x6a5a3a), p.box(0, T.top - 2, 0, 76, 4, 33); for (const x of [-34, 34]) for (const z of [-13, 13]) p.box(x, (T.top - 4) / 2, z, 4, T.top - 4, 4); p.box(0, 30, 0, 66, 3, 3), p.box(-34, 30, 0, 3, 3, 24), p.box(34, 30, 0, 3, 3, 24);
    // the dynamo: housing, axle to the right, handle for the left hand on top
    p.use("paint", 0x565e44), p.box(-14, T.top + 16, 1, 28, 32, 22), p.use("steel", 0x596066), p.tube([[-14, hy, hz], [hx, hy, hz]], 2.2, { seg: n, cap: "bt" });
    p.use("steel", 0x8d9499), p.tube([[-10, T.top + 32, 5], [-10, T.top + 38, 5]], 0.8, { seg: 6, cap: "bt" }), p.tube([[6, T.top + 32, 5], [6, T.top + 38, 5]], 0.8, { seg: 6, cap: "bt" }), p.tube([[-11, T.top + 38, 5], [7, T.top + 38, 5]], 1.5, { seg: n, cap: "bt" });
    rfMark(p, "top", [-2, T.top + 38, 5], { bar: [-1, 0, 0], from: [0, 1, -0.4], r: 1.5 });
    // the crank turns on bone 1 about the hub
    p.on(1).use("steel", 0x8d9499), p.box(hx - 1.2, hy + T.arm / 2, hz, 1.4, T.arm + 4, 3), p.use("bone", 0x2b2f2c), p.tube([[hx - 1.5, hy + T.arm, hz], [hx - 13.5, hy + T.arm, hz]], 1.5, { seg: n, cap: "bt" });
    rfMark(p, "crank", [hx - 8, hy + T.arm, hz], { bar: [1, 0, 0], from: [0, 0.5, -1], r: 1.5 });
    // the cradle the battery is set into: four low walls on the bench, open above
    p.on(0).use("steel", 0x596066); for (const z of [-15.8, 15.8]) p.box(18, T.top + 4, z, 32.8, 8, 1.2); for (const x of [2.2, 33.8]) p.box(x, T.top + 4, 0, 1.2, 8, 32.8);
    rfMark(p, "bay", T.cell, { bar: [0, 1, 0] });
  }
  rfObject("rfCell", { build: rfCell, touch: "solid", rests: "hands", grips: { handle: { hand: "both" } }, stands: "none", openings: "none", moves: "none" });
  rfObject("rfCellRack", { build: rfCellRack, touch: "solid", grips: "none", stands: "none", openings: "none", places: { slot: "the battery that is taken" }, moves: { cell: { bone: 1, how: "gone once the carrier has taken it" } } });
  rfObject("rfDynamo", {
    build: rfDynamo, touch: "solid",
    grips: { top: { hand: "L" }, crank: { hand: "R" } }, openings: "none", places: { bay: "where the battery is set down" },
    moves: { crank: { bone: 1, how: "round its hub while he charges" } },
    stands: {
      cranker: { at: [-26, -35], faces: 0, role: "mortar", plan: "dynamoCrank", left: "top", right: "crank", works: [4.4, 8.6], hands: ["grip", "grip"] },
      carrier: { at: [62, 14], faces: -90, role: "mortar", plan: "dynamoBring", left: "free", right: "carries" },
    },
    beside: { rack: { thing: "rfCellRack", at: [58, -28], faces: 0 } },
  });
  var rfDynamoTurn = (t) => knTau * 0.8 * Math.max(0, Math.min(t, rfDynamoAt.end - 0.6) - rfDynamoAt.spin) * knSmooth(rfDynamoAt.spin, rfDynamoAt.spin + 0.8, t);
  rfPropMoves.rfDynamo = (B, t) => { knPut(B, 1, rfRot(rfDynamoTurn(t), 0, 0), rfDynamoAt.hub, rfDynamoAt.hub); };
  rfPropMoves.rfCellRack = (B, t) => { B[12 + 7] = t >= rfDynamoAt.pick - 1e-4 ? -500 : 0; };
  { const L = rfHandTables, R = rfRightTables, T = rfDynamoAt, slot = rfBesideAt("rfDynamo", "rack", "slot"), bay = T.cell, Y1 = [0, 1, 0], g = T.pick, c = T.put, th = [0, 0, 1], kn = [-1, 0, 0.1];
    // The battery leads: off the trestle, up, over the edge of the bench, down on it
    const way = [{ thing: "rfCell", from: g, down: c + 0.1, keys: [[g, slot, Y1, 1], [g + 0.25, slot, Y1, 1], [g + 0.75, rfAdd(slot, [0, 14, 0]), Y1], [g + 1.25, rfAdd(rfMix(slot, bay, 0.6), [0, 22, 6]), Y1], [c - 0.8, rfAdd(bay, [0, 12, 0]), Y1, 1], [c - 0.35, bay, Y1, 1], [T.end + 2, bay, Y1, 1]] }];
    R.cellBring = [rfFrom(1), [g - 0.9, 10, "handle", { i: 0, above: 20, thumb: th }, kn], [g - 0.45, 10, "handle", { i: 0, above: 9, thumb: th }, kn], [g - 0.1, 10, "handle", { i: 0, thumb: th }, kn], [c + 0.15, 10, "handle", { i: 0, thumb: th }, kn], [c + 0.45, 10, "handle", { i: 0, above: 9, thumb: th }, kn], [c + 1.1, 7, 1]]; rfStays.add("cellBring");
    L.crankHold = [rfFrom(0), [0.55, 2, [26, 128, 24], [-1, 0, 0], [0, -0.9, 0.4]], [0.9, 8, "top", 9], [1.2, 8, "top"], [T.end, 8, "top"]], R.crankTurn = [rfFrom(1), [0.7, 8, "crank", 9], [1.0, 8, "crank"], [T.end, 8, "crank"]]; rfStays.add("crankHold"), rfStays.add("crankTurn");
    rfPlans.dynamoBring = [[0, "duty", "rfDynamo.carrier", way, []], [0.02, "right", "cellBring"], [0.4, "look", -0.7], [g + 0.9, "look", 0], [T.end, "end"]];
    rfPlans.dynamoCrank = [[0, "duty", "rfDynamo.cranker", [], []], [0.02, "hand", "crankHold"], [0.02, "right", "crankTurn"], [T.end, "end"]];
  }
