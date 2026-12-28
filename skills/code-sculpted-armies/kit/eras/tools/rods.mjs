// A man as rods, and how near two rods come: for every check that asks where his limbs are
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], cl = (v) => Math.max(0, Math.min(1, v))
export function segSeg(a, b, c, e) { const u = sub(b, a), v = sub(e, c), w = sub(a, c), A = dot(u, u) || 1e-9, E = dot(v, v) || 1e-9, f = dot(v, w), q = dot(u, w), m = dot(u, v), D = A * E - m * m; let s = D > 1e-6 ? cl((m * f - q * E) / D) : 0, t = (m * s + f) / E; if (t < 0) t = 0, s = cl(-q / A); else if (t > 1) t = 1, s = cl((m - q) / A); return [Math.hypot(...sub(add(a, u, s), add(c, v, t))), add(a, u, s)] }
// ----- a man as rods: [name, from, to, radius] -----
export const rodsOf = (J) => (d) => {
  const B = d.B, at = (i, q = J[i]) => [0, 4, 8].map((r) => B[i * 12 + r] * q[0] + B[i * 12 + r + 1] * q[1] + B[i * 12 + r + 2] * q[2] + B[i * 12 + r + 3]), L = [['trunk', at(0), at(3), 12], ['head', at(4, [0, 168, 0]), at(4, [0, 172, 0]), 10]]
  for (const [s, k, a, l] of [['L', 1, 5, 11], ['R', -1, 8, 14]]) L.push(['upper arm ' + s, at(a), at(a + 1), 4.4], ['forearm ' + s, at(a + 1), at(a + 2), 3.6], ['thigh ' + s, at(l), at(l + 1), 7], ['shin ' + s, at(l + 1), at(l + 2), 5], ['foot ' + s, at(l + 2, [k * 10, 5, -3]), at(l + 2, [k * 10.6, 4, 14]), 3.6])
  // (who has fallen: the rifle is where it fell. The place in his hands was asked for before, and rifles stuck in walls unseen)
  const r = d.rf, W = r.out?.W, G = r.out?.G; if (r.dead && r.dead.GX.every(Number.isFinite) && !r.crew) L.push(['rifle', [...r.dead.GX.slice(0, 3)], [...r.dead.GX.slice(3, 6)], 2]); else if (W && G && r.gun.low?.length && !(r.crew && !r.stow)) { const p = (q) => [0, 1, 2].map((c) => G[c] + W[c] * q[0] + W[3 + c] * q[1] + W[6 + c] * q[2]); L.push(['rifle', p([0, r.gun.butt[1], 5]), p(r.gun.muzzle), 2]) }
  return [L, { L: at(7, [0.242 * 5.6 + J[7][0], J[7][1] - 5.43, J[7][2]]), R: at(10, [J[10][0] - 0.242 * 5.6, J[10][1] - 5.43, J[10][2]]) }]
}
