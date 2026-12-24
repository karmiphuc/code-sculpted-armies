// Does he move like a man? Every soldier on foot, in every movement, against what real people do. No browser.
// node tools/look/anatomy.mjs [REALM:KIND,...|all] [ACTS|moves|blows|all] [src=DIR] [curve=1] [list=25] [each=1]
//   Without words: all soldiers on foot, all movements that are not blows. Prints the broken limits, worst first, and ends with an error if there is one.
//   seed=N: another man of the same kind (7).   part=1/3: only every third soldier, to share the work among processes
//   One or a few soldiers, or each=1: a table of his angles, speeds and steps as well; curve=1 the curves through one stride. by=1: grouped by movement.
//   moves: walk jog run carry charge start stop turn stand ready brace guard shift alarm calm, and the clash: rush (the run at the enemy) clash (the last stride and its blow) take press (he receives it) rock (the shock)      blows: attack shoot hit work heal
//   Angles in degrees, lengths in centimetres of the man of 178. Knee 0 is a straight leg, elbow 0 a straight arm.
import { openGame, fit } from './gauge.mjs'
const args = process.argv.slice(2), opt = Object.fromEntries(args.filter((a) => /^\w+=/.test(a)).map((a) => a.split('='))), [men = 'all', acts = 'moves'] = args.filter((a) => !/^\w+=/.test(a))
const game = openGame(opt.src || 'src'), J = game.X('knJoint'), kindOf = game.X('te'), rollY = game.X('knRollY'), rollZ = game.X('knRollZ'), D = 180 / Math.PI, HZ = 120, sole = J[13][1]
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = (a) => Math.hypot(...a), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], ang = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b) / len(a) / len(b)))) * D
const unit = (a) => { const l = len(a) || 1; return a.map((c) => c / l) }
const at = (B, i, p = J[i]) => { const k = i * 12; return [0, 4, 8].map((r) => B[k + r] * p[0] + B[k + r + 1] * p[1] + B[k + r + 2] * p[2] + B[k + r + 3]) }
const axis = (B, i, v) => { const k = i * 12; return [0, 4, 8].map((r) => B[k + r] * v[0] + B[k + r + 1] * v[1] + B[k + r + 2] * v[2]) }
// The turn of bone i seen from bone o: forward (+), turn, sideways
const from = (B, o, i) => { const X = axis(B, o, [1, 0, 0]), Y = axis(B, o, [0, 1, 0]), Z = axis(B, o, [0, 0, 1]), y = axis(B, i, [0, 1, 0]), z = axis(B, i, [0, 0, 1]), q = [dot(y, X), dot(y, Y), dot(y, Z)]; return { pitch: Math.atan2(q[2], q[1]) * D, side: Math.atan2(q[0], q[1]) * D, turn: Math.atan2(dot(z, X), dot(z, Z)) * D } }

// ----- What is allowed -----
const JOINTS = { // of every movement
  kneeL: [-1, 140, 'knee'], kneeR: [-1, 140, 'knee'], elbowL: [0, 148, 'elbow'], elbowR: [0, 148, 'elbow'], bodyTurn: [-45, 45, 'chest turned against pelvis'], bodySide: [-30, 30, 'chest bent sideways'], bodyPitch: [-25, 50, 'trunk bent'], headTurn: [-70, 70, 'head turned against chest'], headPitch: [-45, 45, 'head nods against chest'], backL: [-50, 180, 'upper arm behind the body'], backR: [-50, 180, 'upper arm behind the body'],
}
const near = (p, q) => Math.abs(p - q - Math.round(p - q))
const span = (R, k) => { let a = 1e9, b = -1e9; for (const r of R) a = Math.min(a, r[k]), b = Math.max(b, r[k]); return [a, b] }

const jogAt = (() => { try { return game.X('gaJog') } catch { return 0 } })(), JOG = (e) => (jogAt && e.tread ? e.tread[jogAt] : undefined) // does he jog
const toeAt = (() => { try { return game.X('gaToe') } catch { return 0 } })(), TOE = (e) => (toeAt && e.tread ? e.tread[toeAt] : 0) // what his shoes are longer than a foot
function record(F, act) { // 120 pictures a second
  const { d } = F, rows = []; let all = 0, T = 0, way = 0
  game.G.play(F.actor, act, 4, () => {}, (dt) => { all += dt })
  const G = fit(game, F.realm, F.kind, { seed: +(opt.seed || 7) }), e = G.d, N = Math.max(12, Math.min(480, Math.round(all * HZ)))
  Object.defineProperty(e, 'beat', { get: () => 1, set() {} }) // every picture gets its own pose: the game leaves out every second one of a man who stands
  game.G.play(G.actor, act, N, (i, p) => {
    const B = e.B, hip = at(B, 11), knee = at(B, 12), ank = at(B, 13), hipR = at(B, 14), kneeR = at(B, 15), ankR = at(B, 16), sh = at(B, 5), el = at(B, 6), wr = at(B, 7), shR = at(B, 8), elR = at(B, 9), wrR = at(B, 10), pel = at(B, 0), head = at(B, 4, [0, 166, 2])
    const fwd = axis(B, 0, [0, 0, 1]), chest = axis(B, 2, [0, 0, 1]), chestUp = axis(B, 2, [0, 1, 0]), headUp = axis(B, 4, [0, 1, 0]), right = axis(B, 0, [1, 0, 0]), pelUp = axis(B, 0, [0, 1, 0])
    const swing = (h, k) => { const t = sub(k, h); return Math.atan2(t[2], -t[1]) * D }
    // a knee that bends the wrong way counts below zero
    const bend = (h, k, a, i) => { const A = ang(sub(k, h), sub(a, k)), s = axis(B, i, [0, 0, 1]), q = dot(sub(a, k), s); return A > 2 && q > 0 ? -A : A }
    const arm = (s, el) => { const q = sub(el, s), Y = chestUp, Z = chest; return dot(q, Y) > -9 ? 0 : Math.atan2(dot(q, Z), -dot(q, Y)) * D } /* a lifted arm is not behind him */, wide = (s, el, k) => { const q = sub(el, s); return Math.atan2(k * dot(q, axis(B, 2, [1, 0, 0])), Math.max(4, -dot(q, chestUp))) * D }
    const body = from(B, 0, 2), nod = from(B, 2, 4), foot = (n) => { const z = axis(B, n, [0, 0, 1]), q = at(B, n), tip = Math.atan2(-z[1], Math.hypot(z[0], z[2])), k = Math.hypot(z[0], z[2]) || 1, r = rollZ(tip); return [q[0] - z[0] / k * r, q[1] - sole - rollY(tip) - (TOE(e) && tip > 0 ? TOE(e) * Math.sin(tip) * Math.min(1, tip * 3) * (tip < 0.35 ? 0 : tip > 0.95 ? 1 : (tip - 0.35) / 0.6) : 0), q[2] - z[2] / k * r, tip] } // where the foot would stand if it were rolled back flat: it rolls over ball, toes and heel without slipping
    rows.push({ p, T, hipL: hip, hipR, shoulderL: sh, shoulderR: shR, wristL: wr, wristR: wrR, elbowLat: el, elbowRat: elR, pointR: at(B, 21, [0, e.bar ? e.bar[1] : 80, 0]), pointL: at(B, 22, [0, 0, 62]), kneeL: bend(hip, knee, ank, 12), kneeR: bend(hipR, kneeR, ankR, 15), thighL: swing(hip, knee), thighR: swing(hipR, kneeR), pelvis: pel[1], sway: pel[0], pelZ: pel[2], elbowL: ang(sub(el, sh), sub(wr, el)), elbowR: ang(sub(elR, shR), sub(wrR, elR)), armR: swing(shR, elR), armL: swing(sh, el), backR: arm(shR, elR), backL: arm(sh, el), wideL: wide(sh, el, 1), wideR: wide(shR, elR, -1), footL: ank[2] - pel[2], footR: ankR[2] - pel[2], ankL: ank[1], ankR: ankR[1], ankX: ank[0], ankRX: ankR[0], yawP: Math.atan2(fwd[0], fwd[2]) * D, yawC: Math.atan2(chest[0], chest[2]) * D, drop: Math.atan2(right[1], right[0]) * D, pelP: Math.atan2(pelUp[2], pelUp[1]) * D, lean: Math.atan2(chestUp[2], chestUp[1]) * D, tilt: Math.atan2(chestUp[0], chestUp[1]) * D, nod: Math.atan2(headUp[2], headUp[1]) * D, headX: head[0], headY: head[1], headZ: head[2], yawH: (() => { const h = axis(B, 4, [0, 0, 1]); return Math.atan2(h[0], h[2]) * D })(), bodyTurn: body.turn, bodySide: body.side, bodyPitch: body.pitch, headTurn: nod.turn, headPitch: nod.pitch, soleL: foot(13), soleR: foot(16), way, a: Math.atan2(e.sinA, e.cosA), dirL: unit(sub(el, sh)), dirR: unit(sub(elR, shR)) })
  }, (dt, gone) => { T += dt, way += gone / (e.cm * e.big * e.wide) })
  return { rows, d: e, secs: T, hz: rows.length / T }
}

// How far a foot that bears weight slips over the ground: the lowest point of the sole should not move while it is down
function slides(rows, k, hz) {
  let worst = 0, sum = 0, down = 0, px = 0, pz = 0, x = 0, z = 0, held = false
  // the way of the man over the ground, straight on or in a turn
  const W = rows.map((r, i) => { if (i) { const g = r.way - rows[i - 1].way; px += Math.sin(r.a) * g, pz += Math.cos(r.a) * g } return [px, pz] })
  const world = (i, q) => { const c = Math.cos(rows[i].a), n = Math.sin(rows[i].a); return [W[i][0] + q[0] * c + q[2] * n, W[i][1] - q[0] * n + q[2] * c] }
  for (let i = 0; i + 1 < rows.length; i++) {
    const S = rows[i][k], N = rows[i + 1][k]
    if (S[1] < 0.25 && N[1] < 0.25) down++; if (rows.slice(Math.max(0, i - 1), i + 3).every((r) => r[k][1] < 0.25)) { const a = world(i, S), b = world(i + 1, N); if (!held) sum = 0; sum += Math.hypot(b[0] - a[0], b[1] - a[1]), worst = Math.max(worst, sum), held = true } else held = false
  }
  return { slide: worst, duty: down / (rows.length - 1) }
}

// A blow comes out of the ground: first the hips are fastest, then the chest, then the hand, last the point of the weapon. The hip joint and the
// shoulder of the striking side, the wrist and the iron, over the ground, from the wind-up until a moment after the hit; milliseconds of the fight.
// In a throw the last link is the hand and the one before it the elbow: what comes after is in the air. In a thrust hand and point are one piece.
function chain(rows, d, act) {
  const n = rows.length, dt = rows[n - 1].T / (n - 1) || 1 / 120, speed = (k) => rows.map((r, i) => { const a = rows[Math.max(0, i - 1)][k], b = rows[Math.min(n - 1, i + 1)][k]; return len(sub(b, a)) / (dt * (i && i < n - 1 ? 2 : 1)) }), pulls = game.X('knFights').of(d)?.blows[+act.replace(/\D/g, '') - 1]?.pulls, lo = Math.round(n * 0.14), hi = Math.round(n * (pulls ? 0.45 : 0.60)) // (who tears a shield down with his axe pulls back with hip and chest after the hit)
  const top = (v, from, to) => { let m = from; for (let i = from; i <= to; i++) if (v[i] > v[m]) m = i; return m }, both = ['R', 'L'].map((s) => ({ s, hand: speed('wrist' + s) })), far = (o) => o.hand[top(o.hand, lo, hi)], left = d.style === 'dual' && far(both[1]) > far(both[0]) * 1.15, s = left ? 'L' : 'R'
  const thrown = d.style === 'throw', point = speed(thrown ? 'wrist' + s : left ? 'pointL' : 'pointR'), hand = speed(thrown ? 'elbow' + s + 'at' : 'wrist' + s), chest = speed('shoulder' + s), hips = speed('hip' + s), tP = top(point, lo, hi), tH = top(hand, lo, tP), tC = top(chest, lo, tH), tK = top(hips, lo, tC), ms = (a, b) => (b - a) * dt * 1000
  const late = (v, t, until) => { const m = top(v, lo, hi); return m > t && v[m] > v[t] * 1.10 ? ms(until, m) : null } // its true peak lies after that of the next link
  return { thrust: point[tP] < hand[tH] * 1.3, chest: ms(tK, tC), hand: ms(tC, tH), point: ms(tH, tP), all: ms(tK, tP), hit: tP / (n - 1) - game.X('zi'), wrong: [['hips after the chest', late(hips, tK, tC)], ['chest after the hand', late(chest, tC, tH)], ['hand after the point', late(hand, tH, tP)]].filter((w) => w[1] != null && w[1] > 9), cms: [hips[tK], chest[tC], hand[tH], point[tP]] }
}

function judge(F, act) {
  const { rows, d, secs, hz } = record(F, act), name = act.split('@')[0].replace(/\d+$/, ''), out = [], miss = (what, v, lo, hi, unit = '') => { if (!(v >= lo - 1e-6 && v <= hi + 1e-6)) out.push({ what, v, lo, hi, over: (v < lo ? lo - v : v > hi ? v - hi : 1e4) / Math.max(1e-6, unit === 'cm' ? 2 : unit === 'jump' ? 200 : unit === 'share' ? 0.05 : unit === 'steps' ? 10 : 5), unit }) }
  const drawn = /^(rush|clash|rock|near)$/.test(name) || name === 'attack' && !!d.fight?.blows[+act.slice(6).split('@')[0] - 1]?.point; // (the weapon is drawn back for a blow, or the shaft for a thrust: as far as in the wind-up of the ordinary blows, 68. With the elbow out this reading is a shadow: 62 here are 40 for the shoulder)
  for (let [k, [lo, hi, what]] of Object.entries(JOINTS)) { if (drawn && k === 'backR') lo = -68; const [a, b] = span(rows, k); miss(what + ' ' + (k.endsWith('L') ? 'left' : k.endsWith('R') ? 'right' : ''), a < lo ? a : b, lo, hi) }
  const L = slides(rows, 'soleL'), R = slides(rows, 'soleR'), blow = /^(attack|near|shoot|hit|fall|work|heal)/.test(name)
  if (!blow) miss('planted foot slides', Math.max(L.slide, R.slide), 0, 1.6, 'cm')
  // Jumps: how much an angular speed changes within a 60th of a second
  let jump = 0, where = ''; const h = Math.max(1, Math.round(hz / 60)), round = /^(walk|jog|run|carry|charge|rush)$/.test(name), n = rows.length
  for (const k of ['kneeL', 'kneeR', 'thighL', 'thighR', 'elbowL', 'elbowR', 'dirL', 'dirR', 'yawP', 'yawC', 'lean', 'tilt', 'nod', 'yawH']) for (let i = round ? 0 : h; i < (round ? n : n - h); i++) { const g = (j) => rows[(j + n) % n][k]; let v = k.startsWith('dir') ? len(g(i).map((c, j) => g(i + h)[j] - 2 * c + g(i - h)[j])) * D : g(i + h) - 2 * g(i) + g(i - h); v = Math.abs(v - Math.round(v / 360) * 360) * hz / h; if (v > jump) jump = v, where = (k.startsWith('dir') ? 'upper arm ' + (k === 'dirL' ? 'left' : 'right') : k) + ' at ' + (i / n).toFixed(2) }
  const top = { walk: 260, carry: 340, jog: 350, run: 480, charge: 480, stand: 60, ready: 320, brace: 320, /* (he takes half a step now and then) */ guard: 800, start: 800, stop: 800, turn: 750, /* (the game sets a man to full speed, or stops him, from one picture to the next) */ shift: 240, alarm: 820, calm: 820, rush: 480, take: 320, press: 320, clash: 2000, rock: 1600 /* (what he has never done softly: see attack and hit, which have no limit) */ }[name] * (name === 'ready' && d.style === 'sling' ? 5 : 1) /* (he whirls it) */
  const r0 = rows[0], stride = d.step / (d.cm * d.big * d.wide), ms = round ? (rows[n - 1].way - r0.way) / (rows[n - 1].T - r0.T) / 100 : 0, steps = 120 / secs, info = { stride, ms, steps, secs, duty: (L.duty + R.duty) / 2, slide: Math.max(L.slide, R.slide), jump, where }
  if (/^attack/.test(name) && !['banner', 'falcon'].includes(d.style)) { // (a herald pushes with his flag and a falconer lets his bird fly: they do not strike)
    const c = info.chain = chain(rows, d, act); for (const [what, v] of c.wrong) miss('order of a blow: ' + what + ', ms', v, 0, 9)
    miss('order of a blow: from the hips to the point, ms', c.all, c.thrust ? 15 : 35, 260), miss('a blow is fastest near its hit, share of its time', c.hit, -0.14, 0.07, 'share')
  }
  // Above 2.1 metres a second a real man would rather run. Our heavy men still walk there, with a longer step and softer knees (gaPlod): the ranges are a little wider
  const brisk = Math.max(0, Math.min(1, (ms - 2.1) / 0.35))
  if (hz > 59 && top) miss('jump in ' + where, jump, 0, top + (name === 'walk' ? 100 * brisk : 0), 'jump')
  if (round && !(name === 'charge' && d.style === 'push')) {
    const get = (k, p) => { const x = ((p % 1) + 1) % 1 * n, i = Math.floor(x); return rows[i % n][k] * (1 - x + i) + rows[(i + 1) % n][k] * (x - i) }, jog = (JOG(d) ?? (name === 'run' || name === 'jog' ? 1 : 0)) > 0.5, u = info.duty
    // the left foot lands at phase 0: find it, the older source is a little off
    let p0 = 0; for (let i = 0; i < n; i++) { rows[(i + n - 1) % n].soleL[1] >= 0.25 && [0, 0.06, 0.12, 0.18].every((q) => rows[(i + Math.round(q * n)) % n].soleL[1] < 0.25) && (p0 = i / n) } // (and stays down: a toe may brush the ground as it leaves)
    const mid = u / 2, kn = get('kneeL', p0 + mid), [, sw] = span(rows, 'kneeL'), [back, fore] = span(rows, 'thighL'), [lo, hi] = span(rows, 'pelvis'), low = rows.findIndex((r) => r.pelvis === lo) / n - p0, high = rows.findIndex((r) => r.pelvis === hi) / n - p0, sway = span(rows, 'sway'), robe = d.robe
    Object.assign(info, { mid: kn, bounce: hi - lo, low: ((low % 0.5) + 0.5) % 0.5, high: ((high % 0.5) + 0.5) % 0.5 })
    const kmh = ms // m/s
    if (!jog) {
      miss('knee of the standing leg, middle of the step', kn, 3, 20 + 6 * brisk), miss('knee of the swinging leg', sw, robe ? 45 : 50, 72 + 5 * brisk), miss('thigh behind the hip', back, -32 - 6 * brisk, -14), miss('thigh before the hip', fore, 18, 40 + 4 * brisk), miss('foot down, share', u, 0.55 - 0.02 * brisk, 0.68, 'share'), miss('steps a minute', steps, 90, 146 + 6 * brisk, 'steps')
      miss('pelvis rises and falls', hi - lo, 2, 8, 'cm'), miss('pelvis lowest away from both feet down', Math.min(near(low, 0.05), near(low, 0.55)), 0, 0.12, 'share'), miss('pelvis highest away from the standing leg', Math.min(near(high, 0.27), near(high, 0.77)), 0, 0.12, 'share')
    } else {
      const fast = Math.max(0, Math.min(1, (kmh - 2.4) / 2))
      miss('knee under load, middle of the step', kn, 32, 54), miss('knee of the swinging leg', sw, robe ? 55 : 66 + 20 * fast, 100 + 20 * fast), miss('thigh behind the hip', back, -36, -15), miss('thigh before the hip', fore, 22, 58), miss('foot down, share', u, 0.26, 0.46, 'share'), miss('steps a minute', steps, 140, 185, 'steps')
      miss('pelvis rises and falls', hi - lo, 4, 11, 'cm'), miss('pelvis lowest away from the middle of the step', Math.min(near(low, mid), near(low, mid + 0.5)), 0, 0.12, 'share')
    }
    miss('pelvis goes sideways', sway[1] - sway[0], 1, 7, 'cm')
    const nod = span(rows, 'nod'), hx = span(rows, 'headX'), hz2 = span(rows, 'yawH'), lean = span(rows, 'lean'); miss('head nods while he goes', nod[1] - nod[0], 0, 5), miss('head turns while he goes', hz2[1] - hz2[0], 0, 6), miss('head goes sideways', hx[1] - hx[0], 0, 6, 'cm'), miss('head held up', (nod[0] + nod[1]) / 2, -12, name === 'carry' ? 24 : 14)
    miss('chest leans', (lean[0] + lean[1]) / 2, 0, name === 'carry' ? 24 : name === 'charge' || name === 'rush' ? 24 : jog ? 15 : 10)
    const y = span(rows, 'yawP'), c = span(rows, 'yawC'); miss('pelvis turns', y[1] - y[0], 3, 22), miss('chest turns', c[1] - c[0], d.style === 'push' ? 0 : 3, 34)
    miss('shoulders and hips turn together', rows.reduce((s, r) => s + (r.yawP - (y[0] + y[1]) / 2) * (r.yawC - (c[0] + c[1]) / 2), 0) / n, -1e9, 0)
  }
  if (/^stand/.test(name)) {
    let loaded = 0, free = 0, head = 0, side = 0, lean = [1e9, -1e9], wide = 0, over = 0
    for (const r of rows) { const l = Math.min(r.kneeL, r.kneeR), m = Math.max(r.kneeL, r.kneeR), left = r.kneeL <= r.kneeR, mx = (r.ankX + r.ankRX) / 2, mz = (r.footL + r.footR) / 2 + r.pelZ; loaded += l / n, free = Math.max(free, m), head = Math.max(head, Math.abs(r.headZ - mz - 6)), side = Math.max(side, Math.abs(r.headX - mx)), lean = [Math.min(lean[0], r.lean), Math.max(lean[1], r.lean)], wide = Math.max(wide, r.wideL, r.wideR), m - l > 7 && (over = Math.max(over, (left ? 1 : -1) * (mx - r.sway))) }
    Object.assign(info, { loaded, free, head, side, wide }), miss('knee that carries him, standing', loaded, -1, 13), miss('free knee, standing', free, 0, 42), miss('head before or behind the feet', head, 0, 13, 'cm'), miss('head beside the feet', side, 0, 15, 'cm'), miss('chest leans back', lean[0], -7, 90), miss('chest leans forward', lean[1], -90, d.style === 'staff' ? 22 : 15), miss('weight on the bent leg', over, -99, 3, 'cm')
  }
  if (/^(ready|brace|guard|take|press)$/.test(name)) {
    const down = (k, f) => span(rows.filter((r) => r[f][1] < 0.3), k), a = down('kneeL', 'soleL'), b = down('kneeR', 'soleR') /* (a foot in the air belongs to a step) */, nod = span(rows, 'nod'), lean = span(rows, 'lean'), low = name === 'brace' || name === 'take' || name === 'press', most = low ? 60 : 42
    Object.assign(info, { knees: Math.max(a[1], b[1]) }), miss('knees on guard', Math.max(a[1], b[1]), 8, most), miss('chin up or down on guard', Math.abs(nod[0]) > Math.abs(nod[1]) ? nod[0] : nod[1], -13, 16), miss('chest leans on guard', Math.abs(lean[0]) > Math.abs(lean[1]) ? lean[0] : lean[1], -8, low ? 28 : 20)
  }
  return { out, rows, info, d }
}

const f1 = (v) => v.toFixed(0).padStart(5), MOVES = /^(walk|jog|run|carry|charge|stand\d|ready|brace|guard|start|stop|turn|shift\d|alarm|calm|rush\d|take\d|press\d|clash\d|rock)$/, list = []
const realms = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], many = men === 'all'
const [part, parts] = (opt.part || '0/1').split('/').map(Number)
const who = (many ? realms.flatMap((r) => game.G.kinds(r).filter((k) => !kindOf[k].mounted).map((k) => [r, k])) : men.split(',').map((m) => m.split(':'))).filter((_, i) => i % parts === part % parts)
let poses = 0
for (const [realm, kind] of who) {
  const F = fit(game, realm, kind, { seed: +(opt.seed || 7) }); if (F.d.spec) continue; F.realm = realm, F.kind = kind
  const own = game.G.acts(F.d), extra = ['start', 'stop', 'turn', ...(own.includes('stand2') ? ['shift1'] : []), 'alarm', 'calm'], every = [...own, ...extra].filter((a) => !/^fall/.test(a))
  const todo = acts === 'all' ? every : acts === 'moves' ? every.filter((a) => MOVES.test(a)) : acts === 'blows' ? every.filter((a) => !MOVES.test(a)) : acts.split(',').flatMap((a) => (a.endsWith('*') ? every.filter((e) => e.startsWith(a.slice(0, -1))) : [a]))
  for (const act of todo) {
    let r; try { r = judge(F, act) } catch (e) { if (/no such movement/.test(e.message)) continue; throw e }
    poses += r.rows.length; for (const f of r.out) list.push({ ...f, who: `${realm}:${kind}`, act, style: r.d.style })
    if (many && !opt.each) continue
    const { rows, info: q } = r, S = (k) => span(rows, k)
    console.log(`\n${realm} ${kind} ${act}: ${q.secs.toFixed(2)} s` + (q.mid != null ? `, stride ${q.stride.toFixed(0)} cm = ${q.steps.toFixed(0)} steps a minute, ${q.ms.toFixed(2)} m/s, foot down ${(q.duty * 100).toFixed(0)} %, knee in the middle of the step ${q.mid.toFixed(0)}, pelvis moves ${q.bounce.toFixed(1)} cm, lowest at ${(q.low * 100).toFixed(0)} % and highest at ${(q.high * 100).toFixed(0)} % after a foot lands` : '') + `, foot slides ${q.slide.toFixed(1)} cm, greatest jump ${q.jump.toFixed(0)} (${q.where})`)
    for (const [k, name] of [['kneeL', 'knee, left'], ['kneeR', 'knee, right'], ['thighL', 'thigh before (+) and behind (-) the hip'], ['pelvis', 'height of the pelvis'], ['sway', 'pelvis sideways'], ['drop', 'pelvis tilts (+ left side up)'], ['yawP', 'turn of the pelvis'], ['yawC', 'turn of the chest'], ['lean', 'lean of the chest'], ['tilt', 'chest sideways'], ['nod', 'lean of the head'], ['headX', 'head sideways'], ['headY', 'height of the head'], ['armR', 'right upper arm before (+) and behind (-)'], ['armL', 'left upper arm'], ['wideR', 'right upper arm away from the ribs'], ['wideL', 'left'], ['elbowR', 'elbow, right'], ['elbowL', 'elbow, left']]) { const [a, b] = S(k); console.log(`  ${name.padEnd(42)} ${f1(a)} to ${f1(b)}   range ${f1(b - a)}`) }
    if (q.chain) console.log(`  fastest: hips ${q.chain.cms[0].toFixed(0)}, chest ${q.chain.cms[1].toFixed(0)} cm/s ${q.chain.chest.toFixed(0)} ms later, hand ${q.chain.cms[2].toFixed(0)} cm/s ${q.chain.hand.toFixed(0)} ms later, point ${q.chain.cms[3].toFixed(0)} cm/s ${q.chain.point.toFixed(0)} ms later, ${(q.chain.hit * 100).toFixed(0)} % of the blow from its hit`)
    if (opt.curve) for (const k of ['kneeL', 'thighL', 'pelvis', 'ankL', 'footL', 'armR', 'yawC', 'yawP', 'low']) console.log('  ' + k.padEnd(8), Array.from({ length: 24 }, (_, i) => { const r = rows[Math.floor(i * rows.length / 24)]; return (k === 'low' ? r.soleL[1] : r[k]).toFixed(k === 'low' ? 1 : 0).padStart(5) }).join(''))
    for (const f of r.out) console.log(`  BROKEN ${f.what}: ${f.v.toFixed(f.unit === 'share' ? 2 : f.unit === 'cm' ? 1 : 0)}, allowed ${f.lo} to ${f.hi}`)
  }
}
// ----- The list -----
const sort = new Map(); for (const f of list) { const k = f.what.replace(/^jump in .*/, 'jump in angular speed'), e = sort.get(k) || { k, n: 0, sum: 0, worst: null }; e.n++, e.sum += f.over, (!e.worst || f.over > e.worst.over) && (e.worst = f), sort.set(k, e) }
const ranked = [...sort.values()].sort((a, b) => b.sum - a.sum)
if (many) console.log(`${who.length} soldiers on foot, ${poses} poses.`)
if (ranked.length) {
  console.log(`\n${list.length} limits broken. Worst kind first: how often, the worst of them, what is allowed`)
  for (const e of ranked.slice(0, +(opt.list || 25))) { const f = e.worst, q = f.unit === 'share' ? 2 : f.unit === 'cm' ? 1 : 0; console.log(`  ${String(e.n).padStart(4)}  ${e.k.padEnd(48)} ${f.v.toFixed(q).padStart(6)}  (${f.lo > -1e8 ? f.lo.toFixed(q) : '-'} to ${f.hi.toFixed(q)})  ${f.who} ${f.act}${/^jump/.test(f.what) ? ', ' + f.what.slice(8) : ''}`) }
  // by=1: the same by movement and kind, with the worst man of each
  if (opt.by) { const G = new Map(); for (const f of list) { const k = `${f.act}  ${f.what.replace(/ at [\d.]+$/, '')}`, e = G.get(k) || { n: 0, f }; e.n++, f.over > e.f.over && (e.f = f), G.set(k, e) } console.log('\nBy movement'); for (const [k, e] of [...G].sort((a, b) => b[1].n - a[1].n)) console.log(`  ${String(e.n).padStart(4)}  ${k.padEnd(52)} ${e.f.v.toFixed(0).padStart(6)}  (to ${e.f.v < e.f.lo ? e.f.lo.toFixed(0) : e.f.hi.toFixed(0)})  ${e.f.who} ${e.f.style}, ${e.f.what.match(/ at [\d.]+$/)?.[0] || ''}`) }
  if (opt.of) for (const f of list.filter((f) => f.what.includes(opt.of)).sort((a, b) => b.over - a.over).slice(0, +(opt.most || 40))) console.log(`     ${f.v.toFixed(1).padStart(7)}  ${f.who} ${f.act}  ${f.style}  ${f.what}`)
  process.exitCode = 1
} else console.log('\nNo limit broken.')
