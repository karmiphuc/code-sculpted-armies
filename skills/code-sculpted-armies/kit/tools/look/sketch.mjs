// A drawing without a browser: the real vertices on the real bones, plain colours, one light. Seconds, not minutes, and no graphics card.
// For working on poses. It proves how a man holds himself, not how he looks: end with stance.mjs in real Chrome.
// node tools/look/sketch.mjs OUT REALM:KIND:ACT[:PHASE[:SEED]] [more men ...] [option=value ...]        writes out/look/sketch/OUT.png
//   ACT    any movement of clip.mjs. "stands" gives every way this trade has to stand
//   PHASE  0 to n-1, default the middle. "*" gives every phase, 0/3/5 these
//   n=8 phases   turns=0/35/90/180 one row for each: 0 he faces the viewer, 35 a little to his right hand side, 180 his back   pitch=0.35 (0.765: the game's camera, 1.45: from above)
//   trail=1 the way of the weapon's point (yellow), of the fist (red) and of the pelvis (blue) up to this moment: one dot every 60th of a second, so wide gaps are fast
//   cell=220x300   zoom=1   up=88 middle of the picture in cm   far=1 the coarse cut   seed=7   src=DIR
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { root } from '../core.mjs'
import { openGame, fit, place } from './gauge.mjs'

const args = process.argv.slice(2), opt = Object.fromEntries(args.filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])), [name = 'page', ...words] = args.filter((a) => !/^\w+=/.test(a))
const [cw, ch] = (opt.cell || '220x300').split('x').map(Number), turns = (opt.turns || '0/35/90/180').split('/').map(Number), pitch = +(opt.pitch || 0.35), N = +(opt.n || 8), game = openGame(opt.src || 'src'), S = 2
const dyes = { vale: 0x2f58a8, fjord: 0xa02c28, dune: 0xc98a1e, jade: 0x1f7a52, japan: 0x4b2f7a, france: 0x27438f, spain: 0xb0481e, rome: 0x18757a }, lin = (v) => Math.pow(v / 255, 2.2)
if (opt.js) game.X(opt.js)
const men = [], trails = new Map()
for (const w of words) {
  const [realm, kind, act, phase = String(N >> 1), seed = opt.seed || 7] = w.split(':'), d = game.G.rig(game.G.make(realm, kind, +seed)), acts = act === 'stands' ? game.G.acts(d).filter((a) => a.startsWith('stand')) : [act]
  for (const a of acts) for (const p of phase === '*' ? Array.from({ length: N }, (_, i) => i) : phase.split('/').map(Number)) men.push({ realm, kind, act: a, phase: p, seed: +seed })
}
const W = cw * men.length * S, H = ch * turns.length * S, img = new Float32Array(W * H * 3), deep = new Float32Array(W * H).fill(-1e9)
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = (y * W + x) * 3, g = (Math.floor(x / cw / S) + Math.floor(y / ch / S)) % 2 ? 0.105 : 0.12; img[k] = g * 0.95, img[k + 1] = g * 1.15, img[k + 2] = g * 0.75 }
const L = (() => { const v = [-0.45, 0.78, 0.44], l = Math.hypot(...v); return v.map((q) => q / l) })()
men.forEach((m, col) => {
  const F = fit(game, m.realm, m.kind, { seed: m.seed, near: opt.far !== '1' }), { d } = F
  try { game.G.play(F.actor, m.act, N, (n) => { if (n === m.phase) throw 'here' }, null) } catch (e) { if (e !== 'here') throw e }
  place(F, d.B, F.V)
  let trail = null
  if (opt.trail) { // played once more from the start, 60 pictures a second
    const key = [m.realm, m.kind, m.act, m.seed].join(); trail = trails.get(key)
    if (!trail) { const H = fit(game, m.realm, m.kind, { seed: m.seed }), e = H.d; let all = 0; game.G.play(H.actor, m.act, 4, () => {}, (dt) => { all += dt }); const n = Math.round(all * 60), q = fit(game, m.realm, m.kind, { seed: m.seed }), D = q.d, bar = game.X('knBars')[D.c.prop] || [0, 70], P = []; const at = (i, p) => { const k = i * 12, B = D.B; return [0, 4, 8].map((r) => B[k + r] * p[0] + B[k + r + 1] * p[1] + B[k + r + 2] * p[2] + B[k + r + 3]) }; game.G.play(q.actor, m.act, n, (i, p) => P.push([p, at(21, [0, bar[1], 0]), at(21, [0, 0, 0]), at(0, [0, 94, 0]), at(22, [0, 0, 0])]), null); trails.set(key, trail = P) }
  }
  const V = F.V, dye = dyes[m.realm], D = [lin(dye >> 16), lin(dye >> 8 & 255), lin(dye & 255)], big = d.spec ? (d.spec.trunk ? 430 : 300) : 205, k = ch * S / big * +(opt.zoom || 1), up = +(opt.up || (d.spec ? 120 : 88))
  const colour = new Float32Array(F.total * 3)
  for (const e of F.pieces) { const C = e.g.C; for (let v = 0; v < e.g.A.length; v++) { const q = C[v * 4 + 3], o = (e.at + v) * 3; for (let c = 0; c < 3; c++) colour[o + c] = C[v * 4 + c] * (1 - q + q * D[c]) } }
  const shown = new Uint8Array(F.total); for (const e of F.pieces) shown.fill(game.G.shown(d, e.q) === false ? 0 : 1, e.at, e.at + e.g.A.length)
  turns.forEach((turn, row) => {
    const a = turn * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cp = Math.cos(pitch), sp = Math.sin(pitch), x0 = (col + 0.5) * cw * S, y0 = (row + 0.5) * ch * S, X = new Float32Array(F.total), Y = new Float32Array(F.total), Z = new Float32Array(F.total)
    for (let v = 0; v < F.total; v++) { const x = V[v * 3], y = V[v * 3 + 1] - up, z = V[v * 3 + 2], rx = x * ca + z * sa, rz = z * ca - x * sa; X[v] = x0 + rx * k, Y[v] = y0 - (y * cp - rz * sp) * k, Z[v] = y * sp + rz * cp }
    const l = col * cw * S, r = l + cw * S - 1, t = row * ch * S, b = t + ch * S - 1
    for (let i = 0; i < F.tris.length; i += 3) {
      const p = F.tris[i], q = F.tris[i + 1], s = F.tris[i + 2]; if (!shown[p]) continue
      const area = (X[q] - X[p]) * (Y[s] - Y[p]) - (X[s] - X[p]) * (Y[q] - Y[p]); if (Math.abs(area) < 1e-4) continue
      const ux = V[q * 3] - V[p * 3], uy = V[q * 3 + 1] - V[p * 3 + 1], uz = V[q * 3 + 2] - V[p * 3 + 2], vx = V[s * 3] - V[p * 3], vy = V[s * 3 + 1] - V[p * 3 + 1], vz = V[s * 3 + 2] - V[p * 3 + 2]
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const n = Math.hypot(nx, ny, nz) || 1; nx /= n, ny /= n, nz /= n
      let rx = nx * ca + nz * sa, rz = nz * ca - nx * sa; if (ny * sp + rz * cp < 0) rx = -rx, ny = -ny, rz = -rz // seen from its lit side
      const light = 0.34 + 0.18 * ny + 1.05 * Math.max(0, rx * L[0] + ny * L[1] + rz * L[2]), cr = [0, 1, 2].map((c) => (colour[p * 3 + c] + colour[q * 3 + c] + colour[s * 3 + c]) / 3 * light)
      const xa = Math.max(l, Math.floor(Math.min(X[p], X[q], X[s]))), xb = Math.min(r, Math.ceil(Math.max(X[p], X[q], X[s]))), ya = Math.max(t, Math.floor(Math.min(Y[p], Y[q], Y[s]))), yb = Math.min(b, Math.ceil(Math.max(Y[p], Y[q], Y[s])))
      for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
        const px = x + 0.5, py = y + 0.5, w1 = ((px - X[p]) * (Y[s] - Y[p]) - (X[s] - X[p]) * (py - Y[p])) / area, w2 = ((X[q] - X[p]) * (py - Y[p]) - (px - X[p]) * (Y[q] - Y[p])) / area, w0 = 1 - w1 - w2; if (w0 < 0 || w1 < 0 || w2 < 0) continue
        const z = Z[p] * w0 + Z[q] * w1 + Z[s] * w2, o = y * W + x; if (z <= deep[o]) continue
        deep[o] = z, img[o * 3] = cr[0], img[o * 3 + 1] = cr[1], img[o * 3 + 2] = cr[2]
      }
    }
    if (trail) for (const [p, ...Q] of trail) { if (p > (m.phase + 0.5) / N + 1e-6) break
      Q.slice(0, +opt.trail > 1 ? 4 : 3).forEach((q, i) => { const c = [[1, 0.8, 0.05], [1, 0.08, 0.05], [0.1, 0.5, 1], [0.1, 0.9, 0.3]][i], y = q[1] - up, rx = q[0] * ca + q[2] * sa, rz = q[2] * ca - q[0] * sa, X = Math.round(x0 + rx * k), Y = Math.round(y0 - (y * cp - rz * sp) * k), w = 2
        for (let b1 = -w; b1 <= w; b1++) for (let a1 = -w; a1 <= w; a1++) { const X1 = X + a1, Y1 = Y + b1; if (X1 < l || X1 > r || Y1 < t || Y1 > b) continue; const o = (Y1 * W + X1) * 3; img[o] = c[0], img[o + 1] = c[1], img[o + 2] = c[2] } }) }
  })
})
// Dark where a surface lies far behind its neighbour: arms stand out from the chest
const w = W / S, h = H / S, raw = Buffer.alloc(h * (w * 3 + 1))
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  let e = 1; const o = (y * S) * W + x * S; for (const n of [o - 2, o + 2, o - 2 * W, o + 2 * W]) if (deep[n] > deep[o] + 5) e = 0.45
  for (let c = 0; c < 3; c++) { let v = 0; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) v += img[(o + j * W + i) * 3 + c]; raw[y * (w * 3 + 1) + 1 + x * 3 + c] = Math.max(0, Math.min(255, 255 * Math.pow(Math.max(0, v / S / S * e), 1 / 2.2))) }
}
const crc = (b) => { let c = ~0; for (const v of b) { c ^= v; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xedb88320 : 0) } return ~c >>> 0 }, chunk = (t, d) => { const o = Buffer.alloc(12 + d.length); o.writeUInt32BE(d.length), o.write(t, 4), d.copy(o, 8), o.writeUInt32BE(crc(o.subarray(4, 8 + d.length)), 8 + d.length); return o }, head = Buffer.alloc(13); head.writeUInt32BE(w), head.writeUInt32BE(h, 4), head[8] = 8, head[9] = 2
const f = path.resolve(root, 'out/look/sketch', name + '.png'); fs.mkdirSync(path.dirname(f), { recursive: true }), fs.writeFileSync(f, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]))
console.log(f, men.length, 'men')
