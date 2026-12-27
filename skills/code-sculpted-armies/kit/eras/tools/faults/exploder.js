  // The test object of eras/tools/faults.mjs: a blasting machine, fired with both hands on its T-handle. It is no part of the kit: faults.mjs lays it beside the bundled source,
  // breaks it in many ways and asks ready.mjs. An outside tester built it from docs/ADD-AN-OBJECT.md alone
  var rfExploderAt = { top: 36, bar: 64, press: 3.0, down: 6 };
  function rfExploder(p) {
    const n = p.far ? 6 : 10, T = rfExploderAt;
    p.on(0).use("wood", 0x6a5a3a), p.box(0, T.top / 2, 0, 20, T.top, 14), p.use("steel", 0x596066), p.box(0, T.top + 0.6, 0, 21, 1.2, 15), p.tube([[0, T.top, 0], [0, T.top + 5, 0]], 2.4, { seg: n, cap: "bt" });
    p.use("steel", 0x8d9499), p.tube([[8, 30, 7.5], [8, 30, 9.5]], 1.2, { seg: 8, cap: "bt" }), p.tube([[-8, 30, 7.5], [-8, 30, 9.5]], 1.2, { seg: 8, cap: "bt" });
    // The plunger moves on bone 1: shaft and the bar both hands press
    p.on(1).use("steel", 0x8d9499), p.tube([[0, T.top - 8, 0], [0, T.bar, 0]], 1.1, { seg: 8, cap: "bt" }), p.use("bone", 0x2b2f2c), p.tube([[-16, T.bar, 0], [16, T.bar, 0]], 1.6, { seg: n, cap: "bt" });
    rfMark(p, "barL", [9, T.bar, 0], { bar: [-1, 0, 0], from: [0, 0.5, -1], r: 1.6 }), rfMark(p, "barR", [-9, T.bar, 0], { bar: [1, 0, 0], from: [0, 0.5, -1], r: 1.6 });
  }
  rfObject("rfExploder", {
    build: rfExploder, touch: "solid",
    grips: { barL: { hand: "L" }, barR: { hand: "R" } }, openings: "none",
    moves: { plunger: { bone: 1, how: "6 cm down when he fires" } },
    stands: { firer: { at: [8, -34], faces: 0, role: "mortar", plan: "exploderFire", left: "barL", right: "barR", works: [1.0, 5.0], hands: ["grip", "grip"] } },
  });
  rfPropMoves.rfExploder = (B, t) => { B[12 + 7] = -rfExploderAt.down * knSmooth(rfExploderAt.press, rfExploderAt.press + 0.3, t); };
  { const L = rfHandTables, R = rfRightTables;
    L.blast = [rfFrom(0), [0.5, 8, "barL", 9], [0.8, 8, "barL"], [6, 8, "barL"]], R.blast = [rfFrom(1), [0.5, 8, "barR", 9], [0.8, 8, "barR"], [6, 8, "barR"]]; rfStays.add("blast");
    rfPlans.exploderFire = [[0, "duty", "rfExploder.firer", [], []], [0, "post", "kneel"], [0.02, "hand", "blast"], [0.02, "right", "blast"], [6, "end"]];
  }
