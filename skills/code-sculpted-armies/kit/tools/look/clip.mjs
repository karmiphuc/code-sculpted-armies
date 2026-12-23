// The gauge for all soldiers: places every vertex with the real bones, through every movement, and lists what is broken.
// node tools/look/clip.mjs [REALMS] [KINDS] [ACTS] [--option value]      lists with commas, - or nothing means all
//   node tools/look/clip.mjs                                all soldiers, about 20 seconds
//   node tools/look/clip.mjs vale pikeman attack1           one movement
//   node tools/look/clip.mjs - knight,lancer trot,gallop --against out/look/clip-base.json
//   --top 40      rows of the ranked table          --cat riders   one category: joints grips clipping riders ground
//   --all 1       every finding is its own row
//   --find TEXT   only findings that contain TEXT   --by kind      rank the soldiers instead of the findings
//   --phases 12   poses for each movement           --against FILE what got better and worse since that run
//   --out FILE    default out/look/clip.json        --jobs 8       threads       --far  the coarse mesh   --src DIR
// All lengths are centimetres on a man of 175 cm. sum = centimetres of all faults added over all poses / poses.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'
import { root } from '../core.mjs'
import { openGame, fit, measure, form } from './gauge.mjs'

if (!isMainThread) {
  const game = openGame(workerData.src)
  parentPort.on('message', ([realm, kind]) => {
    try {
      const F = fit(game, realm, kind, { near: !workerData.far }), shape = form(F), m = measure(F, { acts: workerData.acts, phases: workerData.phases })
      parentPort.postMessage({ realm, kind, style: F.d.style, ...m, shape })
    } catch (e) { parentPort.postMessage({ realm, kind, error: e.stack.split('\n').slice(0, 4).join(' ') }) }
  })
  parentPort.postMessage('ready')
} else {
  const words = [], o = { top: 40, phases: 12, out: 'out/look/clip.json', src: 'src', jobs: Math.min(8, Math.max(1, os.availableParallelism() - 2)) }
  for (let a = process.argv.slice(2), i = 0; i < a.length; i++) if (a[i].startsWith('--')) { const k = a[i].slice(2); o[k] = k === 'far' ? true : a[++i] } else words.push(a[i])
  const list = (s) => (!s || s === '-' || s === '*' ? null : s.split(',')), [realms, kinds, acts] = words.map(list), T0 = performance.now(), game = openGame(o.src), work = []
  for (const r of realms || game.realms) for (const k of game.G.kinds(r)) (!kinds || kinds.includes(k)) && work.push([r, k])
  if (!work.length) { console.log('No such soldier. Realms:', game.realms.join(' '), '\nKinds of', (realms || game.realms)[0] + ':', game.G.kinds((realms || game.realms)[0]).join(' ')); process.exit(1) }
  const total = work.length, done = await new Promise((finish) => {
    const res = [], pool = Array.from({ length: Math.min(+o.jobs, total) }, () => new Worker(new URL(import.meta.url), { workerData: { src: o.src, acts, phases: +o.phases, far: !!o.far } }))
    for (const w of pool) w.on('message', (m) => { m !== 'ready' && res.push(m); const next = work.shift(); next ? w.postMessage(next) : w.terminate(); res.length === total && finish(res) }), w.on('error', (e) => { console.error(e); process.exit(1) })
  })
  const bad = done.filter((d) => d.error), good = done.filter((d) => !d.error).sort((a, b) => (a.realm + a.kind < b.realm + b.kind ? -1 : 1)), all = good.flatMap((d) => d.found).sort((a, b) => b.cm - a.cm), CATS = ['joints', 'grips', 'clipping', 'riders', 'ground'], pad = (s, n) => String(s).padEnd(n).slice(0, n), num = (v, n = 6, d = 1) => (+v).toFixed(d).padStart(n)
  const shown = all.filter((f) => (!o.cat || f.cat === o.cat) && (!o.find || `${f.realm} ${f.kind} ${f.act} ${f.what} / ${f.against} ${f.note}`.includes(o.find)))
  const line = (f) => `${num(f.cm)}  ${pad(f.kind, 12)} ${pad(f.realm, 7)} ${pad(f.act, 9)} ${String(f.phase).padStart(3)} ${String(f.phases).padStart(4)}  ${pad(f.cat, 9)} ${pad(f.what + (f.against ? ' / ' + f.against : ''), 74)} ${f.note}`

  console.log(`\nWORST FIRST (${shown.length} findings, the same fault of one weapon class in one row)\n${'cm'.padStart(6)}  ${pad('kind', 12)} ${pad('realm', 7)} ${pad('act', 9)} pha  of  ${pad('category', 9)} fault`)
  // The same fault of the same weapon class is one row, shown where it is worst. --all 1 shows every one.
  const rows = new Map(); for (const f of shown) { const k = o.all ? f : [f.cat, f.what, f.against.replace(/\d+/g, '#'), f.style].join('|'), r = rows.get(k) || rows.set(k, { f, kinds: new Set(), acts: new Set() }).get(k); r.kinds.add(f.realm + f.kind), r.acts.add(f.act) }
  if (o.by === 'kind') { const m = {}; for (const d of good) { const k = d.kind, e = (m[k] ??= { n: 0, s: 0, worst: null }); for (const a in d.sums) e.n += +o.phases, e.s += Object.values(d.sums[a]).reduce((x, y) => x + y, 0); const w = d.found.reduce((x, y) => (!x || y.cm > x.cm ? y : x), e.worst); e.worst = w } console.log(Object.entries(m).sort((a, b) => b[1].s / b[1].n - a[1].s / a[1].n).map(([k, e]) => `${num(e.s / e.n)} cm in a pose  ${pad(k, 13)} worst ${num(e.worst?.cm || 0)} ${e.worst?.act || ''} ${e.worst?.what || ''}`).join('\n')) }
  else console.log([...rows.values()].slice(0, +o.top).map((r) => line(r.f) + `  [${r.kinds.size} soldiers: ${[...r.acts].slice(0, 5).join(' ')}${r.acts.size > 5 ? ' +' + (r.acts.size - 5) : ''}]`).join('\n'))

  // ----- The same cause, gathered -----
  const causes = new Map(); for (const f of shown) { const name = cause(f), e = causes.get(name) || causes.set(name, { n: 0, sum: 0, kinds: new Set(), acts: {}, worst: f }).get(name); e.n++, e.sum += f.sum, e.kinds.add(f.realm + f.kind), e.acts[f.act] = (e.acts[f.act] || 0) + 1; if (f.cm > e.worst.cm) e.worst = f }
  const poses = good.reduce((n, d) => n + Object.keys(d.sums).length, 0) * +o.phases
  console.log(`\nBY CAUSE (all centimetres of the fault, added up)\n${pad('sum', 9)} finds soldiers worst  cause`)
  console.log([...causes].sort((a, b) => b[1].sum - a[1].sum).map(([k, e]) => `${num(e.sum, 8, 0)} ${String(e.n).padStart(6)} ${String(e.kinds.size).padStart(5)} ${num(e.worst.cm, 8)}  ${k}   [${e.worst.kind} ${e.worst.realm} ${e.worst.act} p${e.worst.phase}: ${e.worst.what}]`).join('\n'))

  // ----- Shapes -----
  const shapes = {}; for (const d of good) for (const s of d.shape) { const e = (shapes[s[0]] ??= { n: 0, bad: 0, lo: 1e9, hi: -1e9, s }); e.n++, e.lo = Math.min(e.lo, s[1]), e.hi = Math.max(e.hi, s[1]), (s[1] < s[3] || s[1] > s[4]) && e.bad++ }
  if (!o.cat && !o.find) console.log('\nSHAPES (standing still; the wanted range comes from photographs and is a judgement)\n' + Object.values(shapes).map((e) => `${String(e.bad).padStart(4)} of ${pad(e.n, 4)} ${pad(e.s[0], 60)} ${e.lo.toFixed(2)} to ${e.hi.toFixed(2)} ${e.s[2]}, wanted ${e.s[4] > 90 ? 'at least ' + e.s[3] : e.s[3] < -90 || !e.s[3] ? 'at most ' + e.s[4] : e.s[3] + ' to ' + e.s[4]}   ${e.s[5] || ''}`).join('\n'))

  // ----- Totals -----
  const sums = {}; for (const d of good) for (const a in d.sums) sums[[d.realm, d.kind, a].join('/')] = Object.fromEntries(CATS.map((c) => [c, +(d.sums[a][c] || 0).toFixed(1)]))
  const tot = (S, keys) => Object.fromEntries(CATS.map((c) => [c, keys.reduce((n, k) => n + (S[k][c] || 0), 0)])), keys = Object.keys(sums), t = tot(sums, keys)
  console.log(`\nTOTALS  ${good.length} soldiers, ${keys.length} movements, ${poses} poses\n${pad('', 10)} findings soldiers  over 5 cm  over 10 cm   worst   sum per pose`)
  for (const c of CATS) { const f = all.filter((f) => f.cat === c); console.log(`${pad(c, 10)} ${String(f.length).padStart(8)} ${String(new Set(f.map((f) => f.realm + f.kind)).size).padStart(8)} ${String(f.filter((f) => f.cm > 5).length).padStart(10)} ${String(f.filter((f) => f.cm > 10).length).padStart(11)} ${num(f[0]?.cm || 0, 7)} ${num(t[c] / poses, 9, 2)} cm`) }
  console.log(`${pad('together', 10)} ${String(all.length).padStart(8)} ${String(good.length).padStart(8)} ${String(all.filter((f) => f.cm > 5).length).padStart(10)} ${String(all.filter((f) => f.cm > 10).length).padStart(11)} ${num(all[0]?.cm || 0, 7)} ${num(CATS.reduce((n, c) => n + t[c], 0) / poses, 9, 2)} cm`)

  if (o.against) {
    const was = JSON.parse(fs.readFileSync(path.resolve(root, o.against), 'utf8')), both = keys.filter((k) => was.sums[k]), a = tot(was.sums, both), b = tot(sums, both), n = both.length * +o.phases
    console.log(`\nAGAINST ${o.against} (${both.length} movements in both${was.phases !== +o.phases ? `; CAREFUL: that run had ${was.phases} phases` : ''}), centimetres per pose`)
    for (const c of CATS) console.log(`  ${pad(c, 10)} ${num(a[c] / n, 8, 2)} -> ${num(b[c] / n, 7, 2)}   ${a[c] ? (100 * (b[c] / a[c] - 1)).toFixed(0) + '%' : ''}`)
    const key = (f) => [f.realm, f.kind, f.act, f.cat, f.what, f.against.replace(/\d+/g, '#')].join('|'), old = new Map(was.found.map((f) => [key(f), f])), now = new Map(all.map((f) => [key(f), f])), set = new Set(both), here = (f) => set.has([f.realm, f.kind, f.act].join('/'))
    const diff = []; for (const [k, f] of now) if (here(f)) diff.push([f.cm - (old.get(k)?.cm || 0), f]); for (const [k, f] of old) if (here(f) && !now.has(k)) diff.push([-f.cm, f])
    const group = (sign) => { const m = new Map(); for (const [d, f] of diff) if (d * sign > 1) { const k = [f.cat, f.what, f.against.replace(/\d+/g, '#'), f.act].join(' | '), e = m.get(k) || m.set(k, { n: 0, d: 0, f }).get(k); e.n++; if (Math.abs(d) > Math.abs(e.d)) e.d = d, e.f = f } return [...m].sort((x, y) => Math.abs(y[1].d) - Math.abs(x[1].d)) }
    for (const [name, sign] of [['WORSE', 1], ['BETTER', -1]]) { const g = group(sign); console.log(`  ${name}: ${g.length} kinds of fault\n` + g.slice(0, 15).map(([k, e]) => `    ${(e.d > 0 ? '+' : '') + e.d.toFixed(1)} cm  ${k}   (${e.n} soldiers, most ${e.f.realm} ${e.f.kind})`).join('\n')) }
  }
  const file = path.resolve(root, o.out); fs.mkdirSync(path.dirname(file), { recursive: true }), fs.writeFileSync(file, JSON.stringify({ phases: +o.phases, soldiers: good.length, totals: t, sums, shapes: good.map((d) => [d.realm, d.kind, d.shape.map((s) => [s[0], +s[1].toFixed(3)])]), found: all }))
  for (const b of bad) console.log('FAILED', b.realm, b.kind, b.error)
  console.log(`\n${path.relative(root, file)} written, ${((performance.now() - T0) / 1000).toFixed(1)} s. Look at one: node tools/look/strip.mjs ${all[0] ? [all[0].realm, all[0].kind, all[0].act].join(' ') : 'vale knight trot'} 0/90`)
  process.exitCode = bad.length ? 1 : 0
}

// Which function or number makes this fault, as far as the code tells
function cause(f) {
  const w = f.what, a = f.against, fall = /^fall/.test(f.act)
  if (/under the ground|floats|in the air/.test(w)) return fall ? 'Falling: knFall and knTopple (04yz) end without testing the ground, robes and scabbards sink' : 'Weapon or foot in the earth while alive: knMove has no ground stop for long shafts, mauls and great swords'
  if (/palm off its weapon|palm off the (bow|shield|shaft)|palm off its axe/.test(w)) return 'Palm beside the grip: knArm (04y) puts the wrist 5.8 from the grip towards the SHOULDER, then turns the hand towards the ELBOW'
  if (/wrist (open|broken)/.test(w)) return 'Wrist: the hand follows the weapon alone (knArm), cuff and hand are stiff, no blend at 04v knSleeves/knArmour ends and knHands'
  if (/elbow apart/.test(w)) return 'Elbow: knArm calls knChain with an upper arm of 26.65, but knJoint gives 28.45'
  if (/elbow bends|elbow folded|wrenched|elbow jumps/.test(w) && !fall) return 'Elbow direction: pole a,b,c in knArm (04y) is fixed to the chest, no human limits, flips when the hand passes it; poses in knMoves bring the hand too near'
  if (/(elbow|shoulder).*(open|pinched)|sleeve|pauldron stretched|coat stretched/.test(w)) return 'Shoulder and elbow skin: knChain turns the whole upper arm with the pole, two-bone blend collapses (04v knLimb bone rule, knPauldron, knArmour)'
  if (w === 'pauldron') return 'Pauldron pushed into the breast: bound 0.9 to the upper arm (04v knPauldron)'
  if (/shield held out/.test(w)) return 'Shield hangs on the fist: knSolve (04yz) calls knArm with the shield centre as grip, never lays the forearm along it'
  if (/jaw|bow fist|string|arrow|bow hand/.test(w) || /^(string|arrow)$/.test(w)) return 'Archery: the draw point is back = 13 + 50 * draw behind the bow at chest height (04yz knSolve), arrow runs through the grip'
  if (/trapper|barding|tassels/.test(w) || /trapper/.test(a)) return 'Caparison: 04wh knTrapper is bound at most half to the legs and has no push from legs, knees or feet'
  if (w === 'saddle' || /seat/.test(w)) return 'Saddle in the rider: 04wh knSaddle bow and cantle against the seat height in spec.seat'
  if (f.cat === 'riders' && w === 'skirt') return 'Coat skirts in the horse: bones 17/18 and thighs only, no spread over the saddle (04v knCoat1, knRide)'
  if (/^(shield|bow|weapon|quiver|scabbard|second axe)$/.test(w) && f.cat === 'riders') return 'Gear in horse or rider\'s legs: rest and swing poses of the r- styles in knMoves are those of a man on foot'
  if (/inside the mount/.test(w) || (f.cat === 'riders' && !fall)) return 'Rider\'s limbs in the mount: knRide leg spread and hand height'
  if (/skirt/.test(w) && !/ground/.test(w)) return 'Skirts: torso bones 0/1 meet front/back bones 17/18 and thighs in one row of faces (04v knGirdle, knCoat1, knTorsoBone)'
  if (/upper arm|elbow|forearm|wrist|hand/.test(w) && /own/.test(a) || /hand behind/.test(w)) return 'Arm inside the body: knArm has no body to go round; grips g and o in knMoves lie too near or behind the chest'
  if (/^(weapon|bow|shield|second axe)$/.test(w)) return fall ? 'Falling: weapon and shield keep the pose of the hands (knFall)' : 'Weapon or shield in the own body: grips g, d, o, n in knMoves pass through him'
  if (/^(quiver|scabbard|cloak|back)/.test(w) || /cloak/.test(w)) return 'Things on the back and hip: fixed to one bone, arms and legs swing through (04v knQuiver, knCape, 04w knScabbard)'
  if (/slides|drags/.test(w)) return 'Feet: attack lunges and walk move the ankle while the sole is down (knMove, no lock of the planted foot)'
  if (/knee|hip|ankle|leg|thigh|shin|foot|fetlock|hock/.test(w)) return fall ? 'Falling: legs' : 'Legs: knee and hip skin, knees that pop straight'
  return fall ? 'Falling: other' : 'Other'
}
