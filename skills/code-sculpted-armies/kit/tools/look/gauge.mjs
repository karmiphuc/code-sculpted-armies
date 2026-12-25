// The gauge: takes the real vertices of one soldier, places them with the real bones and measures what is broken, in
// centimetres of a man of 175. Used by clip.mjs (all soldiers, in Node) and strip.mjs (marks in the pictures).
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../core.mjs'
import { loadFull } from '../check.mjs'
import { playSource } from './play.mjs'

export const CM = 175 / 178
export const LIFT = 0.024 // 05-view.js puts the actor this far above the terrain, in tiles
const { hypot, min, max, abs, acos, asin, atan2, sin, cos, PI, floor, round, sqrt } = Math
const clamp = (x, a = -1, b = 1) => (x < a ? a : x > b ? b : x), deg = 180 / PI

// Everything the game offers, plus a label on every vertex: which function made it
export function openGame(dir = 'src') {
  const X = loadFull(dir), names = new Set(), base = path.resolve(root, dir)
  for (const f of fs.readdirSync(base).filter((f) => /^04[u-y].*\.js$/.test(f))) for (const m of fs.readFileSync(path.join(base, f), 'utf8').matchAll(/function (kn\w+)\(p[,)]/g)) names.add(m[1])
  X(playSource), X("typeof knSharp === 'boolean' && (knSharp = true)")
  X(`(()=>{
    const G=knGa,V=KnPen.prototype.vert; G.path=[];
    KnPen.prototype.vert=function(...a){const n=V.apply(this,a);(this.T??=[])[n]=G.path.join(">");return n};
    G.wrap=(name,f)=>function(p,...a){if(!(p instanceof KnPen))return f.call(this,p,...a);G.path.push(name);try{return f.call(this,p,...a)}finally{G.path.pop()}};
    ${[...names].map((n) => `try{${n}=G.wrap("${n}",${n})}catch{}`).join(';')};
    for(const [n,o] of [["knSuit",()=>knSuit],["knWeapon",()=>knWeapon],["knShield",()=>knShield]])try{const t=o();for(const k in t)typeof t[k]==="function"&&(t[k]=G.wrap(n+"."+k,t[k]))}catch{}
    const cache=new Map();
    G.piece=(piece,near=true)=>{const key=piece.key+near;let q=cache.get(key);if(!q){const p=new KnPen(near?1:.55);G.path=[];piece.build(p);p.P.length||(p.vert(0,0,0,0,0));typeof gvGirth==='function'&&(piece.girth??=gvGirth(p.P,p.K));
      const n=p.P.length/3,A=new Uint8Array(n),B=new Uint8Array(n),W=new Float32Array(n),M=new Uint8Array(n);for(let v=0;v<n;v++)A[v]=p.K[v*4],B[v]=p.K[v*4+1],W[v]=Math.round(Math.min(1,Math.max(0,p.K[v*4+2]))*255)/255,M[v]=p.K[v*4+3];
      cache.set(key,q={key:piece.key,P:Float32Array.from(p.P),A,B,W,M,I:Uint32Array.from(p.I),T:p.T||[],G:p.G,C:p.C})}return q};
    G.shown=(d,q)=>knShown(d,q);
    return 1})()`)
  const G = globalThis.knGa, tab = (name, fallback) => { try { return X(name) ?? fallback } catch { return fallback } }
  const fallTorso = [[82, 14.5, 9.5, 10.5, 0], [90, 16.8, 10.4, 12.4, -0.4], [98, 16.4, 10.4, 11.8, -0.4], [106, 14.9, 10.2, 9.8, 0], [115, 15.4, 11, 9.8, 0], [125, 17.4, 12.3, 10.8, 0], [134, 18.8, 12.6, 11.6, -0.4], [141, 18.8, 11.4, 11.6, -0.8], [146, 16.6, 9.4, 10.6, -1.2], [150, 11.6, 7.6, 8.8, -1.6], [153.5, 7.4, 6.4, 7.2, -1.2], [158, 6.2, 6, 6.4, -0.4]]
  const T = {
    B: X('knB'), J: X('knJoint'), torso: tab('knTorso', fallTorso),
    armR: tab('knArmR', [[0, 6.3], [0.25, 6], [0.6, 5.1], [1, 4.4], [1.25, 4.7], [1.6, 3.9], [2, 3]]), legR: tab('knLegR', [[0, 9.4], [0.3, 8.9], [0.7, 7.2], [1, 6], [1.3, 6.2], [1.7, 4.6], [2, 3.9]]),
  }
  return { X, G, T, realms: X('Object.keys(Ht)'), blend: tab('knBlend', null), clear: tab('knClear', null) }
}

const along = (R, t) => { let i = 0; while (i < R.length - 2 && R[i + 1][0] < t) i++; const a = R[i], b = R[i + 1], s = clamp((t - a[0]) / (b[0] - a[0]), 0, 1); return a[1] + (b[1] - a[1]) * s }
// Bone i carries the bind point (x, y, z) to out
const carry = (B, i, x, y, z, o = [0, 0, 0]) => { const k = i * 12; o[0] = B[k] * x + B[k + 1] * y + B[k + 2] * z + B[k + 3], o[1] = B[k + 4] * x + B[k + 5] * y + B[k + 6] * z + B[k + 7], o[2] = B[k + 8] * x + B[k + 9] * y + B[k + 10] * z + B[k + 11]; return o }
const turn = (B, i, v) => { const k = i * 12, [x, y, z] = v; return [B[k] * x + B[k + 1] * y + B[k + 2] * z, B[k + 4] * x + B[k + 5] * y + B[k + 6] * z, B[k + 8] * x + B[k + 9] * y + B[k + 10] * z] }
const back = (B, i, q, o = [0, 0, 0]) => { const k = i * 12, x = q[0] - B[k + 3], y = q[1] - B[k + 7], z = q[2] - B[k + 11]; o[0] = B[k] * x + B[k + 4] * y + B[k + 8] * z, o[1] = B[k + 1] * x + B[k + 5] * y + B[k + 9] * z, o[2] = B[k + 2] * x + B[k + 6] * y + B[k + 10] * z; return o }
const unturn = (B, i, v) => { const k = i * 12, [x, y, z] = v; return [B[k] * x + B[k + 4] * y + B[k + 8] * z, B[k + 1] * x + B[k + 5] * y + B[k + 9] * z, B[k + 2] * x + B[k + 6] * y + B[k + 10] * z] }
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a) => hypot(a[0], a[1], a[2]), unit = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mixv = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
// Shortest way between two segments
function gapOf(p1, q1, p2, q2) {
  const d1 = sub(q1, p1), d2 = sub(q2, p2), r = sub(p1, p2), a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, r), c = dot(d1, r), b = dot(d1, d2), den = a * e - b * b
  let s = den > 1e-6 ? clamp((b * f - c * e) / den, 0, 1) : 0, t = (b * s + f) / e
  if (t < 0) t = 0, s = clamp(-c / a, 0, 1); else if (t > 1) t = 1, s = clamp((b - c) / a, 0, 1)
  const A = mixv(p1, q1, s), C = mixv(p2, q2, t); return [len(sub(A, C)), s, t, A]
}
// A body read from its own mesh: slices along an axis, with the reach in 16 directions. Returns the depth below the skin.
function hull(P, O, U, { step = 5, n = 16, keep = 0.96 } = {}) {
  U = unit(U); let X = unit(cross(abs(U[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0], U)); const Y = cross(U, X), S = []
  let lo = 1e9, hi = -1e9
  const Q = P.map((p) => { const r = sub(p, O), u = dot(r, U); lo = min(lo, u), hi = max(hi, u); return [u, dot(r, X), dot(r, Y)] })
  if (!Q.length) return null
  const m = max(1, Math.ceil((hi - lo) / step))
  for (let i = 0; i <= m; i++) {
    const at = lo + i * (hi - lo) / m, near = Q.filter((q) => abs(q[0] - at) < step * 0.85), s = { u: at, x: 0, y: 0, R: null }
    if (near.length > 5) {
      let a = 1e9, b = -1e9, c = 1e9, d = -1e9
      for (const q of near) a = min(a, q[1]), b = max(b, q[1]), c = min(c, q[2]), d = max(d, q[2])
      s.x = (a + b) / 2, s.y = (c + d) / 2, s.R = new Float32Array(n)
      for (const q of near) { const r = hypot(q[1] - s.x, q[2] - s.y), k = floor((atan2(q[2] - s.y, q[1] - s.x) / PI / 2 + 1) * n) % n; s.R[k] = max(s.R[k], r) }
      for (let r = 0; r < 4; r++) for (let k = 0; k < n; k++) if (!s.R[k]) s.R[k] = (s.R[(k + 1) % n] + s.R[(k + n - 1) % n]) / 2 || 0
      for (let k = 0; k < n; k++) s.R[k] *= keep
    }
    S.push(s)
  }
  const deep = (q) => {
    const rx = q[0] - O[0], ry = q[1] - O[1], rz = q[2] - O[2], u = rx * U[0] + ry * U[1] + rz * U[2]
    if (u < lo || u > hi) return -50
    const f = clamp((u - lo) / (hi - lo) * m, 0, m - 1e-6), i = floor(f), s = f - i < 0.5 ? S[i] : S[i + 1]
    if (!s.R) return -50
    const a = rx * X[0] + ry * X[1] + rz * X[2] - s.x, b = rx * Y[0] + ry * Y[1] + rz * Y[2] - s.y, r = hypot(a, b), k = (atan2(b, a) / PI / 2 + 1) * n - 0.5, j = floor(k), w = k - j
    return s.R[(j + n) % n] * (1 - w) + s.R[(j + 1 + n) % n] * w - r
  }
  deep.lo = lo, deep.hi = hi, deep.S = S
  return deep
}

// ----- One soldier, ready to be measured -----
// MAN=2 in the environment: another man of the same kind. Look at 2 too: every second spearman has a shield
export const MAN = +(process.env.MAN || 7)
export function fit(game, realm, kind, { seed = MAN, near = true } = {}) {
  const { G, T, X } = game, actor = G.make(realm, kind, seed), d = G.rig(actor); if (d.spec) X('knWears')(d)
  const J = T.J, bn = T.B, H = d.spec ? X('knH') : null
  const Jb = d.spec ? d.spec.joint : null, joint = (b) => (b >= 26 ? Jb[b - 26] : J[b])
  let total = 0
  const pieces = d.pieces.map((q) => { const g = G.piece(q.piece, near), at = total; total += g.A.length; return { q, g, at, key: q.piece.key, head: q.piece.key.split('/')[0] } })
  const P = new Float32Array(total * 3), A = new Uint8Array(total), Bn = new Uint8Array(total), W = new Float32Array(total), part = new Array(total), who = new Array(total), owner = new Uint8Array(total), Mt = new Uint8Array(total)
  const armed = ['arm', 'xbow', 'gun', 'banner', 'sling', 'standard']
  const partOf = (h, t, a, b) => {
    if (h === 'pack') return 'pack'
    if (h === 'bow') return a === bn.nock ? 'string' : 'bow'
    if (h === 'arrow' || h === 'bolt') return h
    if (h === 'xbow' && a === bn.nock) return 'xstring'
    if (armed.includes(h)) return a === bn.flag ? 'flag' : 'weapon'
    if (h === 'axe2') return 'second axe'
    if (h === 'shield' || h === 'falcon') return h
    if (H && a >= H.reinL && a <= H.reinR2) return 'rein'
    if (H && (a === H.skirt || b === H.skirt)) return 'skirt'
    if (h === 'elephant' || h === 'camel' || h === 'horse') return a === bn.footL || a === bn.footR || a === H.stirL || a === H.stirR ? 'stirrup' : /knCamelTack|knElephantTack|knHowdah/.test(t) ? 'saddle' : 'beast'
    if (h === 'tack') return a === bn.footL || a === bn.footR || a === H.stirL || a === H.stirR ? 'stirrup' : /knSaddle/.test(t) ? 'saddle' : /knTrapper/.test(t) ? 'trapper' : /knTassel/.test(t) ? 'tassels' : /knBard/.test(t) ? 'barding' : 'saddle'
    if (h === 'head' || h === 'whead') return /knPlume|knOstrich|knCrest|knFeather|knWings|knHorns/.test(t) || a === bn.crest ? 'plume' : 'headgear'
    if (h === 'face') return 'face'
    if (/knCape/.test(t)) return 'cloak'
    if (/knQuiver/.test(t)) return 'quiver'
    if (/knStrap/.test(t)) return 'strap'
    if (/knScabbard|knSwords|knDagger/.test(t)) return 'scabbard'
    if (/knPauldron|knHoops|knSode/.test(t)) return 'pauldron'
    if (/knSashimono|knBanner/.test(t)) return 'back flag'
    if (/knHands/.test(t) || a === bn.handL || a === bn.handR) return 'hand'
    if (h === 'back') return a === bn.cape || a === bn.hem ? 'cloak' : 'back gear'
    if (a === bn.front || a === bn.back || b === bn.front || b === bn.back) return 'skirt'
    if (a === bn.armL || a === bn.armR || a === bn.foreL || a === bn.foreR) return 'sleeve'
    if (a === bn.footL || a === bn.footR) return 'foot'
    if (a === bn.thighL || a === bn.thighR || a === bn.shinL || a === bn.shinR) return 'leg'
    return 'coat'
  }
  const tris = []
  pieces.forEach((e, n) => {
    const g = e.g; P.set(g.P, e.at * 3), A.set(g.A, e.at), Bn.set(g.B, e.at), W.set(g.W, e.at), Mt.set(g.M, e.at)
    for (let v = 0; v < g.A.length; v++) part[e.at + v] = partOf(e.head, g.T[v] || '', g.W[v] > 0.98 ? g.B[v] : g.A[v], g.W[v] > 0.02 ? g.B[v] : g.A[v]), who[e.at + v] = g.T[v] || e.key, owner[e.at + v] = n
    for (let i = 0; i < g.I.length; i += 3) tris.push(e.at + g.I[i], e.at + g.I[i + 1], e.at + g.I[i + 2])
  })
  const F = { game, actor, d, realm, kind, seed, pieces, total, P, A, B: Bn, W, part, who, owner, tris: Uint32Array.from(tris), joint, H, V: new Float32Array(total * 3), partOf }
  // An empty piece holds one lone point that is never drawn: only corners of faces count
  F.used = new Uint8Array(total); for (const v of tris) F.used[v] = 1
  // A triangle belongs to the skirt or cloak as soon as one corner does
  const rank = { skirt: 3, cloak: 2 }, nt = tris.length / 3, tpart = new Array(nt)
  for (let t = 0; t < nt; t++) { let k = part[tris[t * 3]]; for (let c = 1; c < 3; c++) { const q = part[tris[t * 3 + c]]; if ((rank[q] || 0) > (rank[k] || 0)) k = q } tpart[t] = k }
  F.tpart = tpart
  if (H) { let hair = -1; for (let v = 0; v < total && hair < 0; v++) if (part[v] === 'beast' && (A[v] === H.brush || A[v] === H.tail)) hair = Mt[v]; F.mane = Uint8Array.from(Mt, (m, v) => (m === hair && part[v] === 'beast' && A[v] !== H.tail && A[v] !== H.brush && Bn[v] !== H.tail ? 1 : 0)) }
  bodies(F), samples(F), edges(F), rings(F)
  return F
}
// The solid shapes other things must not enter
function bodies(F) {
  const { game: { T }, joint, d } = F, bn = T.B, S = (F.body = {}), add = (name, bone, deep, mid, r) => { S[name] = { name, bone, deep, mid, r, at: [0, 0, 0] } }
  const tor = T.torso, row = (y) => { let i = 0; while (i < tor.length - 2 && tor[i + 1][0] < y) i++; const a = tor[i], b = tor[i + 1], t = clamp((y - a[0]) / (b[0] - a[0]), 0, 1); return a.map((v, k) => v + (b[k] - v) * t) }, table = Array.from({ length: 90 }, (_, i) => row(75 + i))
  const torso = (y0, y1) => (q) => { if (q[1] < y0 || q[1] > y1) return -50; const w = table[round(q[1]) - 75], z = q[2] - w[4], c = z > 0 ? w[2] : w[3], k = hypot(q[0] / w[1], z / c); if (k < 0.05) return min(w[1], c); const r = hypot(q[0], z); return r / k - r }
  // The body ends below: what lifts the buttocks is as deep as it stands above the crotch, not as far as the side is away
  const seated = torso(83, 107)
  add('hips', bn.hips, (q) => min(seated(q), q[1] < 83 ? -50 : (q[1] - 83) * 1.25), [0, 95, 0], 22), add('belly', bn.belly, torso(103, 121), [0, 112, 0], 22), add('chest', bn.chest, torso(117, 151), [0, 134, 0], 28)
  const limb = (name, bone, i, j, R, t0) => { const a = joint(i), b = joint(j), u = sub(b, a), l2 = dot(u, u); add(name, bone, (q) => { const t = (((q[0] - a[0]) * u[0]) + (q[1] - a[1]) * u[1] + (q[2] - a[2]) * u[2]) / l2; if (t < -0.06 || t > 1.06) return -50; return along(R, t0 + t) - hypot(q[0] - a[0] - u[0] * t, q[1] - a[1] - u[1] * t, q[2] - a[2] - u[2] * t) }, mixv(a, b, 0.5), sqrt(l2) / 2 + 10) }
  for (const [k, s] of [['L', 'left'], ['R', 'right']]) {
    limb(`${s} upper arm`, bn['arm' + k], bn['arm' + k], bn['fore' + k], T.armR, 0), limb(`${s} forearm`, bn['fore' + k], bn['fore' + k], bn['hand' + k], T.armR, 1)
    limb(`${s} thigh`, bn['thigh' + k], bn['thigh' + k], bn['shin' + k], T.legR, 0), limb(`${s} shin`, bn['shin' + k], bn['shin' + k], bn['foot' + k], T.legR, 1)
    const h = joint(bn['hand' + k]), f = unit(sub(h, joint(bn['fore' + k]))), c = [h[0] + f[0] * 5.6, h[1] + f[1] * 5.6, h[2]]
    add(`${s} hand`, bn['hand' + k], (q) => 4.6 - hypot(q[0] - c[0], q[1] - c[1], q[2] - c[2]), c, 6), F['palm' + k] = c
    const ft = joint(bn['foot' + k]); add(`${s} foot`, bn['foot' + k], (q) => { const e = hypot((q[0] - ft[0]) / 5, (q[1] - 4.6) / 4.6, (q[2] - 5.6) / 14); return e > 1 ? -1 : (1 - e) * 4.6 }, [ft[0], 4.6, 5.6], 15)
  }
  add('neck', bn.neck, (q) => (q[1] < 149 || q[1] > 157 ? -50 : 5.8 - hypot(q[0], q[2])), [0, 153, 0], 10)
  const pts = (test) => { const o = []; for (let v = 0; v < F.total; v++) if (test(v)) o.push([F.P[v * 3], F.P[v * 3 + 1], F.P[v * 3 + 2]]); return o }
  const head = hull(pts((v) => (F.part[v] === 'face' || F.part[v] === 'headgear') && F.A[v] === bn.head && F.B[v] === bn.head), [0, 150, 0], [0, 1, 0], { step: 3 })
  head && add('head', bn.head, head, [0, 168, 0], 26)
  // What he wears over each part: weapons and shields must stay out of the plates and the coat too, not only out of the flesh
  for (const n in S) { if (!/arm|thigh|shin|hips|belly|chest/.test(n)) continue; const b = S[n], o = []; for (let v = 0; v < F.total; v++) { if ((F.W[v] < 0.3 ? F.A[v] : F.W[v] > 0.7 ? F.B[v] : -1) !== b.bone || !['leg', 'sleeve', 'coat'].includes(F.part[v])) continue; const e = -b.deep([F.P[v * 3], F.P[v * 3 + 1], F.P[v * 3 + 2]]); e > -1 && e < 9 && o.push(max(0, e)) } o.sort((a, b) => a - b); b.pad = o.length > 12 ? min(4, o[o.length >> 1]) : 0 }
  if (!d.spec) return
  const H = F.H, both = (v, a, b) => (F.A[v] === a && (F.B[v] === a || F.B[v] === b)) || (F.A[v] === b && (F.B[v] === a || F.B[v] === b)), beast = (v) => F.part[v] === 'beast', J = d.spec.joint
  const barrel = hull(pts((v) => beast(v) && both(v, H.fore, H.hind)), [0, 0, 0], [0, 0, 1], { step: 7 })
  F.barrel = barrel
  if (barrel) {
    const mid = J[0][1]
    add('horse shoulder', H.fore, (q) => (q[2] < -10 ? -50 : barrel(q)), [0, mid, 30], 70), add('horse croup', H.hind, (q) => (q[2] >= -10 ? -50 : barrel(q)), [0, mid, -45], 70)
  }
  // The saddle as a solid, on the bone that carries most of it. Bow and cantle are plates, hollow towards the rider: the
  // rule for the saddle against hips and thighs covers them.
  const leather = [], bones = {}; for (let v = 0; v < F.total; v++) if (F.part[v] === 'saddle' && F.used[v] && !d.spec.stand && (!d.spec.horse || F.P[v * 3 + 1] < d.spec.seat[1] - 5)) leather.push(v), bones[F.A[v]] = (bones[F.A[v]] || 0) + 1
  const sb = +Object.entries(bones).sort((a, b) => b[1] - a[1])[0]?.[0], solid = leather.length > 20 && hull(leather.map((v) => [F.P[v * 3], F.P[v * 3 + 1], F.P[v * 3 + 2]]), [0, d.spec.seat?.[1] ? d.spec.seat[1] - 6 : 145, 0], [0, 0, 1], { step: 6, keep: 0.94 })
  if (solid) { const m = [0, 0, 0]; for (const v of leather) for (let c = 0; c < 3; c++) m[c] += F.P[v * 3 + c] / leather.length; add('saddle', sb, solid, m, 60) }
  // The neck has three bones, the leg four
  const mostly = (v, b) => (F.A[v] === b ? 1 - F.W[v] : 0) + (F.B[v] === b ? F.W[v] : 0) >= 0.5
  for (const [n, b, i] of [['horse neck', H.neck, 2], ['horse neck 2', H.neck2, 3], ['horse neck 3', H.neck3, 4]]) { const nk = hull(pts((v) => beast(v) && mostly(v, b) && !F.mane?.[v]), J[i], sub(J[i + 1], J[i]), { step: 6 }); nk && add(n, b, nk, mixv(J[i], J[i + 1], 0.5), 60) }
  const nose = [0, J[5][1] - 34, J[5][2] + 44], hh = hull(pts((v) => beast(v) && F.A[v] === H.head && F.B[v] === H.head && !F.mane?.[v]), J[5], sub(nose, J[5]), { step: 6 })
  hh && add('horse head', H.head, hh, mixv(J[5], nose, 0.4), 45)
  for (const [n, b0] of [['near fore', H.FL], ['off fore', H.FR], ['near hind', H.HL], ['off hind', H.HR]]) for (const u of [0, 1, 2]) {
    const b = b0 + u, a = J[b - 26], c = J[b - 25], up = 0, own = (v) => beast(v) && mostly(v, b), seg = [' upper leg', ' leg', ' cannon'][u]
    const h = hull(pts(own), a, sub(c, a), { step: 6, n: 10 }); if (!h) continue
    add(n + seg, b, h, mixv(a, c, 0.5), len(sub(a, c)) / 2 + 18), S[n + seg].up = up
  }
}

// What is tested against what: [parts, bodies, how deep is still fine]
const man = ['hips', 'belly', 'chest', 'neck', 'head'], arms = ['left upper arm', 'left forearm', 'right upper arm', 'right forearm', 'left hand', 'right hand'], legs = ['left thigh', 'left shin', 'left foot', 'right thigh', 'right shin', 'right foot'], horse = ['horse shoulder', 'horse croup', 'horse neck', 'horse neck 2', 'horse neck 3', 'horse head'], hlegs = ['near fore', 'off fore', 'near hind', 'off hind'].flatMap((n) => [n + ' upper leg', n + ' leg', n + ' cannon'])
const RULES = [
  ['weapon', [...man, ...arms, ...legs, 'saddle', ...horse], 1.2], ['second axe', [...man, ...arms, ...legs], 1.2], ['shield', [...man, ...arms, ...legs, ...horse], 1.2],
  ['bow', [...man, ...arms, ...legs, ...horse], 1.2], ['string', [...man, 'left upper arm', 'right upper arm', 'right forearm', ...legs, 'horse neck', 'horse neck 2', 'horse shoulder'], 0.8], ['arrow', [...man, 'left upper arm', 'right upper arm', ...legs, 'horse neck', 'horse neck 2'], 1.2],
  ['quiver', [...arms, 'head', ...legs, 'horse croup'], 1.8], ['scabbard', [...legs, ...arms, 'horse shoulder', 'horse croup'], 1.8], ['back gear', ['head', ...arms], 1.8], ['back flag', ['head', ...arms], 1.8], ['pack', ['head', ...arms], 2.5],
  ['cloak', ['hips', 'belly', 'chest', ...arms, 'left shin', 'right shin', 'head', 'horse shoulder', 'horse croup'], 2.2], ['skirt', [...legs, 'saddle', 'horse shoulder', 'horse croup'], 1.8], ['pauldron', ['head', 'neck', 'chest'], 4],
  ['saddle', ['belly', 'chest', 'hips', 'left thigh', 'right thigh'], 3], ['trapper', [...hlegs, ...legs], 1.6], ['barding', [...hlegs, ...legs], 1.6], ['tassels', [...hlegs, ...legs], 3], ['rein', [...man, 'left thigh', 'right thigh', 'horse neck', 'horse neck 2'], 2],
]
function samples(F) {
  const { P, tris, tpart } = F, nt = tpart.length, want = new Map(RULES.map(([p, b, l]) => [p, { bodies: b.filter((n) => F.body[n]).map((n) => F.body[n]), limit: l, S: [] }])), space = { trapper: 6, cloak: 5, skirt: 3.6, barding: 6, saddle: 4, pack: 5 }
  const seen = new Map()
  for (let t = 0; t < nt; t++) {
    const e = want.get(tpart[t]); if (!e) continue
    const g = space[tpart[t]] || 2.6, a = tris[t * 3], b = tris[t * 3 + 1], c = tris[t * 3 + 2], p = (v) => [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]], pa = p(a), pb = p(b), pc = p(c), l = max(len(sub(pa, pb)), len(sub(pb, pc)), len(sub(pa, pc))), n = min(40, max(1, Math.ceil(l / g)))
    if (tpart[t] === 'string') { for (let i = 0; i <= 14; i++) e.S.push([a, b, c, 1 - i / 14, i / 14, 0]); continue }
    let cells = seen.get(tpart[t]); cells || seen.set(tpart[t], cells = new Set())
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) {
      const u = i / n, v = j / n, w = 1 - u - v, q = [pa[0] * w + pb[0] * u + pc[0] * v, pa[1] * w + pb[1] * u + pc[1] * v, pa[2] * w + pb[2] * u + pc[2] * v], key = round(q[0] / g) + ',' + round(q[1] / g) + ',' + round(q[2] / g)
      if (cells.has(key)) continue
      cells.add(key), e.S.push([a, b, c, w, u, v])
    }
  }
  F.sets = []
  for (const [name, e] of want) {
    if (!e.S.length || !e.bodies.length) continue
    const n = e.S.length, idx = new Uint32Array(n * 3), wt = new Float32Array(n * 3), base = new Float32Array(n * e.bodies.length), q = [0, 0, 0]
    e.S.forEach((s, i) => { idx.set(s.slice(0, 3), i * 3), wt.set(s.slice(3), i * 3) })
    const lies = (b) => (name === 'cloak' && /hips|belly|chest/.test(b.name) ? (b.pad || 0) + 1.4 : 0) // a cloak lies on the coat, not on the skin, and 8 mm in it are seen
    const worn = ['quiver', 'scabbard', 'back gear', 'back flag', 'pack', 'cloak', 'skirt', 'pauldron'].includes(name)
    if (worn) for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) q[c] = P[idx[i * 3] * 3 + c] * wt[i * 3] + P[idx[i * 3 + 1] * 3 + c] * wt[i * 3 + 1] + P[idx[i * 3 + 2] * 3 + c] * wt[i * 3 + 2]; e.bodies.forEach((b, k) => { b.bone < 26 && (base[i * e.bodies.length + k] = max(0, b.deep(q) + lies(b))) }) }
    F.sets.push({ name, n, idx, wt, base, bodies: e.bodies, limit: e.limit, worn })
  }
}
// Edges between corners that follow different bones: only those can stretch
function edges(F) {
  const { A, B, W, tris, P } = F, seen = new Set(), E = [], sig = (v) => (W[v] < 0.01 ? A[v] * 1e6 : W[v] > 0.99 ? B[v] * 1e6 : A[v] * 1e6 + B[v] * 1e3 + round(W[v] * 100))
  for (let t = 0; t < tris.length; t += 3) for (let c = 0; c < 3; c++) {
    const a = tris[t + c], b = tris[t + (c + 1) % 3], k = a < b ? a * F.total + b : b * F.total + a
    if (seen.has(k) || sig(a) === sig(b) || ['string', 'xstring', 'flag', 'rein'].includes(F.part[a])) continue
    seen.add(k), E.push(a, b)
  }
  F.edges = Uint32Array.from(E), F.edge0 = new Float32Array(E.length / 2)
  for (let i = 0; i < E.length; i += 2) F.edge0[i / 2] = hypot(P[E[i] * 3] - P[E[i + 1] * 3], P[E[i] * 3 + 1] - P[E[i + 1] * 3 + 1], P[E[i] * 3 + 2] - P[E[i + 1] * 3 + 2])
}
// The joints: which bones meet, which triangles close the place, how far the skin stands from the joint
function rings(F) {
  const bn = F.game.T.B, { P, A, B, W, tris } = F, L = (F.links = []), out = [], solid = new Set(['sleeve', 'coat', 'hand', 'leg', 'foot', 'headgear', 'face', 'pauldron', 'skirt', 'beast'])
  for (const [k, s] of [['L', 'left'], ['R', 'right']]) out.push([`${s} shoulder`, bn.chest, bn['arm' + k], bn['arm' + k], 7, 0.3], [`${s} elbow`, bn['arm' + k], bn['fore' + k], bn['fore' + k], 5, 1], [`${s} wrist`, bn['fore' + k], bn['hand' + k], bn['hand' + k], 4, 1], [`${s} hip`, bn.hips, bn['thigh' + k], bn['thigh' + k], 9, 0.2], [`${s} knee`, bn['thigh' + k], bn['shin' + k], bn['shin' + k], 6.5, 1], [`${s} ankle`, bn['shin' + k], bn['foot' + k], bn['foot' + k], 5, 1])
  out.push(['waist', bn.hips, bn.belly, bn.belly, 15, 1], ['ribs', bn.belly, bn.chest, bn.chest, 16, 1], ['neck', bn.chest, bn.neck, bn.neck, 7, 1], ['nape', bn.neck, bn.head, bn.head, 7, 1])
  if (F.d.spec) { const H = F.H; out.push(['horse neck root', H.fore, H.neck, H.neck, 22, 1], ['horse neck middle', H.neck, H.neck2, H.neck2, 14, 1], ['horse neck upper', H.neck2, H.neck3, H.neck3, 12, 1], ['horse poll', H.neck3, H.head, H.head, 9, 1], ['horse loin', H.fore, H.hind, H.hind, 26, 1]); for (const [n, b, body] of [['near fore', H.FL, H.fore], ['off fore', H.FR, H.fore], ['near hind', H.HL, H.hind], ['off hind', H.HR, H.hind]]) out.push([`${n} ${/fore/.test(n) ? 'shoulder' : 'hip'}`, body, b, b, 14, 0.2], [`${n} ${/fore/.test(n) ? 'elbow' : 'stifle'}`, b, b + 1, b + 1, 9, 0.2], [`${n} ${/fore/.test(n) ? 'knee' : 'hock'}`, b + 1, b + 2, b + 2, 5, 1], [`${n} fetlock`, b + 2, b + 3, b + 3, 4, 1]) }
  for (const [name, a, b, j, r, full] of out) {
    const J = F.joint(j), next = name.includes('shoulder') || name.includes('hip') || /elbow$|stifle$/.test(name) && a >= 26 ? F.joint(b + 1) : null, axis = /waist|ribs|neck$|nape/.test(name) && a < 26 ? [0, 1, 0] : a >= 26 && name === 'horse loin' ? [0, 0, 1] : next ? unit(sub(next, J)) : unit(sub(J, F.joint(a)))
    const T = [], skin = [], big = r > 12 ? 40 : 24
    for (let t = 0; t < tris.length; t += 3) {
      const v = tris[t], kind = F.tpart[t / 3]; if (!solid.has(kind) || (a >= 26) !== (kind === 'beast')) continue
      let nearest = 1e9; for (let c = 0; c < 3; c++) { const q = tris[t + c] * 3; nearest = min(nearest, hypot(P[q] - J[0], P[q + 1] - J[1], P[q + 2] - J[2])) }
      nearest < big && T.push(tris[t], tris[t + 1], tris[t + 2])
    }
    for (let v = 0; v < F.total; v++) if (((A[v] === a && B[v] === b) || (A[v] === b && B[v] === a)) && W[v] > 0.12 && W[v] < 0.88 && solid.has(F.part[v]) && F.part[v] !== 'skirt') { const l = hypot(P[v * 3] - J[0], P[v * 3 + 1] - J[1], P[v * 3 + 2] - J[2]); l < r * 2.6 && skin.push(v, l) }
    L.push({ name, a, b, J, axis, r, full, T: Uint32Array.from(T), skin, base: null })
  }
}

// The skin as the game places it: the blend of two bones is the game's own knBlend, if it has one
// and like the game it keeps everything that belongs to a man above the grass; F.sunk remembers how much it had to
export function skin(F, B, V) {
  place(F, B, V)
  if (!F.game.clear) return
  const { A, total } = F, S = F.sunk ??= new Float32Array(total)
  for (let v = 0, k = 1; v < total; v++, k += 3) { S[v] = A[v] < 20.5 ? max(0, -2.5 - V[k]) : 0; V[k] += S[v] }
}
export function place(F, B, V) {
  const { P, A, B: Bn, W, total } = F, blend = F.game.blend, clear = F.game.clear, m = new Float64Array(12)
  for (let v = 0, k = 0; v < total; v++, k += 3) {
    const a = A[v] * 12, w = W[v], x = P[k], y = P[k + 1], z = P[k + 2]
    if ((w > 0 || clear && A[v] > 16 && A[v] < 21) && blend) { blend(m, B, A[v], Bn[v], w); if (clear) { const c = clear(m, B, A[v], Bn[v], w, x, y, z); m[3] += c[0], m[7] += c[1], m[11] += c[2] } V[k] = m[0] * x + m[1] * y + m[2] * z + m[3], V[k + 1] = m[4] * x + m[5] * y + m[6] * z + m[7], V[k + 2] = m[8] * x + m[9] * y + m[10] * z + m[11]; continue }
    let X = B[a] * x + B[a + 1] * y + B[a + 2] * z + B[a + 3], Y = B[a + 4] * x + B[a + 5] * y + B[a + 6] * z + B[a + 7], Z = B[a + 8] * x + B[a + 9] * y + B[a + 10] * z + B[a + 11]
    if (w > 0) { const b = Bn[v] * 12; X += ((B[b] * x + B[b + 1] * y + B[b + 2] * z + B[b + 3]) - X) * w, Y += ((B[b + 4] * x + B[b + 5] * y + B[b + 6] * z + B[b + 7]) - Y) * w, Z += ((B[b + 8] * x + B[b + 9] * y + B[b + 10] * z + B[b + 11]) - Z) * w }
    V[k] = X, V[k + 1] = Y, V[k + 2] = Z
  }
}
// Does a ray from o along r meet one of these triangles within reach? Returns the way to the nearest, or 0.
let hitAt = -1
function hits(V, T, o, r, reach) {
  let best = 0; hitAt = -1
  for (let t = 0; t < T.length; t += 3) {
    const a = T[t] * 3, b = T[t + 1] * 3, c = T[t + 2] * 3, ax = V[a], ay = V[a + 1], az = V[a + 2], ex = V[b] - ax, ey = V[b + 1] - ay, ez = V[b + 2] - az, fx = V[c] - ax, fy = V[c + 1] - ay, fz = V[c + 2] - az
    const px = r[1] * fz - r[2] * fy, py = r[2] * fx - r[0] * fz, pz = r[0] * fy - r[1] * fx, det = ex * px + ey * py + ez * pz
    if (det < 1e-7 && det > -1e-7) continue
    const inv = 1 / det, sx = o[0] - ax, sy = o[1] - ay, sz = o[2] - az, u = (sx * px + sy * py + sz * pz) * inv
    if (u < -0.02 || u > 1.02) continue
    const qx = sy * ez - sz * ey, qy = sz * ex - sx * ez, qz = sx * ey - sy * ex, v = (r[0] * qx + r[1] * qy + r[2] * qz) * inv
    if (v < -0.02 || u + v > 1.02) continue
    const s = (fx * qx + fy * qy + fz * qz) * inv
    if (s > 0 && s < reach && (!best || s < best)) best = s, hitAt = t
  }
  return best
}

const bindBones = (n) => { const B = new Float32Array(n * 12); for (let i = 0; i < n; i++) B[i * 12] = B[i * 12 + 5] = B[i * 12 + 10] = 1; return B }
const NR = 24, two = new Float64Array(6)
function holes(F, L, B, V) {
  // A plane across the joint cuts the skin into short lines. Directions seen from the bone that no line covers are a hole.
  const A0 = carry(B, L.a, ...L.J), C0 = carry(B, L.b, ...L.J), ax = unit(turn(B, L.a, L.axis)), bx = unit(turn(B, L.b, L.axis)), up = unit([ax[0] + bx[0], ax[1] + bx[1], ax[2] + bx[2]]), reach = L.r * 2 + 12
  let X = turn(B, L.b, abs(L.axis[0]) > 0.8 ? [0, 0, 1] : [1, 0, 0]); const q = dot(X, up); X = unit([X[0] - up[0] * q, X[1] - up[1] * q, X[2] - up[2] * q]); const Y = cross(up, X)
  const list = L.r > 12 ? [0] : [-2.2, 1.2], open = new Uint8Array(NR * list.length).fill(1), T = L.T
  list.forEach((s, row) => {
    const o = s < 0 ? [A0[0] + ax[0] * s, A0[1] + ax[1] * s, A0[2] + ax[2] * s] : [C0[0] + bx[0] * s, C0[1] + bx[1] * s, C0[2] + bx[2] * s], w = up[0] * o[0] + up[1] * o[1] + up[2] * o[2]
    for (let t = 0; t < T.length; t += 3) {
      const a = T[t] * 3, b = T[t + 1] * 3, c = T[t + 2] * 3, ha = V[a] * up[0] + V[a + 1] * up[1] + V[a + 2] * up[2] - w, hb = V[b] * up[0] + V[b + 1] * up[1] + V[b + 2] * up[2] - w, hc = V[c] * up[0] + V[c + 1] * up[1] + V[c + 2] * up[2] - w
      if ((ha > 0) === (hb > 0) && (hb > 0) === (hc > 0)) continue
      let n = 0
      for (let e = 0; e < 3; e++) { const i = e === 0 ? a : e === 1 ? b : c, j = e === 0 ? b : e === 1 ? c : a, hi = e === 0 ? ha : e === 1 ? hb : hc, hj = e === 0 ? hb : e === 1 ? hc : ha; if ((hi > 0) === (hj > 0)) continue; const k = hi / (hi - hj), x = V[i] + (V[j] - V[i]) * k - o[0], y = V[i + 1] + (V[j + 1] - V[i + 1]) * k - o[1], z = V[i + 2] + (V[j + 2] - V[i + 2]) * k - o[2]; two[n++] = x * X[0] + y * X[1] + z * X[2], two[n++] = x * Y[0] + y * Y[1] + z * Y[2] }
      if (n < 4 || min(hypot(two[0], two[1]), hypot(two[2], two[3])) > reach) continue
      let p = atan2(two[1], two[0]), r = atan2(two[3], two[2]) - p; if (r > PI) r -= PI * 2; else if (r < -PI) r += PI * 2; if (r < 0) p += r, r = -r
      for (let i = Math.ceil((p - 0.04) / (PI * 2) * NR); i <= (p + r + 0.04) / (PI * 2) * NR; i++) open[row * NR + (i % NR + NR) % NR] = 0
    }
  })
  return open
}
const widest = (open, base, r) => { let best = 0; for (let k = 0; k < open.length; k += NR) { let run = 0; for (let i = 0; i < NR * 2; i++) { const j = k + i % NR; if (open[j] && !base[j]) { run++; best = max(best, min(run, NR)) } else run = 0 } } return best * PI * 2 / NR * r }

// ----- Measure one pose -----
// put(category, what, against, cm, at, note)
const holdsMain = (d) => d.mainItem && !d.mainBack
export function pose(F, act, put) {
  const { d, game: { T }, V, body: S, palmL, palmR } = F, bn = T.B, B = d.B, name = act.replace(/\d+$/, ''), fallen = name === 'fall', E = d.F || [], cm = CM
  skin(F, B, V)
  if (!F.base) { const I = bindBones(B.length / 12), V0 = new Float32Array(F.V.length); skin(F, I, V0), F.base = 1; for (const L of F.links) L.base = holes(F, L, I, V0) }
  const at = (b, p) => carry(B, b, ...p), J = (b) => at(b, F.joint(b)), PL = at(bn.handL, palmL), PR = at(bn.handR, palmR), shown = F.pieces.map((e) => F.game.G.shown(d, e.q))
  for (const n in S) carry(B, S[n].bone, ...S[n].mid, S[n].at)

  // 1. Joints
  for (const L of F.links) {
    const a = at(L.a, L.J), b = at(L.b, L.J), off = len(sub(a, b)) * cm, slack = /shoulder/.test(L.name) ? 4 : 0.7
    off > (L.a >= 26 && /shoulder/.test(L.name) ? 9.5 : slack) && put('joints', `${L.name} apart`, 'bones do not meet', off, b)
    let lost = 0, which = -1, n = 0, sum = 0
    for (let i = 0; i < L.skin.length; i += 2) { const v = L.skin[i], l = hypot(V[v * 3] - b[0], V[v * 3 + 1] - b[1], V[v * 3 + 2] - b[2]), m = L.skin[i + 1] - l; n++, sum += max(0, m); if (m > lost) lost = m, which = v }
    const share = L.skin.length ? sum / n : 0
    lost * cm > 2.4 && share * cm > 0.9 && put('joints', `${L.name} pinched`, 'skin collapses to the bone', lost * cm, b, F.who[which])
    if (L.T.length) { const h = widest(holes(F, L, B, V), L.base, L.r) * cm; h > (L.full < 1 ? L.r * 1.6 : L.r * 0.9) && put('joints', `${L.name} open`, 'one looks into the body', h, b) }
  }
  { // Limbs stretched like rubber
    const E2 = F.edges, worst = {}
    for (let i = 0; i < E2.length; i += 2) { const a = E2[i] * 3, b = E2[i + 1] * 3, l = hypot(V[a] - V[b], V[a + 1] - V[b + 1], V[a + 2] - V[b + 2]), l0 = F.edge0[i / 2], m = l - l0; if (m < 5 || l < l0 * 1.6 || !shown[F.owner[E2[i]]] || F.part[E2[i]] === 'rein' || F.part[E2[i + 1]] === 'rein') continue; const p1 = F.part[E2[i]], p2 = F.part[E2[i + 1]], k = p1 === p2 ? p1 : [p1, p2].sort().join(' to '); if (!worst[k] || m > worst[k][0]) worst[k] = [m, E2[i], E2[i + 1]] }
    for (const k in worst) { const [m, v, w] = worst[k]; put('joints', `${k} stretched`, 'faces pulled long', m * cm, [(V[v * 3] + V[w * 3]) / 2, (V[v * 3 + 1] + V[w * 3 + 1]) / 2, (V[v * 3 + 2] + V[w * 3 + 2]) / 2], `${F.who[v]} bones ${F.A[v]}/${F.B[v]} to ${F.A[w]}/${F.B[w]}`) }
  }
  if (!fallen) for (const [k, s, side] of [['L', 'left', 1], ['R', 'right', -1]]) {
    // Arms, judged in the frame of the chest
    const sh = J(bn['arm' + k]), el = J(bn['fore' + k]), wr = J(bn['hand' + k]), palm = k === 'L' ? PL : PR, u = unit(unturn(B, bn.chest, sub(el, sh))), v = unit(unturn(B, bn.chest, sub(wr, el))), bend = acos(clamp(dot(u, v))), h = 26.5 * sin(bend / 2)
    bend * deg > 152 && put('joints', `${s} elbow folded`, `${round(bend * deg)} degrees`, (bend - 150 / deg) * 26 * cm, el)
    const back = asin(clamp(-u[2])) * deg, lim = 58 - 18 * abs(u[0]); back > lim + 4 && put('joints', `${s} arm wrenched back`, `${round(back)} degrees behind the chest`, (back - lim) / deg * 26.6 * cm, el)
    const inn = asin(clamp(-u[0] * side)) * deg, li = u[2] > 0.2 ? 52 : 22; inn > li + 4 && put('joints', `${s} arm wrenched across`, `${round(inn)} degrees past the midline`, (inn - li) / deg * 26.6 * cm, el)
    if (bend * deg > 24 && u[1] < 0.72) {
      const q = dot(v, u), f = unit([v[0] - u[0] * q, v[1] - u[1] * q, v[2] - u[2] * q]), g = u[2] / (1 - u[1]), f0 = unit([0 - u[0] * g, -(u[1] - 1) * g, 1 - u[2] * g]), z = dot(u, cross(f0, f)), phi = atan2(z, dot(f0, f)) * side * deg, over = phi > 0 ? phi - 100 : -phi - 95
      over > 8 && h * over / deg > 2.5 && put('joints', `${s} elbow bends the wrong way`, `${round(over)} degrees past the limit`, h * over / deg * cm, el, `flexed ${round(bend * deg)}, turned ${round(phi)}`)
    }
    const hand = unit(turn(B, bn['hand' + k], unit(sub(F.joint(bn['hand' + k]), F.joint(bn['fore' + k]))))), wrist = acos(clamp(dot(unit(sub(wr, el)), hand))) * deg
    wrist > 72 && put('joints', `${s} wrist broken`, `${round(wrist)} degrees`, (wrist - 65) / deg * 9.5 * cm, wr)
    const pc = unturn(B, bn.chest, sub(palm, at(bn.chest, F.joint(bn.chest)))), pz = pc[2] - 1, py = pc[1] + 124; pz < -15 && abs(pc[0]) < 21 && py > 80 && py < 150 && put('joints', `${s} hand behind the back`, '', (-pz - 12) * cm, palm)
    // Legs
    const hip = J(bn['thigh' + k]), kn = J(bn['shin' + k]), an = J(bn['foot' + k]), a = unit(sub(kn, hip)), b = unit(sub(an, kn)), kb = acos(clamp(dot(a, b))) * deg, line = unit(sub(an, hip)), m = mixv(hip, an, dot(sub(kn, hip), line) / max(1, len(sub(an, hip)))), pole = sub(kn, m), off = len(pole)
    kb > 152 && put('joints', `${s} knee folded`, `${round(kb)} degrees`, (kb - 150) / deg * 42 * cm, kn)
    if (off > 4) { const toe = turn(B, bn['foot' + k], [0, 0, 1]), q = dot(toe, line), t = unit([toe[0] - line[0] * q, toe[1] - line[1] * q, toe[2] - line[2] * q]), w = acos(clamp(dot(t, unit(pole)))) * deg; w > 58 && put('joints', `${s} knee turned from its foot`, `${round(w)} degrees`, off * (w - 45) / deg * cm, kn) }
    const th = unturn(B, bn.hips, a), sideways = asin(clamp(th[0] * side)) * deg, behind = asin(clamp(-th[2])) * deg; sideways > (d.spec ? 58 : 48) && put('joints', `${s} leg split sideways`, `${round(sideways)} degrees`, (sideways - 45) / deg * 42 * cm, kn), behind > 40 && put('joints', `${s} thigh wrenched back`, `${round(behind)} degrees`, (behind - 35) / deg * 42 * cm, kn)
  }
  if (!fallen) {
    const rel = (a, b) => { let t = 0; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) t += B[a * 12 + r * 4 + c] * B[b * 12 + r * 4 + c]; return acos(clamp((t - 1) / 2)) * deg }
    const n = rel(bn.chest, bn.head), w = rel(bn.hips, bn.chest); n > 78 && put('joints', 'neck wrung', `${round(n)} degrees`, (n - 72) / deg * 14 * cm, J(bn.head)), w > 62 && put('joints', 'waist wrung', `${round(w)} degrees`, (w - 55) / deg * 20 * cm, J(bn.belly))
  }

  // 2. Grips
  const both = (E[36] ?? 0) > 0.6, bow = /bow$/.test(d.style) && !d.xbow, main = bn.main, off = bn.off
  if (!fallen && !d.guard) {
    const range = F.mainRange ??= (() => { let lo = 0, hi = 0; for (let v = 0; v < F.total; v++) if (F.part[v] === 'weapon' && F.A[v] === main) lo = min(lo, F.P[v * 3 + 1]), hi = max(hi, F.P[v * 3 + 1]); return [lo, hi] })(), long = d.long || /two|tool|push/.test(d.style) && !/sword|odachi|katana/i.test(d.c.prop || '')
    const reach = (p, lo, hi) => { const q = unturnPoint(B, main, p), y = clamp(q[1], lo, hi); return hypot(q[0], q[1] - y, q[2]) }
    if (holdsMain(d) && !d.c.crew) {
      const stock = d.gun || d.xbow, g = reach(PR, long || stock ? range[0] : -9, long ? range[1] * 0.8 : stock ? (d.gun && abs(B[main * 12 + 5]) > 0.93 ? range[1] * 0.9 /* it stands on its butt: he has it by the barrel */ : max(6, range[1] * 0.35)) : 5); g * cm > 2.5 && put('grips', 'right palm off its weapon', d.c.prop, g * cm, PR)
      if (both) { const lo = range[0], hi = long || d.xbow || d.gun ? range[1] * 0.85 : 4, h = reach(PL, lo, hi); h * cm > 3 && put('grips', 'left palm off the shaft', d.c.prop, h * cm, PL); const a = unturnPoint(B, main, PL)[1], b = unturnPoint(B, main, PR)[1]; abs(a - b) < 8 && put('grips', 'both fists on one spot', d.c.prop, (9 - abs(a - b)) * cm, PL) }
    }
    if (bow) {
      const C = carry(B, off, 0, 0, 0), draw = E[38] ?? 0, held = E[39] ?? 0, nock = carry(B, bn.nock, 0, 0, 0), l = len(sub(PL, C)); l * cm > 3 && put('grips', 'left palm off the bow', '', l * cm, PL)
      if (held > 0.9) { const s = len(sub(PR, nock)); s * cm > 4.5 && put('grips', 'fingers off the string', `drawn ${round(draw * 100)} percent`, s * cm, PR) }
      if (draw > 0.8 && held > 0.5) { const jaw = at(bn.head, [-5, 158, 7]), a = len(sub(PR, jaw)) - 9; a * cm > 4 && put('grips', 'drawing hand not at the jaw', '', a * cm, PR, `hand ${round((jaw[1] - PR[1]) * cm)} cm below the jaw`) }
      if (F.pieces.some((e, i) => e.head === 'arrow' && shown[i]) && held > 0.5) {
        const o = carry(B, bn.flag, 0, 0, 0), u = turn(B, bn.flag, [0, 0, 1]), k = dot(sub(C, o), u), p = [o[0] + u[0] * k, o[1] + u[1] * k, o[2] + u[2] * k], g = len(sub(C, p)); g * cm > 7.5 && put('grips', 'arrow not on the bow hand', '', g * cm, p); k < 0 && put('grips', 'arrow in front of the bow', '', -k * cm, p)
        const s = len(sub(o, nock)); s * cm > 3 && put('grips', 'arrow off the string', '', s * cm, o)
        g < 2.2 && draw > 0.3 && put('grips', 'arrow through the bow fist, not on top of it', '', (5 - g) * cm, C)
      }
    } else if (d.offItem && !d.offBack && F.pieces.some((e) => e.head === 'shield')) {
      const C = carry(B, off, 0, 0, 0), g = len(sub(PL, C)); g * cm > 4 && put('grips', 'left palm off the shield', d.c.shield, g * cm, PL)
      // Kite, heater, rodela and every rider's shield hang on the forearm. A boss is held in the fist.
      if (d.spec || ['kite', 'heater', 'rodela', 'jade'].includes(d.c.shield)) {
        // Strapped: the forearm lies flat behind the middle of the shield, straps within 7 cm of the wood
        const el = J(bn.foreL), wr = J(bn.handL), e = unturnPoint(B, off, mixv(el, wr, 0.2)), m = unturnPoint(B, off, mixv(el, wr, 0.6)), wood = max(0, abs(e[2]) - 7), side = max(0, abs(m[0]) - 8), loose = hypot(wood, side)
        loose * cm > 5 && put('grips', 'shield held out on the fist, not strapped', d.c.shield, loose * cm, mixv(el, wr, 0.2), `elbow ${round(abs(e[2]) * cm)} cm behind the wood, forearm ${round(abs(m[0]) * cm)} cm off its middle`)
      }
    } else if (d.offItem && d.c.shield === 'axe') { const q = unturnPoint(B, off, PL), y = clamp(q[1], -30, 20), g = hypot(q[0], q[1] - y, q[2]); g * cm > 2.5 && put('grips', 'left palm off its axe', '', g * cm, PL) }
  }

  // 3. Clipping
  const hold = [holdsMain(d) || bow ? PR : null, PL], q = [0, 0, 0], X = [0, 0, 0]
  for (const set of F.sets) {
    if (fallen && !['weapon', 'shield'].includes(set.name)) continue
    const { n, idx, wt, bodies: bs, base, worn } = set, nb = bs.length, best = new Float32Array(nb), where = new Int32Array(nb).fill(-1), many = new Int32Array(nb), item = ['weapon', 'shield', 'bow', 'string', 'arrow', 'second axe'].includes(set.name), slack = fallen ? 4 : 0
    if ((set.name === 'weapon' && d.mainBack) || (set.name === 'shield' && d.offBack)) continue
    for (let i = 0; i < n; i++) {
      const a = idx[i * 3] * 3, b = idx[i * 3 + 1] * 3, c = idx[i * 3 + 2] * 3, u = wt[i * 3], v = wt[i * 3 + 1], w = wt[i * 3 + 2]
      if (!shown[F.owner[a / 3]]) continue
      q[0] = V[a] * u + V[b] * v + V[c] * w, q[1] = V[a + 1] * u + V[b + 1] * v + V[c + 1] * w, q[2] = V[a + 2] * u + V[b + 2] * v + V[c + 2] * w
      for (let k = 0; k < nb; k++) {
        const s = bs[k], dx = q[0] - s.at[0], dy = q[1] - s.at[1], dz = q[2] - s.at[2]
        if (dx * dx + dy * dy + dz * dz > s.r * s.r) continue
        const pad = (item || (set.name === 'skirt' && d.spec) || (set.name === 'cloak' && k < 3)) && !fallen ? (s.pad || 0) + (set.name === 'cloak' ? 1.4 : 0) : 0, deep = s.deep(back(B, s.bone, q, X)) + pad - base[i * nb + k] - slack
        if (deep <= set.limit) continue
        if (item) {
          // The hand that holds and the wrist behind it touch by right
          const nm = s.name, left = set.name !== 'weapon' || both
          if (/hand/.test(nm)) { if (nm[0] === 'r' ? set.name !== 'shield' && set.name !== 'second axe' : left) continue }
          const near = (P, d2) => P && hypot(q[0] - P[0], q[1] - P[1], q[2] - P[2]) < d2
          if (/forearm/.test(nm) && (nm[0] === 'r' ? near(hold[0], 12) && set.name !== 'shield' : left && (set.name === 'shield' ? deep < 5 + pad : near(PL, 12)))) continue
          if (/right forearm|right upper/.test(nm) && set.name === 'weapon' && d.long && deep < 3.2 + pad) continue
        }
        many[k]++; if (deep > best[k]) best[k] = deep, where[k] = i
      }
    }
    for (let k = 0; k < nb; k++) if (many[k] > 1 || best[k] > set.limit * 2) { const i = where[k], a = idx[i * 3] * 3, b = idx[i * 3 + 1] * 3, c = idx[i * 3 + 2] * 3, m = [0, 1, 2].map((e) => V[a + e] * wt[i * 3] + V[b + e] * wt[i * 3 + 1] + V[c + e] * wt[i * 3 + 2]); const mounted = bs[k].bone >= 26, cloth = mounted && (set.name === 'skirt' || set.name === 'cloak')
      // Cloth lost inside the mount shows only where it dives in, so more than 12 cm counts as 12
      put(mounted && !['trapper', 'barding', 'tassels'].includes(set.name) || ['saddle', 'trapper', 'barding'].includes(set.name) ? 'riders' : 'clipping', set.name, bs[k].name, cloth ? min(12, best[k] * cm) : best[k] * cm, m, `${round(100 * many[k] / n)} percent of it inside${cloth && best[k] * cm > 12 ? `, ${round(best[k] * cm)} cm deep` : ''}; ${F.who[a / 3]}`) }
  }
  if (!fallen) {
    const seg = {}, R = (t, leg) => along(leg ? T.legR : T.armR, t)
    for (const [k, s] of [['L', 'left'], ['R', 'right']]) seg[s] = { S: J(bn['arm' + k]), E: J(bn['fore' + k]), W: J(bn['hand' + k]), P: k === 'L' ? PL : PR, H: J(bn['thigh' + k]), K: J(bn['shin' + k]), A: J(bn['foot' + k]), F: at(bn['foot' + k], [F.joint(bn['foot' + k])[0], 4, 8]) }
    const inside = (p, names) => { let m = -50, w = ''; for (const n of names) { const s = S[n]; if (!s) continue; const e = s.deep(back(B, s.bone, p, X)); if (e > m) m = e, w = n } return [m, w] }
    const trunk = ['hips', 'belly', 'chest'], beastly = ['horse shoulder', 'horse croup', 'horse neck', 'horse neck 2', 'horse neck 3', 'horse head']
    for (const s of ['left', 'right']) {
      const g = seg[s], o = s === 'left' ? 'right' : 'left'
      const list = [['upper arm', mixv(g.S, g.E, 0.72), R(0.72), 4.5], ['elbow', g.E, R(1), 3], ['forearm', mixv(g.E, g.W, 0.5), R(1.5), 2.5], ['wrist', g.W, R(2), 2], ['hand', g.P, 4.2, 2]]
      let w = [0]; for (const [n, p, r, l] of list) { const [m, b] = inside(p, trunk), v = m + r; v > l && v > w[0] && (w = [v, n, b, p]) } w[0] && put('clipping', `${s} ${w[1]}`, 'own trunk', w[0] * cm, w[3], w[2])
      w = [0]; for (const [n, p, r] of list.slice(1)) { const [m] = inside(p, ['head']), v = m + r; v > (bow || d.xbow || d.gun ? 5.5 : 2.5) && v > w[0] && (w = [v, n, 0, p]) } w[0] && put('clipping', `${s} ${w[1]}`, 'own head', w[0] * cm, w[3])
      if (d.spec) { w = [0]; for (const [n, p, r] of list.slice(1)) { const [m, b] = inside(p, beastly), v = m + r; v > 2.5 && v > w[0] && (w = [v, n, b, p]) } w[0] && put('riders', `${s} ${w[1]}`, w[2], w[0] * cm, w[3]) }
      const x = gapOf(g.E, mixv(g.E, g.W, 0.8), seg[o].S, seg[o].E), v = R(1 + x[1] * 0.8) + R(x[2]) - x[0]; v > 2.5 && put('clipping', `${s} forearm`, `${o} upper arm`, v * cm, x[3])
      if (d.spec) for (const [n, p, r] of [['thigh', mixv(g.H, g.K, 0.45), R(0.45, 1)], ['knee', g.K, R(1, 1)], ['shin', mixv(g.K, g.A, 0.6), R(1.6, 1)], ['foot', g.F, 4.5]]) { const [m, b] = inside(p, ['horse shoulder', 'horse croup']), v = m + r; v > (n === 'thigh' ? 9 : 5) && put('riders', `${s} ${n} inside the mount`, b, v * cm, p) }
    }
    const l = seg.left, r = seg.right, x = gapOf(l.E, mixv(l.E, l.W, 0.8), r.E, mixv(r.E, r.W, 0.8)), v = R(1 + x[1] * 0.8) + R(1 + x[2] * 0.8) - x[0]; v > 2.5 && put('clipping', 'left forearm', 'right forearm', v * cm, x[3])
    for (const [a, b, c, e, n, r0, r1] of [[l.K, l.A, r.K, r.A, 'shins', 1, 1], [mixv(l.H, l.K, 0.5), l.K, mixv(r.H, r.K, 0.5), r.K, 'thighs', 0.5, 0.5], [l.K, l.A, mixv(r.H, r.K, 0.5), r.K, 'left shin and right thigh', 1, 0.5], [r.K, r.A, mixv(l.H, l.K, 0.5), l.K, 'right shin and left thigh', 1, 0.5]]) { const x = gapOf(a, b, c, e), v = R(r0 + x[1] * (r0 === 1 ? 1 : 0.5), 1) + R(r1 + x[2] * (r1 === 1 ? 1 : 0.5), 1) - x[0]; v > 2 && put('clipping', n, 'through each other', v * cm, x[3]) }
    // Limbs that pass right through cloth: a line down the bone meets the sheet
    const sheets = F.sheets ??= (() => { const o = {}; F.tpart.forEach((k, t) => { ['skirt', 'cloak', 'trapper', 'pauldron'].includes(k) && (o[k] ??= []).push(F.tris[t * 3], F.tris[t * 3 + 1], F.tris[t * 3 + 2]) }); return o })()
    const through = (cat, sheet, a, b, from, name) => {
      const T3 = sheets[sheet]; if (!T3) return
      const u = sub(b, a), l = len(u), dir = unit(u), o = [a[0] + dir[0] * l * from, a[1] + dir[1] * l * from, a[2] + dir[2] * l * from], s = hits(V, T3, o, dir, l * (1 - from)); if (!s) return
      const p = [o[0] + dir[0] * s, o[1] + dir[1] * s, o[2] + dir[2] * s], i = hitAt, v = (k) => [V[T3[i + k] * 3], V[T3[i + k] * 3 + 1], V[T3[i + k] * 3 + 2]], N = unit(cross(sub(v(1), v(0)), sub(v(2), v(0)))), out = (l * (1 - from) - s) * abs(dot(dir, N)); out * cm > 2 && put(cat, `${name} through the ${sheet}`, 'the bone itself passes the cloth', out * cm, p, F.who[T3[i]])
    }
    for (const s of ['left', 'right']) { const g = seg[s]; through('clipping', 'skirt', g.H, g.K, 0.2, `${s} thigh`), through('clipping', 'skirt', g.K, g.A, 0, `${s} shin`), through('clipping', 'cloak', g.S, g.E, 0.45, `${s} upper arm`), through('clipping', 'cloak', g.E, g.W, 0, `${s} forearm`), d.spec && (through('riders', 'trapper', g.K, g.A, 0, `${s} shin`), through('riders', 'trapper', g.A, g.F, 0, `${s} foot`)) }
    if (d.spec) {
      const H = F.H; for (const [n, b] of [['near fore', H.FL], ['off fore', H.FR], ['near hind', H.HL], ['off hind', H.HR]]) through('riders', 'trapper', J(b + 1), J(b + 2), 0, `${n} leg`), through('riders', 'trapper', J(b + 2), J(b + 3), 0, `${n} cannon`)
      // The seat: from the bottom of the pelvis straight down to the leather
      const seat = F.seatT ??= Uint32Array.from(F.tpart.flatMap((k, t) => (k === 'saddle' || k === 'beast' ? [F.tris[t * 3], F.tris[t * 3 + 1], F.tris[t * 3 + 2]] : []))), p = at(bn.hips, [0, 100, -2]), s = hits(V, seat, p, [0, -1, 0], 70), g = s ? s - 17.5 : 40
      // The archer in the tower stands
      if (!d.spec.stand) g * cm > 3 && put('riders', 'seat above the saddle', 'daylight under the rider', g * cm, p), g * cm < -7 && put('riders', 'seat sunk into the saddle', '', -g * cm, p)
    }
  }

  // 4. Ground. The view lifts every soldier, so the grass lies this much below his own zero.
  const ground = -LIFT / (d.cm * d.big)
  if (!d.spec || !fallen) {
    const low = {}; for (let v = 0; v < F.total; v++) { if (!F.used[v] || !shown[F.owner[v]]) continue; const k = F.part[v], y = V[v * 3 + 1] - ground - (/skirt|cloak|scabbard|quiver/.test(k) ? 0 : F.sunk?.[v] ?? 0); if (y < (low[k]?.[0] ?? 0)) low[k] = [y, v] }
    for (const k in low) { const [y, v] = low[k], lim = k === 'foot' || k === 'beast' || k === 'stirrup' ? 1.4 : fallen ? 5 : 3; -y * cm > lim && k !== 'flag' && put('ground', `${k} under the ground`, '', -y * cm, [V[v * 3], y + ground, V[v * 3 + 2]], F.who[v]) }
  }
  if (fallen && F.end) { let y = 1e9, v = 0; for (let i = 0; i < F.total; i++) if (F.used[i] && ['coat', 'leg', 'sleeve', 'headgear', 'skirt'].includes(F.part[i]) && V[i * 3 + 1] < y) y = V[i * 3 + 1], v = i; (y - ground) * cm > 5 && put('ground', 'the dead man floats', '', (y - ground) * cm, [V[v * 3], y, V[v * 3 + 2]]) }
  if (!fallen && !d.spec && /stand|ready|attack|shoot|brace|guard|heal|work/.test(name)) { const lo = (F.soles ??= soles(F)).map((s) => min(...s.map((v) => V[v * 3 + 1]))); min(...lo) * cm > 1.5 && put('ground', 'both feet in the air', '', (min(...lo) - ground) * cm, J(bn.footR)) }
}
const unturnPoint = (B, i, p) => back(B, i, p)
function soles(F) {
  const bn = F.game.T.B, list = F.d.spec ? [F.H.FL + 3, F.H.FR + 3, F.H.HL + 3, F.H.HR + 3] : [bn.footL, bn.footR]
  return list.map((b) => { const o = []; for (let v = 0; v < F.total; v++) if (F.P[v * 3 + 1] < 1.2 && (F.A[v] === b && F.W[v] < 0.5 || F.B[v] === b && F.W[v] >= 0.5)) o.push(v); return o })
}
// ----- Between two frames: sliding feet and jumps -----
export function motion(F, act) {
  const { d, game: { T }, P, A, B: Bn } = F, bn = T.B, S = (F.soles ??= soles(F)), ends = S.map((l) => { let a = 1e9, b = -1e9; for (const v of l) a = min(a, P[v * 3 + 2]), b = max(b, P[v * 3 + 2]); return (a + b) / 2 }), foot = S.map(() => null), last = {}, prev = {}, hop = {}, out = []
  const marks = { 'left elbow': bn.foreL, 'right elbow': bn.foreR, 'left hand': bn.handL, 'right hand': bn.handR, 'left knee': bn.shinL, 'right knee': bn.shinR, 'left foot': bn.footL, 'right foot': bn.footR, head: bn.head, hips: bn.hips }, name = act.replace(/\d+$/, '')
  const names = d.spec ? ['near forehoof', 'off forehoof', 'near hindhoof', 'off hindhoof'] : ['left foot', 'right foot']
  return (dt, gone, phase, put) => {
    const B = d.B, k = 1 / (d.cm * d.big * d.wide), step = gone * k
    // Feet and hooves. Flat on the ground he may not slide. On the toe or the heel he may turn, but not drag it along.
    if (name !== 'fall') S.forEach((list, i) => {
      if (!list.length) return
      let y = 1e9, v = 0, fore = 1e9, aft = 1e9; const p = [0, 0, 0]
      for (const s of list) { const q = carry(B, F.W[s] < 0.5 ? A[s] : Bn[s], P[s * 3], P[s * 3 + 1], P[s * 3 + 2]); if (P[s * 3 + 2] > ends[i]) fore = min(fore, q[1]); else aft = min(aft, q[1]); if (q[1] < y) y = q[1], v = s, p[0] = q[0], p[1] = q[1], p[2] = q[2] }
      const f = foot[i], flat = y * CM < 1.2 && abs(fore - aft) * CM < 2, touch = flat ? 'slides while flat on the ground' : y * CM < 0.4 ? 'drags its tip along the ground' : null
      if (touch && f && f.touch === touch) { const s = f.v, q = carry(B, F.W[s] < 0.5 ? A[s] : Bn[s], P[s * 3], P[s * 3 + 1], P[s * 3 + 2]); f.x += q[0] - f.q[0], f.z += q[2] - f.q[2] + step; const m = hypot(f.x, f.z) * CM; m > (flat ? 3.5 : 6) && put('ground', `${names[i]} ${touch}`, '', m, p), f.v = v, f.q = p.slice() }
      else foot[i] = touch ? { v, q: p.slice(), x: 0, z: 0, touch } : null
    })
    for (const n in marks) {
      const q = carry(B, marks[n], ...F.joint(marks[n])), l = last[n]; last[n] = q; if (!l) continue
      const fast = /hand/.test(n) ? 30 : /foot|knee/.test(n) ? 26 : 22, m = len(sub(q, l)) * CM / dt / 60, a = prev[n], b = hop[n]; prev[n] = m
      // A jump: one frame far faster than the frames beside it
      if (b && b.m > 6 && b.m > 3.2 * max(b.a, m, 0.6)) b.m <= fast && put('joints', `${n} jumps`, `${b.m.toFixed(0)} cm in a sixtieth of a second`, b.m, b.q, '', b.phase)
      hop[n] = a != null ? { m, a, q, phase } : null
      m > fast && put('joints', `${n} jumps`, `${m.toFixed(0)} cm in a sixtieth of a second`, m, q, '', phase)
    }
  }
}

// ----- Play every movement and keep the worst of each fault -----
export function measure(F, { acts = null, phases = 12, each = null } = {}) {
  const list = [], all = F.game.G.acts(F.d), out = [], sums = {}
  for (const act of all) {
    if (acts && !acts.some((a) => a === act || a === act.replace(/\d+$/, ''))) continue
    F.actor = F.game.G.make(F.realm, F.kind, F.seed), F.d = F.game.G.rig(F.actor)
    const found = new Map(), sum = sums[act] = {}, rider = !!F.d.spec, mount = rider ? { camel: 'camel', elephant: 'elephant' }[F.d.pieces.map((q) => q.piece.key.split('/')[0]).find((k) => k === 'camel' || k === 'elephant')] : null
    const put = (phase) => (cat, what, against, cm, at, note = '', ph = phase) => {
      if (!(cm > 0)) return
      if (rider && cat === 'clipping' && /thigh|shin|skirt/.test(what + against)) cat = 'riders'
      if (mount) against = against.replace(/^horse /, mount + ' ')
      const loose = /degrees|percent|sixtieth/.test(against), key = `${cat}|${what}|${loose ? '' : against}`, f = found.get(key)
      each && each(ph, { cat, what, against, cm, at, note })
      if (!f) found.set(key, { realm: F.realm, kind: F.kind, style: F.d.style, act, phase: ph, cat, what, against, cm, at: at.map((v) => +v.toFixed(1)), note, phases: 1, last: ph, top: cm, sum: cm })
      else { if (f.last !== ph) f.phases++, f.last = ph, f.top = 0; f.sum += max(0, cm - f.top), f.top = max(f.top, cm); if (cm > f.cm) f.cm = cm, f.phase = ph, f.at = at.map((v) => +v.toFixed(1)), f.note = note, f.against = against }
    }
    let i = 0; const step = motion(F, act)
    F.end = false
    F.game.G.play(F.actor, act, phases, (n) => { F.end = act.startsWith('fall') && n === phases - 1, pose(F, act, put(n)), i = n }, (dt, gone) => step(dt, gone, i, put(i)))
    for (const f of found.values()) sum[f.cat] = (sum[f.cat] || 0) + f.sum, f.cm = +f.cm.toFixed(1), delete f.last, delete f.top, f.sum = +f.sum.toFixed(1), out.push(f)
  }
  return { found: out, sums }
}

// ----- Shapes that are wrong while nothing moves: each a number against what a photograph of the real thing gives -----
// [what, value, unit, low, high, note]; value outside low..high is a fault. Beauty is not measured here.
export function form(F) {
  const { P, A, B, part, d, H, V } = F, out = [], bn = F.game.T.B, p = (v) => [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]], pick = (f) => { const o = []; for (let v = 0; v < F.total; v++) if (f(v)) o.push(v); return o }, mid = (a) => a.sort((x, y) => x - y)[a.length >> 1]
  F.game.G.play(F.actor, 'stand1', 1, () => skin(F, d.B, V), null)
  const cap = pick((v) => part[v] === 'pauldron' && P[v * 3] > 0 && P[v * 3 + 1] > 141)
  if (cap.length > 30) { // the ball that fits the shoulder cap best
    let c = [20, 142, -1], r = 9; for (let k = 0; k < 60; k++) { let g = [0, 0, 0], s = 0; for (const v of cap) { const q = sub(p(v), c), l = len(q); s += l; for (let i = 0; i < 3; i++) g[i] += q[i] * (1 - r / l) } r = s / cap.length; for (let i = 0; i < 3; i++) c[i] += g[i] / cap.length }
    let e = 0; for (const v of cap) e += (len(sub(p(v), c)) - r) ** 2; out.push(['pauldron cap differs from a plain ball by', 100 * sqrt(e / cap.length) / r, '% of its radius', 8, 99, 'knPauldron: one half ball, r 10.2 cos(b), height 6.6'])
  }
  const main = pick((v) => part[v] === 'weapon' && A[v] === bn.main)
  if (main.length && !d.mainBack) { const row = {}; for (const v of main) { const y = round(P[v * 3 + 1] * 2), e = (row[y] ??= [1e9, -1e9, 1e9, -1e9, 0]); e[0] = min(e[0], P[v * 3]), e[1] = max(e[1], P[v * 3]), e[2] = min(e[2], P[v * 3 + 2]), e[3] = max(e[3], P[v * 3 + 2]), e[4]++ } const w = Object.values(row).filter((e) => e[4] > 3).map((e) => (e[1] - e[0] + e[3] - e[2]) / 2); w.length && out.push(['weapon as wide on the screen at play zoom as', mid(w) * d.cm * d.big * 900 / 21.4, 'px (900 px high, span 21.4)', 1.5, 99, d.c.prop]) }
  if (!H) return out
  const top = (list) => list.reduce((m, v) => max(m, V[v * 3 + 1]), 0), J = d.spec.joint, wither = top(pick((v) => part[v] === 'beast' && !F.mane[v] && (A[v] === H.fore || B[v] === H.fore) && A[v] !== H.neck && B[v] !== H.neck && abs(P[v * 3 + 2] - J[0][2]) < 26 && abs(P[v * 3]) < 9)), poll = carry(d.B, H.head, ...J[5]), long = len(sub(J[3], J[2])) + len(sub(J[4], J[3])) + len(sub(J[5], J[4])), horse = d.pieces.some((q) => /^horse/.test(q.piece.key))
  if (horse) {
    out.push(['horse poll above the ground, in withers', poll[1] / wither, '', 1.27, 1.6, 'knHorse neck tube and knRide: standing with the head up'], ['horse neck length, in withers', long / wither, '', 0.48, 0.65, 'spec.joint 2 to 3'])
    // How far the mane stands off the neck
    const u = unit(sub(J[5], J[2])), L = len(sub(J[5], J[2])), necks = [H.neck, H.neck2, H.neck3], spot = (v) => { const q = sub(p(v), J[2]); return [dot(q, u) / L, 0, abs(q[0])] }, coat = pick((v) => part[v] === 'beast' && !F.mane[v] && (necks.includes(A[v]) || necks.includes(B[v]))).map(spot), at = (t) => coat.filter((q) => abs(q[0] - t) < 0.14)
    const mane = pick((v) => F.mane[v]).map(spot), off = mane.map((m) => { const q = at(m[0]); return q.length ? m[2] - max(...q.map((q) => q[2])) : -99 }).filter((x) => x > -50); off.length && out.push(['mane stands out sideways from the neck by', max(...off) * CM, 'cm', -99, 3, 'knHorse mane grid: one sheet 13 x 4, 2.2 thick'])
  }
  const chest = pick((v) => part[v] === 'trapper' && P[v * 3 + 1] > 88 && P[v * 3 + 1] < 128 && P[v * 3 + 2] > 20 && abs(P[v * 3]) > 8); if (chest.length && F.barrel) { const off = chest.map((v) => -F.barrel(p(v))).filter((x) => x < 45); off.length && out.push(['caparison stands off the shoulder by', mid(off) * CM, 'cm', 5, 14, 'knTrapper: 2.8 on the back, front sheet z 60 + 15.5']) }
  const rein = F.tpart.flatMap((k, t) => ([0, 1, 2].some((c) => part[F.tris[t * 3 + c]] === 'rein') ? [t] : [])); let l = 0; for (const t of rein) for (let c = 0; c < 3; c++) { const a = F.tris[t * 3 + c] * 3, b = F.tris[t * 3 + (c + 1) % 3] * 3; l = max(l, hypot(V[a] - V[b], V[a + 1] - V[b + 1], V[a + 2] - V[b + 2])) } l && out.push(['longest dead straight piece of rein', l * CM, 'cm', 0, 25, 'knHorse reins: a tube of 3 points'])
  return out
}
