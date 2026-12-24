// The body under and in the clothes, without a browser: how thick he is, and what his joints do when they bend.
// node tools/look/body.mjs girths [REALM:KIND ...]            girths, widths and lengths from slices of the real mesh, against a strong man of 175
// node tools/look/body.mjs bend NAME REALM:KIND ... [option=value ...]   each man in the pose of the bench, one joint bent step by step, drawn close. Writes out/look/body/NAME.png
//   joint=elbow|knee|step|overhead|side|forward|wrist|roll|nod|turn|tilt   (step: thigh lifted and knee bent, roll: the hand turns along the forearm)
//   angles=0/45/90/130   turns=90 seen from (90 his left side, 0 front, 180 back)   src=DIR   against=DIR draws that one above each row
//   zoom=1   cell=230x230   far=1 the coarse cut   pitch=0   bare=1 only skin and hose: no plates, no coat
// node tools/look/body.mjs pose NAME REALM:KIND:ACT:PHASE ... joint=elbowR up=0  the same close drawing of a real movement (joint: which joint stands in the middle)
// node tools/look/body.mjs patches [REALMS] [KINDS] [acts=bind,stand1,attack1,run] [src=DIR] [against=DIR] [top=40] [far=1]
//   what comes through: islands of a lower layer in the middle of the layer over it (a shirt in a jerkin, a boot in a puttee), in square cm seen from six sides
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { root } from '../core.mjs'
import { openGame, fit, place } from './gauge.mjs'

const args = process.argv.slice(2), opt = Object.fromEntries(args.filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])), [what = 'girths', ...words] = args.filter((a) => !/^\w+=/.test(a))
const { hypot, sin, cos, PI, max, min, abs } = Math, S = 2, rad = PI / 180
const dyes = { vale: 0x2f58a8, fjord: 0xa02c28, dune: 0xc98a1e, jade: 0x1f7a52, japan: 0x4b2f7a, france: 0x27438f, spain: 0xb0481e, rome: 0x18757a }, lin = (v) => Math.pow(v / 255, 2.2)

// ----- Bones of the bench: every bone at rest, then one joint bent -----
const mul = (a, b) => { const o = new Float64Array(12); for (let r = 0; r < 3; r++) { for (let c = 0; c < 3; c++) o[r * 4 + c] = a[r * 4] * b[c] + a[r * 4 + 1] * b[4 + c] + a[r * 4 + 2] * b[8 + c]; o[r * 4 + 3] = a[r * 4] * b[3] + a[r * 4 + 1] * b[7] + a[r * 4 + 2] * b[11] + a[r * 4 + 3] } return o }
const about = (j, axis, a, lift = [0, 0, 0]) => { const l = hypot(...axis), [x, y, z] = axis.map((v) => v / l), c = cos(a), s = sin(a), k = 1 - c, R = [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k]; const o = new Float64Array(12); for (let r = 0; r < 3; r++) o[r * 4] = R[r * 3], o[r * 4 + 1] = R[r * 3 + 1], o[r * 4 + 2] = R[r * 3 + 2], o[r * 4 + 3] = j[r] + lift[r] - R[r * 3] * j[0] - R[r * 3 + 1] * j[1] - R[r * 3 + 2] * j[2]; return o }
export function bench(J, n, joint, deg) {
  const B = new Float32Array(n * 12), a = deg * rad, put = (list, M) => { for (const b of list) { const k = b * 12, now = Float64Array.from(B.subarray(k, k + 12)); B.set(mul(M, now), k) } }
  for (let i = 0; i < n; i++) B[i * 12] = B[i * 12 + 5] = B[i * 12 + 10] = 1
  const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], fore = [0.242, -0.970, 0], up = 3 * min(1, max(0, (deg - 60) / 90))
  if (joint === 'elbow') put([6, 7], about(J[6], [0.970, 0.242, 0], -a)), put([9, 10], about(J[9], [0.970, -0.242, 0], -a))
  else if (joint === 'knee') put([12, 13], about(J[12], X, a)), put([15, 16], about(J[15], X, a))
  else if (joint === 'step') { put([12, 13], about(J[12], X, a * 1.25)), put([11, 12, 13], about(J[11], X, -a)), put([17], about(J[17], X, -a * 0.97)), put([18], about(J[18], X, a * 0.1)) }
  else if (joint === 'overhead' || joint === 'forward') put([5, 6, 7], about(J[5], X, -a, [0, up, 0])), put([8, 9, 10], about(J[8], X, -a, [0, up, 0]))
  else if (joint === 'side') put([5, 6, 7], about(J[5], Z, a, [0, up, 0])), put([8, 9, 10], about(J[8], Z, -a, [0, up, 0]))
  else if (joint === 'wrist') put([7], about(J[7], [0.970, 0.242, 0], -a)), put([10], about(J[10], [0.970, -0.242, 0], -a))
  else if (joint === 'roll') { put([7], about(J[7], fore, a)), put([10], about(J[10], [-0.242, -0.970, 0], -a)), put([6], about(J[6], fore, a * 0.5)), put([9], about(J[9], [-0.242, -0.970, 0], -a * 0.5)) }
  else if (['nod', 'turn', 'tilt'].includes(joint)) { const A = joint === 'nod' ? X : joint === 'turn' ? Y : Z; put([4, 25], about(J[3], A, a / 2)), put([3], about(J[3], A, a / 2)); const q = [J[4][0], J[4][1], J[4][2], 1], k = 36, p = [0, 4, 8].map((r) => B[k + r] * q[0] + B[k + r + 1] * q[1] + B[k + r + 2] * q[2] + B[k + r + 3]); put([4, 25], about(p, A, a / 2)) }
  else throw new Error('no such joint: ' + joint)
  return B
}
export const middle = { elbow: 6, knee: 12, step: 11, overhead: 5, forward: 5, side: 5, wrist: 7, roll: 7, nod: 3, turn: 3, tilt: 3 }

// ----- A close drawing with smooth light -----
export function draw(cells, { cw = 230, ch = 230, cols, pitch = 0, file }) {
  const rows = Math.ceil(cells.length / cols), W = cw * cols * S, H = ch * rows * S, img = new Float32Array(W * H * 3), deep = new Float32Array(W * H).fill(-1e9), L = [-0.42, 0.62, 0.66]
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = (y * W + x) * 3, g = (Math.floor(x / cw / S) + Math.floor(y / ch / S)) % 2 ? 0.105 : 0.12; img[k] = g * 0.95, img[k + 1] = g * 1.15, img[k + 2] = g * 0.75 }
  cells.forEach(({ F, V, turn, at, zoom = 1, hide, dye }, n) => {
    const col = n % cols, row = Math.floor(n / cols), a = turn * rad, ca = cos(a), sa = sin(a), cp = cos(pitch), sp = sin(pitch), k = ch * S / 62 * zoom, x0 = (col + 0.5) * cw * S, y0 = (row + 0.5) * ch * S, D = [lin(dye >> 16), lin(dye >> 8 & 255), lin(dye & 255)]
    const colour = new Float32Array(F.total * 3); for (const e of F.pieces) { const C = e.g.C; for (let v = 0; v < e.g.A.length; v++) { const q = C[v * 4 + 3], o = (e.at + v) * 3; for (let c = 0; c < 3; c++) colour[o + c] = C[v * 4 + c] * (1 - q + q * D[c]) } }
    // Normals of the bent sheet, with its seams closed
    const N = new Float32Array(F.total * 3), T = F.tris, key = F.seam ??= seams(F)
    for (let i = 0; i < T.length; i += 3) { const p = T[i] * 3, q = T[i + 1] * 3, s = T[i + 2] * 3, ux = V[q] - V[p], uy = V[q + 1] - V[p + 1], uz = V[q + 2] - V[p + 2], vx = V[s] - V[p], vy = V[s + 1] - V[p + 1], vz = V[s + 2] - V[p + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (const j of [p, q, s]) { const o = key[j / 3] * 3; N[o] += x, N[o + 1] += y, N[o + 2] += z } }
    const X = new Float32Array(F.total), Y = new Float32Array(F.total), Z = new Float32Array(F.total)
    for (let v = 0; v < F.total; v++) { const x = V[v * 3] - at[0], y = V[v * 3 + 1] - at[1], z = V[v * 3 + 2] - at[2], rx = x * ca + z * sa, rz = z * ca - x * sa; X[v] = x0 + rx * k, Y[v] = y0 - (y * cp - rz * sp) * k, Z[v] = y * sp + rz * cp }
    const l = col * cw * S, r = l + cw * S - 1, t = row * ch * S, b = t + ch * S - 1
    for (let i = 0; i < T.length; i += 3) {
      const p = T[i], q = T[i + 1], s = T[i + 2]; if (hide[p]) continue
      const area = (X[q] - X[p]) * (Y[s] - Y[p]) - (X[s] - X[p]) * (Y[q] - Y[p]); if (abs(area) < 1e-4) continue
      const xa = max(l, Math.floor(min(X[p], X[q], X[s]))), xb = min(r, Math.ceil(max(X[p], X[q], X[s]))), ya = max(t, Math.floor(min(Y[p], Y[q], Y[s]))), yb = min(b, Math.ceil(max(Y[p], Y[q], Y[s])))
      if (xa > xb || ya > yb) continue
      const kp = key[p] * 3, kq = key[q] * 3, ks = key[s] * 3, un = (o) => { const l = hypot(N[o], N[o + 1], N[o + 2]) || 1; return [N[o] / l, N[o + 1] / l, N[o + 2] / l] }, np = un(kp), nq = un(kq), ns = un(ks)
      for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
        const px = x + 0.5, py = y + 0.5, w1 = ((px - X[p]) * (Y[s] - Y[p]) - (X[s] - X[p]) * (py - Y[p])) / area, w2 = ((X[q] - X[p]) * (py - Y[p]) - (px - X[p]) * (Y[q] - Y[p])) / area, w0 = 1 - w1 - w2; if (w0 < 0 || w1 < 0 || w2 < 0) continue
        const z = Z[p] * w0 + Z[q] * w1 + Z[s] * w2, o = y * W + x; if (z <= deep[o]) continue
        deep[o] = z
        let nx = np[0] * w0 + nq[0] * w1 + ns[0] * w2, ny = np[1] * w0 + nq[1] * w1 + ns[1] * w2, nz = np[2] * w0 + nq[2] * w1 + ns[2] * w2; const n = hypot(nx, ny, nz) || 1; nx /= n, ny /= n, nz /= n
        let rx = nx * ca + nz * sa, rz = nz * ca - nx * sa; if (ny * sp + rz * cp < 0) rx = -rx, ny = -ny, rz = -rz
        const light = 0.26 + 0.14 * ny + 1.05 * max(0, rx * L[0] + ny * L[1] + rz * L[2]); for (let c = 0; c < 3; c++) img[o * 3 + c] = (colour[p * 3 + c] * w0 + colour[q * 3 + c] * w1 + colour[s * 3 + c] * w2) * light
      }
    }
  })
  const w = W / S, h = H / S, raw = Buffer.alloc(h * (w * 3 + 1))
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let e = 1; const o = (y * S) * W + x * S; for (const n of [o - 2, o + 2, o - 2 * W, o + 2 * W]) if (deep[n] > deep[o] + 4) e = 0.5
    for (let c = 0; c < 3; c++) { let v = 0; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) v += img[(o + j * W + i) * 3 + c]; raw[y * (w * 3 + 1) + 1 + x * 3 + c] = max(0, min(255, 255 * Math.pow(max(0, v / S / S * e), 1 / 2.2))) }
  }
  const crc = (b) => { let c = ~0; for (const v of b) { c ^= v; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xedb88320 : 0) } return ~c >>> 0 }, chunk = (t, d) => { const o = Buffer.alloc(12 + d.length); o.writeUInt32BE(d.length), o.write(t, 4), d.copy(o, 8), o.writeUInt32BE(crc(o.subarray(4, 8 + d.length)), 8 + d.length); return o }, head = Buffer.alloc(13); head.writeUInt32BE(w), head.writeUInt32BE(h, 4), head[8] = 8, head[9] = 2
  fs.mkdirSync(path.dirname(file), { recursive: true }), fs.writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]))
}
function seams(F) {
  const o = new Uint32Array(F.total), at = new Map()
  for (const e of F.pieces) for (let v = 0; v < e.g.A.length; v++) { const i = e.at + v, k = e.at + ',' + e.g.G[v] + ',' + Math.round(F.P[i * 3] * 20) + ',' + Math.round(F.P[i * 3 + 1] * 20) + ',' + Math.round(F.P[i * 3 + 2] * 20), q = at.get(k); q === undefined ? (at.set(k, i), o[i] = i) : o[i] = q }
  return o
}
// Weapons, shields and what hangs from the hand are not drawn on the bench
const away = (F, bare) => { const h = new Uint8Array(F.total); for (let v = 0; v < F.total; v++) { const p = F.part[v]; (F.A[v] >= 21 && F.A[v] < 25 || ['weapon', 'shield', 'bow', 'string', 'arrow', 'bolt', 'xstring', 'flag', 'second axe', 'falcon', 'pack'].includes(p) || bare && (/knCoat|knGirdle|knBelt|knArmour|knGreaves|knPauldron|knTasset|knCape|knMantle|knTabard|knStrap|knScabbard|knCuirass/.test(F.who[v]))) && (h[v] = 1) } return h }

const games = {}, open = (dir) => games[dir] ??= openGame(dir)
if (what === 'bend' || what === 'pose') {
  const [name, ...men] = words, [cw, ch] = (opt.cell || '230x230').split('x').map(Number), dirs = [...(opt.against ? [opt.against] : []), opt.src || 'src'], joint = opt.joint || (what === 'bend' ? 'elbow' : 'elbowR'), angles = (opt.angles || '0/45/90/130').split('/').map(Number), turns = (opt.turns || '90').split('/').map(Number), cells = []
  for (const turn of turns) for (const dir of dirs) for (const m of men) {
    const [realm, kind, act, phases = '3', seed = opt.seed || 7] = m.split(':'), game = open(dir), F = fit(game, realm, kind, { seed: +seed, near: opt.far !== '1' }), hide = away(F, opt.bare), J = game.T.J, dye = dyes[realm]
    if (what === 'bend') for (const a of angles) { const B = bench(J, 60, joint, a), V = new Float32Array(F.total * 3); place(F, B, V); const c = middle[joint]; cells.push({ F, V, turn, hide, dye, zoom: +(opt.zoom || 1), at: joint === 'step' ? [9, 72, 8] : [J[c][0] * (opt.both ? 0 : 1), J[c][1] + (+opt.up || 0), J[c][2]] }) }
    else for (const phase of phases.split('/').map(Number)) {
      try { game.G.play(F.actor, act, +(opt.n || 8), (n) => { if (n === phase) throw 'here' }, null) } catch (e) { if (e !== 'here') throw e }
      const B = F.d.B, V = new Float32Array(F.total * 3), b = { elbowL: 6, elbowR: 9, kneeL: 12, kneeR: 15, shoulderL: 5, shoulderR: 8, wristL: 7, wristR: 10, neck: 3, hips: 0 }[joint], k = b * 12, q = J[b]; place(F, B, V)
      const face = opt.face ? Math.atan2(B[2], B[10]) / rad : 0 // turns are seen from his hips
      cells.push({ F, V, turn: turn - face, hide, dye, zoom: +(opt.zoom || 1), at: [0, 4, 8].map((r) => B[k + r] * q[0] + B[k + r + 1] * q[1] + B[k + r + 2] * q[2] + B[k + r + 3]) })
    }
  }
  const cols = +(opt.cols || cells.length / turns.length / dirs.length), file = path.resolve(root, 'out/look/body', name + '.png')
  draw(cells, { cw, ch, cols, pitch: +(opt.pitch || 0), file }), console.log(file, cells.length, 'cells,', cols, 'in a row')
}
// ----- The tape: a slice through one kind of sheet, and the string round it -----
if (what === 'girths') {
  const CM = 175 / 178, list = words.length ? words : ['vale:militia', 'rome:guard', 'vale:archer', 'fjord:raider', 'dune:archer', 'jade:archer', 'japan:yumi', 'france:archer', 'spain:crossbow'], game = open(opt.src || 'src'), J = game.T.J
  const real = { thigh: 59, knee: 38, calf: 39, ankle: 23, 'upper arm': 33, elbow: 28, forearm: 29, wrist: 17.5, neck: 39 }, rows = {}
  const tape = (F, axisA, axisB, t, test) => {
    const a = J[axisA], b = J[axisB], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = hypot(...d), u = d.map((v) => v / l), x = hypot(u[1], u[0]) > 0.1 ? [u[1], -u[0], 0] : [1, 0, 0], m = hypot(...x), X = x.map((v) => v / m), Z = [u[1] * X[2] - u[2] * X[1], u[2] * X[0] - u[0] * X[2], u[0] * X[1] - u[1] * X[0]], q = a.map((v, i) => v + d[i] * t), pts = []
    for (let i = 0; i < F.tris.length; i += 3) { const v = [F.tris[i], F.tris[i + 1], F.tris[i + 2]]; if (!v.every(test)) continue; const h = v.map((k) => (F.P[k * 3] - q[0]) * u[0] + (F.P[k * 3 + 1] - q[1]) * u[1] + (F.P[k * 3 + 2] - q[2]) * u[2]); for (let c = 0; c < 3; c++) { const e = (c + 1) % 3; if (h[c] * h[e] >= 0) continue; const s = h[c] / (h[c] - h[e]), p = [0, 1, 2].map((k) => F.P[v[c] * 3 + k] + (F.P[v[e] * 3 + k] - F.P[v[c] * 3 + k]) * s - q[k]), r = [p[0] * X[0] + p[1] * X[1] + p[2] * X[2], p[0] * Z[0] + p[1] * Z[1] + p[2] * Z[2]]; hypot(...r) < 16 && pts.push(r) } }
    if (pts.length < 6) return null
    pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]); const half = (P) => { const o = []; for (const p of P) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (p[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (p[0] - o.at(-2)[0]) <= 0) o.pop(); o.push(p) } return o.slice(0, -1) }, H = [...half(pts), ...half(pts.reverse())]
    return CM * H.reduce((s, p, i) => s + hypot(p[0] - H[(i + 1) % H.length][0], p[1] - H[(i + 1) % H.length][1]), 0)
  }
  console.log('girth in cm on a man of 175, over what he wears there\n' + ''.padEnd(18) + Object.entries(real).map(([k]) => k.padStart(10)).join('') + '\n' + 'real, strong man'.padEnd(18) + Object.values(real).map((v) => String(v).padStart(10)).join(''))
  for (const m of list) {
    const [realm, kind] = m.split(':'), F = fit(game, realm, kind, {}), limb = (v) => /knLimb$/.test(F.who[v]), mine = (lo, hi) => (v) => limb(v) && F.part[v] !== 'pauldron' && F.P[v * 3] > 0 && (F.A[v] >= lo && F.A[v] <= hi || F.B[v] >= lo && F.B[v] <= hi), leg = mine(11, 13), arm = mine(5, 7)
    const g = [tape(F, 11, 12, 0.30, leg), tape(F, 11, 12, 1, leg), tape(F, 12, 13, 0.30, leg), tape(F, 12, 13, 0.92, leg), tape(F, 5, 6, 0.5, arm), tape(F, 5, 6, 1, arm), tape(F, 6, 7, 0.22, arm), tape(F, 6, 7, 0.95, arm), tape(F, 3, 4, 0.6, (v) => F.part[v] === 'face')]
    console.log(m.padEnd(18) + g.map((v) => (v ? v.toFixed(1) : '-').padStart(10)).join(''))
  }
  const T = game.T.torso, at = (y) => { let i = 0; while (i < T.length - 2 && T[i + 1][0] < y) i++; const t = (y - T[i][0]) / (T[i + 1][0] - T[i][0]); return T[i].map((v, k) => v + (T[i + 1][k] - v) * t) }, ring = (y) => { const [, w, f, b] = at(y); let s = 0, o = null; for (let i = 0; i <= 90; i++) { const a = i / 90 * 2 * PI, p = [w * sin(a), (cos(a) > 0 ? f : b) * cos(a)]; o && (s += hypot(p[0] - o[0], p[1] - o[1])), o = p } return s * CM }
  console.log(`trunk under the clothes: waist ${ring(108).toFixed(0)} (86), hips ${ring(92).toFixed(0)} (98), chest ${ring(133).toFixed(0)} (104). Joints: shoulder ${(J[5][0] * 2 * CM).toFixed(1)} apart, hip ${(J[11][1] * CM).toFixed(0)} high, knee ${(J[12][1] * CM).toFixed(0)}, ankle ${(J[13][1] * CM).toFixed(1)}`)
}

// ----- Patches: where a lower layer comes through the one over it -----
function patches(F, V, out, note) {
  const T = F.tris, scale = 1.25, W = 180, H = 250, layer = F.layer ??= (() => { const names = new Map(), o = new Int32Array(F.total); for (const e of F.pieces) for (let v = 0; v < e.g.A.length; v++) { const i = e.at + v, C = e.g.C, k = F.who[i] + '|' + e.g.M[v] + '|' + [0, 1, 2].map((c) => Math.round(Math.cbrt(C[v * 4 + c]) * 12)).join(',') + '|' + Math.round(C[v * 4 + 3] * 3); names.has(k) || names.set(k, names.size); o[i] = names.get(k) } F.layerNames = [...names.keys()]; return o })(), hide = F.hide ??= away(F)
  for (let side = 0; side < 6; side++) {
    const a = side * PI / 3 + 0.2, ca = cos(a), sa = sin(a), cp = cos(0.45), sp = sin(0.45), X = new Float32Array(F.total), Y = new Float32Array(F.total), Z = new Float32Array(F.total), px = Array.from({ length: W * H }, () => null)
    const c = [0, 0, 0]; for (let k = 0; k < 3; k++) c[k] = V[F.mid * 3 + k]
    for (let v = 0; v < F.total; v++) { const x = V[v * 3] - c[0], y = V[v * 3 + 1] - 88, z = V[v * 3 + 2] - c[2], rx = x * ca + z * sa, rz = z * ca - x * sa; X[v] = W / 2 + rx * scale, Y[v] = H / 2 - (y * cp - rz * sp) * scale, Z[v] = y * sp + rz * cp }
    for (let i = 0; i < T.length; i += 3) {
      const p = T[i], q = T[i + 1], s = T[i + 2]; if (hide[p]) continue
      const area = (X[q] - X[p]) * (Y[s] - Y[p]) - (X[s] - X[p]) * (Y[q] - Y[p]); if (abs(area) < 1e-4) continue
      const xa = max(0, Math.ceil(min(X[p], X[q], X[s]) - 0.5)), xb = min(W - 1, Math.floor(max(X[p], X[q], X[s]) - 0.5)), ya = max(0, Math.ceil(min(Y[p], Y[q], Y[s]) - 0.5)), yb = min(H - 1, Math.floor(max(Y[p], Y[q], Y[s]) - 0.5))
      for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) { const ax = x + 0.5, ay = y + 0.5, w1 = ((ax - X[p]) * (Y[s] - Y[p]) - (X[s] - X[p]) * (ay - Y[p])) / area, w2 = ((X[q] - X[p]) * (ay - Y[p]) - (ax - X[p]) * (Y[q] - Y[p])) / area; if (w1 < 0 || w2 < 0 || w1 + w2 > 1) continue; (px[y * W + x] ??= []).push(Z[p] * (1 - w1 - w2) + Z[q] * w1 + Z[s] * w2, layer[p]) }
    }
    const top = new Int32Array(W * H).fill(-1), z = new Float32Array(W * H); for (let o = 0; o < W * H; o++) if (px[o]) { let b = -1e9; for (let k = 0; k < px[o].length; k += 2) if (px[o][k] > b) b = px[o][k], top[o] = px[o][k + 1]; z[o] = b }
    const seen = new Uint8Array(W * H)
    for (let o = 0; o < W * H; o++) {
      if (seen[o] || top[o] < 0) continue
      const list = [o], L = top[o], ring = new Map(); seen[o] = 1; let around = 0
      for (let n = 0; n < list.length; n++) { const e = list[n], x = e % W; for (const d of [x ? -1 : 0, x < W - 1 ? 1 : 0, -W, W]) { const g = e + d; if (g < 0 || g >= W * H || g === e) continue; if (top[g] === L) { if (!seen[g]) seen[g] = 1, list.push(g) } else { around++; if (top[g] < 0) continue; const deeper = abs(z[g] - z[e]) < 1.4 && px[g].some((v, k) => k % 2 === 1 && v === L && px[g][k - 1] < z[g] && px[g][k - 1] > z[g] - 2.5); deeper && ring.set(top[g], (ring.get(top[g]) || 0) + 1) } } }
      if (list.length > 110 || list.length < 2) continue
      const [outer, n] = [...ring].sort((a, b) => b[1] - a[1])[0] || []; if (!n || n < around * 0.72) continue
      const short = (l) => F.layerNames[l].split('|')[0].replace(/^knSuit\.\w+>|>knCoat1$/g, ''), k = short(L) + '  through  ' + short(outer), e = out.get(k) || out.set(k, { sum: 0, men: new Set(), worst: 0, at: '' }).get(k), cm = list.length / scale / scale
      e.sum += cm, e.men.add(F.realm + ' ' + F.kind), cm > e.worst && (e.worst = cm, e.at = `${F.realm} ${F.kind} ${note} side ${side}`)
    }
  }
}
if (what === 'patches') {
  const list = (s) => (!s || s === '-' ? null : s.split(',')), [realms, kinds] = words.map(list), acts = (opt.acts || 'bind,stand1,attack1,run').split(','), all = {}
  for (const dir of [...(opt.against ? [opt.against] : []), opt.src || 'src']) {
    const game = open(dir), out = all[dir] = new Map(); let men = 0
    for (const r of realms || game.realms) for (const k of game.G.kinds(r)) {
      if (kinds && !kinds.includes(k)) continue
      const F = fit(game, r, k, { near: opt.far !== '1' }); if (F.d.spec) continue
      men++, F.mid = 0; for (let v = 0; v < F.total; v++) if (F.A[v] === 0) { F.mid = v; break }
      for (const act of acts) {
        const V = new Float32Array(F.total * 3)
        if (act === 'bind') { place(F, bench(game.T.J, 60, 'elbow', 0), V), patches(F, V, out, act); continue }
        if (!game.G.acts(F.d).includes(act)) continue
        game.G.play(F.actor, act, 4, (n) => { if (n === 0 || n === 2) place(F, F.d.B, V), patches(F, V, out, act + ':' + n) }, null)
      }
    }
    const rows = [...out].sort((a, b) => b[1].sum - a[1].sum), sum = rows.reduce((n, r) => n + r[1].sum, 0)
    console.log(`${dir}: ${men} men, ${(sum / men).toFixed(1)} square cm of patches for each man (all sides and poses added)`)
    if (dir === (opt.src || 'src')) for (const [k, e] of rows.slice(0, +(opt.top || 40))) console.log(`${e.sum.toFixed(0).padStart(7)} ${String(e.men.size).padStart(4)} men  worst ${e.worst.toFixed(0).padStart(4)}  ${k}   [${e.at}]`)
  }
}
