// What is held against what is drawn: every weapon, shield and bow against the real faces of coat, skirt, cloak, leg, sleeve, helmet.
// clip.mjs tests against round limbs with a thin pad and does not see a haft that goes through a skirt. This one does.
// node tools/look/pierce.mjs [REALMS] [KINDS] [ACTS] [--top 40] [--out FILE] [--against FILE] [--phases 6] [--jobs 8] [--src DIR] [--by kind|act]
// cm in a pose = how much of its length lies more than 1.5 cm behind a drawn face. deep = how far behind it, in cm of a man of 175 cm.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'
import { root } from '../core.mjs'
import { openGame, fit, skin, CM } from './gauge.mjs'

const HELD = ['weapon', 'second axe', 'shield', 'bow'], SOLID = new Set(['coat', 'skirt', 'cloak', 'leg', 'foot', 'sleeve', 'face', 'headgear', 'pauldron', 'beast', 'trapper', 'barding'])
export const LIMIT = 1.5
const CELL = 7, SIZE = 1 << 14, REACH = 14

// Points on what he holds, and for each face of the body its part and its bone
export function prepare(F) {
  const bn = F.game.T.B, tri = [], area = F.sets.filter((s) => HELD.includes(s.name))
  for (let t = 0; t < F.tpart.length; t++) if (SOLID.has(F.tpart[t])) tri.push(t)
  const bone = (v) => (F.W[v] > 0.5 ? F.B[v] : F.A[v])
  F.pc = { tri: Int32Array.from(tri), tb: Uint8Array.from(tri, (t) => bone(F.tris[t * 3])), sets: area, head: new Int32Array(SIZE), next: new Int32Array(tri.length * 27), item: new Int32Array(tri.length * 27), seen: new Int32Array(tri.length), tick: 0, bn, rim: rims(F, tri) }
  for (const s of area) { s.along = new Float32Array(s.n); for (let i = 0; i < s.n; i++) for (let c = 0; c < 3; c++) { const v = s.idx[i * 3 + c] * 3, y = s.name === 'shield' ? 1 : 1; s.along[i] += F.P[v + y] * s.wt[i * 3 + c] } }
}
// Open edges of the cloth (hem, cuff, collar): bit 1 a-b, 2 b-c, 4 c-a. Beyond a hem there is no inside
function rims(F, tri) {
  const at = new Map(), id = new Int32Array(F.total), many = new Map(), k = (v) => { const p = v * 3; return Math.round(F.P[p] * 50) + ',' + Math.round(F.P[p + 1] * 50) + ',' + Math.round(F.P[p + 2] * 50) }
  for (const t of tri) for (let c = 0; c < 3; c++) { const v = F.tris[t * 3 + c], q = k(v); at.has(q) || at.set(q, at.size), id[v] = at.get(q) }
  const edge = (t, c) => { const a = id[F.tris[t * 3 + c]], b = id[F.tris[t * 3 + (c + 1) % 3]]; return a < b ? a * 1e6 + b : b * 1e6 + a }
  for (const t of tri) for (let c = 0; c < 3; c++) { const e = edge(t, c); many.set(e, (many.get(e) || 0) + 1) }
  return Uint8Array.from(tri, (t) => [0, 1, 2].reduce((m, c) => m | (many.get(edge(t, c)) === 1 ? 1 << c : 0), 0))
}
const hash = (x, y, z) => ((x * 73856093) ^ (y * 19349663) ^ (z * 83492791)) & (SIZE - 1)
const N = [0, 0, 0], Q = [0, 0, 0]; let onEdge = 0
// Nearest point of a face (Ericson)
function near(V, a, b, c, p) {
  const ax = V[a], ay = V[a + 1], az = V[a + 2], ex = V[b] - ax, ey = V[b + 1] - ay, ez = V[b + 2] - az, fx = V[c] - ax, fy = V[c + 1] - ay, fz = V[c + 2] - az, px = p[0] - ax, py = p[1] - ay, pz = p[2] - az
  const d1 = ex * px + ey * py + ez * pz, d2 = fx * px + fy * py + fz * pz; let u = 0, v = 0
  if (d1 <= 0 && d2 <= 0) {} else {
    const bx = px - ex, by = py - ey, bz = pz - ez, d3 = ex * bx + ey * by + ez * bz, d4 = fx * bx + fy * by + fz * bz
    if (d3 >= 0 && d4 <= d3) u = 1; else {
      const vc = d1 * d4 - d3 * d2
      if (vc <= 0 && d1 >= 0 && d3 <= 0) u = d1 / (d1 - d3); else {
        const cx = px - fx, cy = py - fy, cz = pz - fz, d5 = ex * cx + ey * cy + ez * cz, d6 = fx * cx + fy * cy + fz * cz
        if (d6 >= 0 && d5 <= d6) v = 1; else {
          const vb = d5 * d2 - d1 * d6
          if (vb <= 0 && d2 >= 0 && d6 <= 0) v = d2 / (d2 - d6); else { const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) v = (d4 - d3) / (d4 - d3 + d5 - d6), u = 1 - v; else { const k = 1 / (va + vb + vc); u = vb * k, v = vc * k } }
        }
      }
    }
  }
  onEdge = (v < 1e-6 ? 1 : 0) | (u + v > 1 - 1e-6 ? 2 : 0) | (u < 1e-6 ? 4 : 0)
  Q[0] = px - ex * u - fx * v, Q[1] = py - ey * u - fy * v, Q[2] = pz - ez * u - fz * v
  N[0] = ey * fz - ez * fy, N[1] = ez * fx - ex * fz, N[2] = ex * fy - ey * fx
  return Q[0] * Q[0] + Q[1] * Q[1] + Q[2] * Q[2]
}
// Is this point really shut in? Along the three axes, both ways, the first face it meets must show its back: 4 of 6
function shut(F, shown, p) {
  const { V, pc: { tri }, tris } = F, first = [1e9, 1e9, 1e9, 1e9, 1e9, 1e9], back = [0, 0, 0, 0, 0, 0]
  for (let i = 0; i < tri.length; i++) {
    const t = tri[i] * 3, a = tris[t] * 3, b = tris[t + 1] * 3, c = tris[t + 2] * 3
    for (let k = 0; k < 3; k++) {
      const u = (k + 1) % 3, v = (k + 2) % 3, au = V[a + u] - p[u], bu = V[b + u] - p[u], cu = V[c + u] - p[u]
      if ((au > 0 && bu > 0 && cu > 0) || (au < 0 && bu < 0 && cu < 0)) continue
      const av = V[a + v] - p[v], bv = V[b + v] - p[v], cv = V[c + v] - p[v]
      if ((av > 0 && bv > 0 && cv > 0) || (av < 0 && bv < 0 && cv < 0)) continue
      const wa = bu * cv - bv * cu, wb = cu * av - cv * au, wc = au * bv - av * bu
      if (!((wa >= 0 && wb >= 0 && wc >= 0) || (wa <= 0 && wb <= 0 && wc <= 0))) continue
      const w = wa + wb + wc; if (!w || !shown[F.owner[tris[t]]]) continue // w > 0: the face looks along +k
      const at = (V[a + k] * wa + V[b + k] * wb + V[c + k] * wc) / w - p[k], e = k * 2 + (at < 0 ? 1 : 0), l = Math.abs(at)
      if (l < first[e]) first[e] = l, back[e] = at > 0 === w > 0 ? 1 : 0
    }
  }
  return back.reduce((x, y) => x + y) >= 4
}
// One pose: put(held, part, cm of length, deepest, at)
export function pierce(F, put) {
  const { d, V, pc, tris } = F, B = d.B, { tri, tb, head, next, item, seen, bn } = pc
  skin(F, B, V)
  const shown = F.pieces.map((e) => F.game.G.shown(d, e.q)), carry = (b, p) => { const k = b * 12; return [0, 4, 8].map((r) => B[k + r] * p[0] + B[k + r + 1] * p[1] + B[k + r + 2] * p[2] + B[k + r + 3]) }
  const palms = [carry(bn.handL, F.palmL), carry(bn.handR, F.palmR)]
  // Only what is near the thing he holds
  const p = [0, 0, 0], box = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], man = box.slice(), lo = [0, 0, 0], hi = [0, 0, 0]
  for (const s of pc.sets) if (shown[F.owner[s.idx[0]]]) for (let i = 0; i < s.n * 3; i++) for (let k = 0; k < 3; k++) { const q = V[s.idx[i] * 3 + k]; q < box[k] && (box[k] = q), q > box[k + 3] && (box[k + 3] = q) }
  head.fill(-1); let m = 0
  for (let i = 0; i < tri.length; i++) {
    const t = tri[i] * 3; if (!shown[F.owner[tris[t]]]) continue
    const a = tris[t] * 3, b = tris[t + 1] * 3, c = tris[t + 2] * 3; let off = false
    for (let k = 0; k < 3; k++) { const l = Math.min(V[a + k], V[b + k], V[c + k]), h = Math.max(V[a + k], V[b + k], V[c + k]); if (l > box[k + 3] + REACH || h < box[k] - REACH) { off = true; break } lo[k] = Math.floor(l / CELL), hi[k] = Math.min(lo[k] + 2, Math.floor(h / CELL)) }
    if (off) continue
    for (let k = 0; k < 3; k++) man[k] = Math.min(man[k], lo[k] * CELL), man[k + 3] = Math.max(man[k + 3], hi[k] * CELL + CELL)
    for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) { const h = hash(x, y, z); item[m] = i, next[m] = head[h], head[h] = m++ }
  }
  for (const s of pc.sets) {
    const { n, idx, wt } = s, hit = {}
    if (!shown[F.owner[idx[0]]]) continue
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 3; k++) p[k] = V[idx[i * 3] * 3 + k] * wt[i * 3] + V[idx[i * 3 + 1] * 3 + k] * wt[i * 3 + 1] + V[idx[i * 3 + 2] * 3 + k] * wt[i * 3 + 2]
      if (p[0] < man[0] - 7 || p[1] < man[1] - 7 || p[2] < man[2] - 7 || p[0] > man[3] + 7 || p[1] > man[4] + 7 || p[2] > man[5] + 7) continue
      // where a hand holds it, it touches by right
      if ((p[0] - palms[0][0]) ** 2 + (p[1] - palms[0][1]) ** 2 + (p[2] - palms[0][2]) ** 2 < 100 || (p[0] - palms[1][0]) ** 2 + (p[1] - palms[1][1]) ** 2 + (p[2] - palms[1][2]) ** 2 < 100) continue
      let best = 1e9, bi = -1, open = false, nx = 0, ny = 0, nz = 0, qx = 0, qy = 0, qz = 0; const tick = ++pc.tick, X = Math.floor(p[0] / CELL), Y = Math.floor(p[1] / CELL), Z = Math.floor(p[2] / CELL)
      for (let r = 0; r < 3 && best > (r - 1) * (r - 1) * CELL * CELL; r++) for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) for (let z = -r; z <= r; z++) {
        if (Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) !== r) continue
        for (let e = head[hash(X + x, Y + y, Z + z)]; e >= 0; e = next[e]) {
          const j = item[e]; if (seen[j] === tick) continue; seen[j] = tick
          if (s.name === 'shield' || s.name === 'bow') { if (tb[j] === bn.foreL || tb[j] === bn.handL) continue } else if (tb[j] === bn.handR || tb[j] === bn.handL) continue
          const t = tri[j] * 3, g = near(V, tris[t] * 3, tris[t + 1] * 3, tris[t + 2] * 3, p)
          if (g > best + 0.02) continue
          const l = Math.hypot(N[0], N[1], N[2]) || 1
          if (g < best - 0.02) best = g, bi = j, open = false, nx = ny = nz = 0, qx = Q[0], qy = Q[1], qz = Q[2]
          if (onEdge & pc.rim[j]) open = true
          nx += N[0] / l, ny += N[1] / l, nz += N[2] / l
        }
      }
      if (bi < 0 || open || best > REACH * REACH) continue
      const deep = -(qx * nx + qy * ny + qz * nz) > 0 ? Math.sqrt(best) * CM : 0
      if (deep < LIMIT) continue
      const part = F.tpart[tri[bi]], e = (hit[part] ??= new Map()), bin = Math.round(s.along[i] / 3), was = e.get(bin); (!was || deep > was.deep) && e.set(bin, { deep, at: p.slice() })
    }
    for (const k in hit) { const real = [...hit[k].values()].filter((e) => shut(F, shown, e.at)); if (real.length) { const e = real.reduce((a, b) => (b.deep > a.deep ? b : a)); put(s.name, k, real.length * 3 * CM, e.deep, e.at.map((v) => +v.toFixed(0))) } }
  }
}
export function run(F, { acts, phases = 6 }) {
  const rows = [], tot = {}
  for (const act of F.game.G.acts(F.d)) {
    if (acts && !acts.some((a) => a === act || a === act.replace(/\d+$/, ''))) continue
    F.actor = F.game.G.make(F.realm, F.kind, F.seed), F.d = F.game.G.rig(F.actor)
    const m = {}; tot[act] = 0
    F.game.G.play(F.actor, act, phases, (n) => pierce(F, (held, part, cm, deep, at) => { const e = (m[held + ' / ' + part] ??= { cm: 0, deep: 0, phase: 0, phases: 0, most: 0 }); e.cm += cm, e.phases++, e.most = Math.max(e.most, cm); if (deep > e.deep) e.deep = deep, e.phase = n, e.at = at; tot[act] += cm }), null)
    for (const k in m) rows.push({ realm: F.realm, kind: F.kind, style: F.d.style, act, what: k, cm: +(m[k].cm / phases).toFixed(2), most: +m[k].most.toFixed(0), deep: +m[k].deep.toFixed(1), phase: m[k].phase, phases: m[k].phases, at: m[k].at })
  }
  return { rows, tot }
}
if (!isMainThread && workerData?.pierce) {
  const game = openGame(workerData.src)
  parentPort.on('message', ([realm, kind]) => { try { const F = fit(game, realm, kind); prepare(F); parentPort.postMessage({ realm, kind, ...run(F, workerData) }) } catch (e) { parentPort.postMessage({ realm, kind, error: e.stack.slice(0, 500) }) } })
  parentPort.postMessage('ready')
} else if (isMainThread && /pierce\.mjs$/.test(process.argv[1] || '')) {
  const words = [], o = { top: 40, phases: 6, out: 'out/look/pierce.json', src: 'src', jobs: Math.min(8, Math.max(1, os.availableParallelism() - 2)) }
  for (let a = process.argv.slice(2), i = 0; i < a.length; i++) a[i].startsWith('--') ? (o[a[i].slice(2)] = a[++i]) : words.push(a[i])
  const [realms, kinds, acts] = words.map((s) => (!s || s === '-' ? null : s.split(','))), T0 = performance.now(), game = openGame(o.src), work = []
  for (const r of realms || game.realms) for (const k of game.G.kinds(r)) (!kinds || kinds.includes(k)) && work.push([r, k])
  const total = work.length, done = await new Promise((ok) => { const res = []; for (let i = 0; i < Math.min(+o.jobs, total); i++) { const w = new Worker(new URL(import.meta.url), { workerData: { pierce: true, src: o.src, acts, phases: +o.phases } }); w.on('message', (m) => { m !== 'ready' && res.push(m); const n = work.shift(); n ? w.postMessage(n) : w.terminate(); res.length === total && ok(res) }), w.on('error', (e) => { console.error(e); process.exit(1) }) } })
  for (const d of done) d.error && console.log('FAILED', d.realm, d.kind, d.error)
  const good = done.filter((d) => !d.error).sort((a, b) => (a.realm + a.kind < b.realm + b.kind ? -1 : 1)), rows = good.flatMap((d) => d.rows), acting = good.reduce((n, d) => n + Object.keys(d.tot).length, 0), pad = (s, n) => String(s).padEnd(n).slice(0, n), num = (v, n = 7, d = 1) => (+v).toFixed(d).padStart(n), group = (f) => { const g = new Map(); for (const r of rows) { const k = f(r), e = g.get(k) || g.set(k, { cm: 0, men: new Set(), worst: r }).get(k); e.cm += r.cm, e.men.add(r.realm + r.kind); if (r.most * Math.min(r.deep, 8) > e.worst.most * Math.min(e.worst.deep, 8)) e.worst = r } return [...g].sort((a, b) => b[1].cm - a[1].cm) }
  const table = (name, f, top) => { console.log(`\n${name}\n    sum  men  longest deep`); for (const [k, e] of group(f).slice(0, top)) console.log(`${num(e.cm)} ${num(e.men.size, 4, 0)} ${num(e.worst.most, 7, 0)} ${num(e.worst.deep, 5)}  ${pad(k, 46)} [${e.worst.realm} ${e.worst.kind} ${e.worst.act} p${e.worst.phase} ${e.worst.what}]`) }
  const kind = (a) => a.replace(/\d+$/, '')
  table('BY WEAPON CLASS AND PART', (r) => r.style + ' | ' + r.what, +o.top), table('BY MOVEMENT', (r) => kind(r.act), 30), table('BY WEAPON CLASS', (r) => r.style, 40), o.by && table('BY ' + o.by, (r) => r[o.by], +o.top)
  const sum = (R) => R.reduce((n, r) => n + r.cm, 0), alive = rows.filter((r) => !/^fall/.test(r.act)), seen = (R) => R.filter((r) => r.most >= 9 && r.deep >= 2.5).length
  const T = { all: sum(rows) / acting, alive: sum(alive) / good.reduce((n, d) => n + Object.keys(d.tot).filter((a) => !/^fall/.test(a)).length, 0), found: rows.length, seen: seen(rows), seenAlive: seen(alive), men: new Set(rows.filter((r) => r.most >= 9 && r.deep >= 2.5).map((r) => r.realm + r.kind)).size }
  console.log(`\n${good.length} soldiers, ${acting} movements. Inside something drawn: ${T.all.toFixed(2)} cm in a pose, alive ${T.alive.toFixed(2)}. ${T.seenAlive} movements of the living (${T.seen} with falls, ${T.men} soldiers) with at least 9 cm of length 2.5 cm deep`)
  if (o.against) {
    const w = JSON.parse(fs.readFileSync(path.resolve(root, o.against), 'utf8')), key = (r) => [r.realm, r.kind, r.act, r.what].join('|'), both = new Set(good.flatMap((d) => Object.keys(d.tot).map((a) => [d.realm, d.kind, a].join('|'))).filter((k) => !w.acts || w.acts.includes(k))), here = (r) => both.has([r.realm, r.kind, r.act].join('|')), was = w.rows.filter(here), plain = (R) => R.filter((r) => !/^fall/.test(r.act) && r.most >= 9 && r.deep >= 2.5).length, rate = (R, f) => sum(R.filter(f)) / Math.max(1, [...both].filter((k) => f({ act: k.split('|')[2] })).length), live = (r) => !/^fall/.test(r.act), old = new Map(was.map((r) => [key(r), r])), now = new Map(rows.map((r) => [key(r), r])), diff = [...new Set([...old.keys(), ...now.keys()])].map((k) => [(now.get(k)?.cm || 0) - (old.get(k)?.cm || 0), k, now.get(k) || old.get(k)]).sort((a, b) => b[0] - a[0])
    console.log(`AGAINST ${o.against}, ${both.size} movements in both: alive ${rate(was, live).toFixed(2)} -> ${rate(rows.filter(here), live).toFixed(2)} cm in a pose, falls ${rate(was, (r) => !live(r)).toFixed(2)} -> ${rate(rows.filter(here), (r) => !live(r)).toFixed(2)}, plain to see alive ${plain(was)} -> ${plain(rows.filter(here))}\nWORSE`); for (const [d, k, r] of diff.slice(0, 25)) d > 0.5 && console.log(`  +${d.toFixed(1)}  ${k}  longest ${r.most} deep ${r.deep} p${r.phase}`)
  }
  const file = path.resolve(root, o.out); fs.mkdirSync(path.dirname(file), { recursive: true }), fs.writeFileSync(file, JSON.stringify({ T, rows, acts: good.flatMap((d) => Object.keys(d.tot).map((a) => [d.realm, d.kind, a].join('|'))) })), console.log(`${((performance.now() - T0) / 1000).toFixed(1)} s`)
}
