// Measure the guide roots against the assembled coat triangles after
// remapping the face heights. Also verify that the underside closes,
// including shared normals and the opaque join with the body of hair.
import assert from 'node:assert/strict'
import { readings } from '../fit/readings.mjs'
import { variants } from '../fit/variants.mjs'
import { skinProbe } from './surface.mjs'
const point = (P, i) => [P[3 * i], P[3 * i + 1], P[3 * i + 2]]
const minus = ([x, y, z], [a, b, c]) => [x - a, y - b, z - c]
const dot = ([x, y, z], [a, b, c]) => x * a + y * b + z * c
function edgeDistance(d, e) {
  const t = Math.max(0, Math.min(1, dot(d, e) / (dot(e, e) || 1)))
  return Math.hypot(d[0] - t * e[0], d[1] - t * e[1], d[2] - t * e[2])
}
function distance(p, [a, b, c]) {
  const u = minus(b, a),
    v = minus(c, a),
    d = minus(p, a)
  const uu = dot(u, u),
    vv = dot(v, v),
    uv = dot(u, v),
    ud = dot(u, d),
    vd = dot(v, d)
  const det = uu * vv - uv * uv
  const s = (ud * vv - vd * uv) / det,
    t = (vd * uu - ud * uv) / det
  if (s >= 0 && t >= 0 && s + t <= 1) return Math.sqrt(Math.max(0, dot(d, d) - s * ud - t * vd))
  return Math.min(edgeDistance(d, u), edgeDistance(d, v), edgeDistance(minus(p, b), minus(c, b)))
}
function triangles(P, I, valid, tolerance = 0.366) {
  const buckets = new Map()
  for (let i = 0; i < I.length; i += 3) {
    if (!valid(I[i]) || !valid(I[i + 1]) || !valid(I[i + 2])) continue
    const tri = [0, 1, 2].map((j) => point(P, I[i + j]))
    const low = (k) => Math.floor(Math.min(...tri.map((t) => t[k])) - tolerance)
    const high = (k) => Math.floor(Math.max(...tri.map((t) => t[k])) + tolerance)
    for (let y = low(1), top = high(1); y <= top; y++) {
      for (let x = low(0), right = high(0); x <= right; x++) {
        for (let z = low(2), rear = high(2); z <= rear; z++) {
          const key = x + 32 * y + 8192 * z
          if (!buckets.has(key)) buckets.set(key, [])
          buckets.get(key).push(tri)
        }
      }
    }
  }
  return (p) => {
    const key = Math.floor(p[0]) + 32 * Math.floor(p[1]) + 8192 * Math.floor(p[2])
    return Math.min(...(buckets.get(key) || []).map((tri) => distance(p, tri)))
  }
}
let roots = 0,
  seams = 0,
  maximum = 0,
  tufts = 0,
  models = 0
for (const [id, d] of Object.entries({ ...readings, ...variants().faces })) {
  if (!d.beardShape) continue
  for (const effort of [0, 1]) {
    const { P, U, I, N, X, at } = skinProbe(id, { groom: true, effort, shade: true })
    const band = { bound: 0, silver: 32, round: 64 }[d.beardShape.style]
    const bed = (i) => U[2 * i] > 94 && U[2 * i] < 133 && U[2 * i + 1] >= band && U[2 * i + 1] <= band + 19
    const near = triangles(P, I, bed)
    const ring = new Map()
    let count = 0
    for (let i = 0; i < U.length / 2; i++) {
      const x = U[2 * i],
        y = U[2 * i + 1]
      if (bed(i) && y === band + 19) {
        const loc = Math.round(x * 10000)
        assert.ok(X[3 * i + 2] > 0.999, id + ' open seam')
        if (ring.has(loc)) {
          const a = ring.get(loc)
          assert.ok(Math.hypot(...minus(point(P, i), point(P, a))) < 0.0001, id + ' seam drift')
          assert.ok(dot(point(N, i), point(N, a)) > 0.999, id + ' seam normal')
          seams++
        } else ring.set(loc, i)
      }
      if (![79, 80, 81].includes(x) || y !== 0) continue
      const size = x === 81 ? 10 : 6
      const spot = (j) => point(P, i + 2 * j).map((p, k) => (p + P[(i + 2 * j + 1) * 3 + k]) * 0.5)
      const root = spot(0)
      if (x === 79) {
        const sink = at(root[0], root[1]) - root[2]
        assert.ok(sink > 0 && sink < 0.11, id + ' chin roots ' + sink)
        tufts++
      } else {
        const gap = near(root)
        maximum = Math.max(maximum, gap)
        assert.ok(gap < 0.06, id + ' root gap ' + gap + ' at ' + root)
        roots++
      }
      let last = root
      for (let j = 1; j <= size; j++) {
        const next = spot(j)
        assert.ok(last[1] > next[1], id + ' reversed strand')
        assert.ok(Math.hypot(...minus(next, last)) < 2.91, id + ' kink')
        last = next
      }
      assert.ok(root[1] - last[1] > 0.12, id + ' short guide')
      count++
    }
    assert.ok(ring.size === 99 && count >= 1224, id + ' missing hair')
    models++
  }
}
assert.equal(models, 10)
assert.equal(tufts, 664)
assert.equal(seams, 1000)
console.log(
  'PASS',
  roots,
  'long beard guides with downward paths, max distance to base',
  (maximum * 10).toFixed(3),
  'mm,',
  tufts,
  'chin roots,',
  seams,
  'continuous seam samples',
)

// Independently skin the jaw and short hairs at two extremes. Deliberately
// move the neck by a different angle, so a root simply bound to the head
// cannot pass by staying fixed relative to the rest of the beard.
function turnHead(P, K, spin) {
  const { cos, sin } = Math
  const poses = [0, 0, 0, -0.146 * spin, 0.414 * spin].map((a) => [cos(a), sin(a), cos(0.38 * a), sin(0.38 * a)])
  const Q = new Float64Array(P.length)
  for (let i = 0; i < P.length / 3; i++) {
    const x = P[3 * i],
      y = P[3 * i + 1] - 153,
      z = P[3 * i + 2] + 0.763
    // Match the eight-bit weight in the kit's vertex format.
    const weight = Math.round(K[4 * i + 2] * 255) / 255
    for (let j = 0; j <= 1; j++) {
      const w = j ? weight : 1 - weight
      if (!w) continue
      const [c, s, f, l] = poses[K[4 * i + j]]
      const a = c * z - s * x
      Q[3 * i] += w * (c * x + s * z)
      Q[3 * i + 1] += w * (153 + y * f - l * a)
      Q[3 * i + 2] += w * (y * l + f * a - 0.763)
    }
  }
  return Q
}
let stations = 0,
  peak = 0,
  rest = 0,
  turn = 0,
  neck = 0
for (const [id, d] of Object.entries({ ...readings, ...variants().faces })) {
  if (!d.crop && !d.shave) continue
  // Sculpting the effort expression can reject different growth candidates.
  // Rotate identical buffers for both directions within each expression.
  for (const effort of [0, 1]) {
    const { P, U, K, I } = skinProbe(id, { groom: true, effort })
    let expected = 0
    for (const spin of [0, -1, 1]) {
      const Q = spin ? turnHead(P, K, spin) : P
      // Only skin charts. No sleeve, eye, ear or hair geometry.
      const skin = (i) =>
        K[4 * i + 3] === 7 &&
        P[i * 3 + 1] < 166 &&
        (U[2 * i] < -260 || (U[2 * i] > 135 && U[2 * i] < 180 && U[2 * i + 1] > 4 && U[2 * i + 1] < 28))
      const near = triangles(Q, I, skin, 0.17)
      let n = 0,
        local = 0
      for (let i = 0; i < P.length / 3; i++) {
        const x = U[2 * i]
        if (K[4 * i + 3] !== 8 || ![76, 77, 84, 85].includes(x) || U[2 * i + 1] !== 0) continue
        const origin = point(Q, i).map((v, k) => 0.5 * (v + Q[3 * (i + 1) + k]))
        const gap = near(origin)
        assert.ok(Number.isFinite(gap), id + ' off skin at ' + origin)
        local = Math.max(local, gap)
        if (K[i * 4] !== 4) neck++
        if (spin) turn++
        else rest++
        n++
      }
      if (spin) peak = Math.max(peak, local)
      else stations = Math.max(stations, local)
      assert.ok(n >= 1000, id + ' not enough short hairs')
      if (!spin) expected = n
      else assert.equal(n, expected, id + ' lost roots')
      assert.ok(local < (spin ? 0.09 : 0.053), id + ' excessive offset on turn ' + spin + ' ' + local)
    }
  }
}
assert.equal(turn, rest * 2)
assert.ok(neck > 4000)
console.log(
  'PASS',
  rest,
  'stubble and cropped beard roots,',
  turn,
  'on opposite turns,',
  neck,
  'with neck influence. Peak mm',
  (stations * 10).toFixed(3),
  'rest,',
  (peak * 10).toFixed(3),
  'turned',
)
