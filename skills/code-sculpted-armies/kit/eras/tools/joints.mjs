// Hips, knees and ankles in degrees, as a doctor reads them: nothing else in these tools asks whether a leg that touches nothing is bent as a leg can be.
//   knee: 0 straight. flex: the thigh forward (below 0 backward), out: to the side, twist: turned round its own length, outwards above 0 (only told while the knee is bent). ankle: between shin and sole's way, 90 square, 0 toes pointed. toes: the foot turned outwards against the shin
// LIMIT: what people do in the 46 movements of the Universal Animation Library by Quaternius (CC0; walk, run, crouch, kneel, roll, sit, fall, swim), read with the same sums, and a little more:
//   (sitting on his heels a man bends the knee to 155) knee 0 to 137, flex -35 to 137, out -11 to 54, twist -45 to 34, ankle 3 to 128, toes -46 to 11
const deg = 180 / Math.PI, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], un = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l) }, cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], cl = (v) => Math.max(-1, Math.min(1, v))
export const LIMIT = { knee: [-1, 156], flex: [-40, 142], out: [-25, 62], twist: [-55, 50], ankle: [0, 138], toes: [-55, 50] }
export const legs = (B, J) => Object.fromEntries([['L', 11, 1], ['R', 14, -1]].map(([s, i, k]) => {
  const at = (b, p) => [0, 4, 8].map((c) => B[b * 12 + c] * p[0] + B[b * 12 + c + 1] * p[1] + B[b * 12 + c + 2] * p[2] + B[b * 12 + c + 3]), H = at(i, J[i]), K = at(i, J[i + 1]), A = at(i + 1, J[i + 2]), t = un(sub(K, H)), sh = un(sub(A, K)), ft = un(sub(at(i + 2, [J[i + 2][0], J[i + 2][1] - 6, J[i + 2][2] + 14]), at(i + 2, J[i + 2])))
  const ax = [0, 1, 2].map((c) => [0, 4, 8].map((r) => B[r + c])), a = ax.map((v) => dot(t, v)), knee = Math.acos(cl(dot(t, sh))) * deg, fl = Math.atan2(a[2], -a[1]), ou = Math.asin(cl(k * a[0])), o = { knee, flex: fl * deg, out: ou * deg, ankle: Math.acos(cl(dot(sh, ft))) * deg }
  if (knee > 30) { const n = un(cr(t, sh)), c = ax.map((v) => dot(n, v)), e = [Math.cos(ou), k * Math.sin(ou) * Math.cos(fl), -k * Math.sin(ou) * Math.sin(fl)]; o.twist = k * Math.atan2(dot(cr(e, c), a), dot(e, c)) * deg, o.toes = k * Math.asin(cl(dot(ft, n))) * deg }
  return [s, o]
}))
