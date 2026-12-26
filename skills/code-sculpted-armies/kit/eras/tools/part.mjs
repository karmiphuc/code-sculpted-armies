// One piece of kit large, with its colours, without a browser: about a second.
// node eras/tools/part.mjs OUT COLS WxH "BUILD|YAW|PITCH|CM ACROSS|CX,CY,CZ|GUN" ...   writes out/look/sketch/OUT.png
// BUILD: javascript with the pen p, e.g. rfRifleOf(p,1). GUN: name of the gun's table (rfGun, rfMG, rfDMR): puts its magazine and legs in their places. Yaw 0 looks at the front of a man, at a gun along the barrel
import { bundle } from './bundle.mjs'
import { openGame } from '../../tools/look/gauge.mjs'
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
const [out, cols, size, ...cells] = process.argv.slice(2), [w, h] = size.split('x').map(Number), S = 3, g = openGame(bundle())
g.X('globalThis.partOf_=(js,far)=>{const p=new KnPen(far?.55:1),was=rsLook;rsLook=1;try{(0,eval)&&eval(js)}finally{rsLook=was}return p}')
const C = +cols, R = Math.ceil(cells.length / C), W = w * C, H = h * R, img = Buffer.alloc(W * H * 3, 0)
cells.forEach((cell, n) => {
  const [js, yaw = 0, pitch = 0, cm = 200, at = '0,90,0', gun, far] = cell.split('|'), p = g.X('partOf_')(js, !!far), [cx, cy, cz] = at.split(',').map(Number), G = gun ? g.X(gun) : null
  const N = p.P.length / 3, V = new Float64Array(N * 3), a = yaw * Math.PI / 180, b = pitch * Math.PI / 180, k = w * S / cm, off = { 23: G?.mag, 24: G?.pod }, P = new Float64Array(N * 3)
  for (let i = 0; i < N; i++) { const o = off[p.K[i * 4]] || [0, 0, 0]; let q = [0, 1, 2].map((j) => p.P[i * 3 + j] + o[j]); if (gun) q = [q[0], q[2], q[1]]; const x = q[0] - cx, y = q[1] - cy, z = q[2] - cz, X = x * Math.cos(a) - z * Math.sin(a), Z = x * Math.sin(a) + z * Math.cos(a); P.set([X, y, Z], i * 3), V.set([w * S / 2 + X * k, h * S / 2 - (y * Math.cos(b) - Z * Math.sin(b)) * k, y * Math.sin(b) + Z * Math.cos(b)], i * 3) }
  const D = new Float32Array(w * h * S * S).fill(-1e9), B = new Float32Array(w * h * S * S * 3); for (let i = 0; i < w * h * S * S; i++) B[i * 3] = 0.24, B[i * 3 + 1] = 0.28, B[i * 3 + 2] = 0.2
  const L = [0.45, 0.72, 0.53]
  for (let t = 0; t < p.I.length; t += 3) {
    const [i, j, l] = [p.I[t], p.I[t + 1], p.I[t + 2]], x0 = V[i * 3], y0 = V[i * 3 + 1], x1 = V[j * 3], y1 = V[j * 3 + 1], x2 = V[l * 3], y2 = V[l * 3 + 1], A = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (A >= -1e-6) continue // (seen from behind)
    const u = [0, 1, 2].map((q) => P[j * 3 + q] - P[i * 3 + q]), v = [0, 1, 2].map((q) => P[l * 3 + q] - P[i * 3 + q]), m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], M = Math.hypot(...m) || 1, d = Math.max(0, (m[0] * L[0] + m[1] * L[1] + m[2] * L[2]) / M), lit = 0.42 + 0.30 * m[1] / M * 0.5 + 0.95 * d
    for (let y = Math.max(0, Math.ceil(Math.min(y0, y1, y2))); y <= Math.min(h * S - 1, Math.max(y0, y1, y2)); y++) for (let x = Math.max(0, Math.ceil(Math.min(x0, x1, x2))); x <= Math.min(w * S - 1, Math.max(x0, x1, x2)); x++) {
      const f1 = ((x - x0) * (y2 - y0) - (x2 - x0) * (y - y0)) / A, f2 = ((x1 - x0) * (y - y0) - (x - x0) * (y1 - y0)) / A, f0 = 1 - f1 - f2; if (f0 < 0 || f1 < 0 || f2 < 0) continue
      const z = V[i * 3 + 2] * f0 + V[j * 3 + 2] * f1 + V[l * 3 + 2] * f2, o = y * w * S + x; if (z <= D[o]) continue; D[o] = z
      for (let c = 0; c < 3; c++) { let q = p.C[i * 4 + c] * f0 + p.C[j * 4 + c] * f1 + p.C[l * 4 + c] * f2; if (p.K[i * 4 + 3] % 32 === 24) q *= [0.21, 0.19, 0.11][c]; /* (the print itself is made by the graphics card: here it is one olive tone) */ const dye = p.K[i * 4 + 3] % 32 === 24 ? 0 : p.C[i * 4 + 3]; q *= 1 - dye + dye * [0.075, 0.13, 0.48][c]; B[o * 3 + c] = q * lit }
    } }
  const X0 = n % C * w, Y0 = Math.floor(n / C) * h
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++) { let s = 0; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) s += B[((y * S + j) * w * S + x * S + i) * 3 + c]; img[((Y0 + y) * W + X0 + x) * 3 + c] = Math.min(255, 255 * Math.pow(Math.max(0, s / S / S), 1 / 2.2)) }
  console.log(js.slice(0, 60), p.I.length / 3, 'triangles')
})
fs.mkdirSync('out/look/sketch', { recursive: true }); const f = `out/look/sketch/${out}.ppm`; fs.writeFileSync(f, Buffer.concat([Buffer.from(`P6\n${W} ${H}\n255\n`), img]))
spawnSync('python', ['-c', `from PIL import Image;Image.open('${f}').save('${f.replace('ppm', 'png')}')`]), fs.rmSync(f)
