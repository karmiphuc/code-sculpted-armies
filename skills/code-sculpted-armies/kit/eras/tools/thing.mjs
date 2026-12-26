// A thing by itself, from several sides, without a browser: seconds, not minutes. Look here while you build it, in the film when it is done.
// node eras/tools/thing.mjs OUT rfWreck [turns=30/150/270] [pitch=0.4] [cell=700x460] [t=0] [shots=5.2] [far=1] [from=x0,y0,z0,x1,y1,z1]    writes out/look/sketch/OUT.png
//   t, shots: its moving parts at that second. far=1: the coarse shape. from: only what lies in this box (its own cm)
import { bundle } from './bundle.mjs'
import { openGame } from '../../tools/look/gauge.mjs'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../../tools/core.mjs'
const [out, name, ...rest] = process.argv.slice(2), o = Object.fromEntries(rest.map((a) => a.split('='))), g = openGame(process.env.SRC || bundle()), X = g.X, p = X(`new KnPen(${o.far ? 0.55 : 1})`); X(name)(p)
const soil = X('knMat').soil, B = X('rfBonesOf')(name, +(o.t || 0), (o.shots || '').split(',').filter(Boolean).map(Number)), n = p.P.length / 3, V = new Float64Array(n * 3), box = o.from?.split(',').map(Number)
for (let v = 0; v < n; v++) { const b = p.K[v * 4] * 12, q = [p.P[v * 3], p.P[v * 3 + 1], p.P[v * 3 + 2]]; for (let r = 0; r < 3; r++) V[v * 3 + r] = B[b + r * 4] * q[0] + B[b + r * 4 + 1] * q[1] + B[b + r * 4 + 2] * q[2] + B[b + r * 4 + 3] }
const tris = []; for (let i = 0; i < p.I.length; i += 3) { const T = [p.I[i], p.I[i + 1], p.I[i + 2]]; if (box && !T.every((v) => [0, 1, 2].every((c) => V[v * 3 + c] >= box[c] && V[v * 3 + c] <= box[c + 3]))) continue; tris.push(T) }
const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const T of tris) for (const v of T) if (p.K[v * 4 + 3] !== soil || box) for (let c = 0; c < 3; c++) lo[c] = Math.min(lo[c], V[v * 3 + c]), hi[c] = Math.max(hi[c], V[v * 3 + c])
const mid = [0, 1, 2].map((c) => (lo[c] + hi[c]) / 2), size = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]), S = 2, [w, h] = (o.cell || '700x460').split('x').map(Number), turns = (o.turns || '30/150/270').split('/').map(Number), W = w, H = h * turns.length, img = Buffer.alloc(W * H * 3)
turns.forEach((turn, row) => {
  const A = turn * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A), t = +(o.pitch || 0.4), ct = Math.cos(t), st = Math.sin(t), k = Math.min(w / size, h / (size * 0.72)) * S, D = new Float32Array(w * h * S * S).fill(-1e9), C = new Float32Array(w * h * S * S * 3).fill(0.42), P = new Float64Array(n * 3)
  for (let v = 0; v < n; v++) { const x = V[v * 3] - mid[0], y = V[v * 3 + 1] - mid[1], z = V[v * 3 + 2] - mid[2], x1 = x * ca - z * sa, z1 = x * sa + z * ca; P[v * 3] = w * S / 2 + x1 * k, P[v * 3 + 1] = h * S / 2 - (y * ct - z1 * st) * k, P[v * 3 + 2] = (y * st + z1 * ct) * k }
  for (const [a, b, c] of tris) {
    const x0 = P[a * 3], y0 = P[a * 3 + 1], x1 = P[b * 3], y1 = P[b * 3 + 1], x2 = P[c * 3], y2 = P[c * 3 + 1], ar = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(ar) < 1e-6) continue
    const u = [x1 - x0, y1 - y0, P[b * 3 + 2] - P[a * 3 + 2]], m = [x2 - x0, y2 - y0, P[c * 3 + 2] - P[a * 3 + 2]], N = [u[1] * m[2] - u[2] * m[1], u[2] * m[0] - u[0] * m[2], u[0] * m[1] - u[1] * m[0]], l = Math.hypot(...N) || 1, f = N[2] < 0 ? -1 : 1, lit = 0.35 + 1.1 * Math.max(0, f * (N[0] * -0.5 + N[1] * -0.62 + N[2] * 0.6) / l)
    for (let y = Math.max(0, Math.ceil(Math.min(y0, y1, y2))); y <= Math.min(h * S - 1, Math.max(y0, y1, y2)); y++) for (let x = Math.max(0, Math.ceil(Math.min(x0, x1, x2))); x <= Math.min(w * S - 1, Math.max(x0, x1, x2)); x++) { const f1 = ((x - x0) * (y2 - y0) - (x2 - x0) * (y - y0)) / ar, f2 = ((x1 - x0) * (y - y0) - (x - x0) * (y1 - y0)) / ar; if (f1 < 0 || f2 < 0 || f1 + f2 > 1) continue; const z = P[a * 3 + 2] + f1 * u[2] + f2 * m[2], i = y * w * S + x; if (z <= D[i]) continue; D[i] = z; for (let e = 0; e < 3; e++) C[i * 3 + e] = p.C[a * 4 + e] * lit * 1.5 }
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let e = 0; e < 3; e++) { let s = 0; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) s += C[((y * S + j) * w * S + x * S + i) * 3 + e]; img[((row * h + y) * W + x) * 3 + e] = Math.min(255, 255 * Math.pow(s / S / S, 1 / 2.2)) }
})
const dir = path.resolve(root, 'out/look/sketch'); fs.mkdirSync(dir, { recursive: true }); const f = path.join(dir, out + '.ppm'); fs.writeFileSync(f, Buffer.concat([Buffer.from(`P6\n${W} ${H}\n255\n`), img])), spawnSync('python3', ['-c', `from PIL import Image;Image.open('${f}').save('${f.replace('.ppm', '.png')}')`]), fs.rmSync(f), console.log(f.replace('.ppm', '.png'), tris.length, 'triangles')
