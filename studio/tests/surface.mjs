// Sample the bare, posed mesh, including every later deformation of the
// skin. Query only the front patch. At the jaw hinge the skin naturally
// turns backwards and a single-valued depth ceases to make sense.
import { openGame } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { candidate } from '../build.mjs'
import path from 'node:path'
const { X } = openGame(path.join(candidate, 'out/eras-src'))
const inspect = X(`(plate,effort,portrait,shade,groom)=>{
 const p=new KnPen(2)
 Object.assign(studioCut,{on:true,bind:portrait,portrait,effort,study:!groom,uncover:true})
 p.studioFace={plate,sitter:11}
 studioHead(p,{skin:0x958271,hair:0x694922,style:0})
 if(shade)p.normals()
 return {I:p.I,P:p.P,U:p.U,N:p.N,X:p.X,K:p.K,field:shade?p.shelter(null):null}
}`)

export function skinProbe(id, { effort = 0, portrait = true, shade = false, groom = false } = {}) {
  const { I, P, U, N, X, K, field } = inspect(id, effort, portrait, shade, groom)
  const chart = (i) => Math.abs(((U[2 * i] + 300 + 640 + 32) % 64) - 32)
  const buckets = new Map()
  let faces = 0,
    turned = 0,
    minimum = Infinity,
    contact = 0,
    low = 1,
    high = 0,
    samples = 0
  const valid = (i) => U[2 * i] < -260 && chart(i) < 10
  for (let i = 0; i < I.length; i += 3) {
    const a = I[i],
      b = I[i + 1],
      c = I[i + 2]
    if (!valid(a) || !valid(b) || !valid(c)) continue
    const h = (U[a * 2 + 1] % 32) + 152
    if (h < (groom ? 152.31 : 154.46) || h > 171.24) continue
    const r = a * 3,
      u = b * 3,
      v = c * 3
    const x = (P[r] + P[u] + P[v]) / 3
    if (Math.abs(x) > 6.1 || (!groom && h < 155.52 && Math.abs(x) > 3.169)) continue
    const dx = P[u] - P[r],
      dy = P[u + 1] - P[r + 1],
      dz = P[u + 2] - P[r + 2]
    const qx = P[v] - P[r],
      qy = P[v + 1] - P[r + 1],
      qz = P[v + 2] - P[r + 2]
    const d = dx * qy - dy * qx
    if (!(d > 0)) turned++
    faces++
    minimum = Math.min(minimum, d / Math.hypot(d, dy * qz - dz * qy, dz * qx - dx * qz))
    if (field && Math.abs(x) < 4.53 && h >= 159 && h <= 165.7) {
      const w = field[a]
      low = Math.min(low, w)
      high = Math.max(high, w)
      samples++
      if (w < 0.82) contact++
    }
    const tri = [P[r], P[r + 1], P[r + 2], dx, dy, dz, qx, qy, qz, d]
    const top = Math.floor(Math.max(P[r + 1], P[u + 1], P[v + 1]))
    for (let j = Math.floor(Math.min(P[r + 1], P[u + 1], P[v + 1])); j <= top; j++) {
      if (!buckets.has(j)) buckets.set(j, [])
      buckets.get(j).push(tri)
    }
  }
  function at(x, y) {
    for (const t of buckets.get(Math.floor(y)) || []) {
      const u = x - t[0],
        v = y - t[1]
      const s = (u * t[7] - v * t[6]) / t[9]
      const r = (v * t[3] - u * t[4]) / t[9]
      if (s >= -1e-8 && r >= -1e-8 && r + s <= 1 + 1e-8) return t[2] + s * t[5] + r * t[8]
    }
    return NaN
  }
  return { faces, turned, minimum, at, low, high, contact, samples, P, U, N, X, I, K }
}
