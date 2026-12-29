// Makes a new scene out of a place, a season, two armies and a number. Nobody moves a man by hand: things and men are laid out by chance within the rules of the place,
// then the real checks play it (touch.mjs, weight.mjs), and whoever goes through something is laid anew. Same words, same scene.
// node eras/tools/make.mjs NAME place=checkpoint|battery|casualties|assault|depot [seed=1] [land=oasis|caldera|fjord|river] [armies=west,rebel] [size=1]     writes eras/scenes/NAME.json
// node eras/tools/make.mjs try [n=2]      n numbers of every place in every land, nothing is written: how often does it work, how many rounds does it take
import { bundle } from './bundle.mjs'
import { openGame } from '../../tools/look/gauge.mjs'
import { scenes } from './scenes.mjs'
import { placed, CM } from './stage.mjs'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../../tools/core.mjs'
const [name, ...rest] = process.argv.slice(2), o = Object.fromEntries(rest.map((a) => a.split('='))), g = openGame(bundle()), X = g.X, posts = JSON.parse(X('rfPosts()')), dir = path.resolve(root, 'eras/scenes'), rad = Math.PI / 180
const dice = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
// ----- What a thing takes up: the box round its mesh, earth left out; [x0, x1, z0, z1] in tiles -----
const boxes = new Map(), soil = X('knMat').soil, FLAT = new Set(['rfRuts', 'rfPrints', 'rfTrodden', 'rfPath', 'rfBrass', 'rfDebris', 'rfStreet'])
const boxOf = (n) => { if (!boxes.has(n)) { const p = X('new KnPen(0.55)'); X(n)(p); const b = [1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < p.P.length / 3; i++) { if (p.K[i * 4 + 3] === soil && !/Crater/.test(n)) continue; const x = p.P[i * 3], z = p.P[i * 3 + 2]; b[0] = Math.min(b[0], x), b[1] = Math.max(b[1], x), b[2] = Math.min(b[2], z), b[3] = Math.max(b[3], z) } if (n === 'rfPole') b[0] = -30, b[1] = 40, b[2] = -20, b[3] = 30; boxes.set(n, b.map((v) => v * CM)) } return boxes.get(n) }
const cornersOf = (n, x, z, turn, more = 0) => { const [a, b, c, d] = boxOf(n), s = Math.sin(turn * rad), k = Math.cos(turn * rad); return [[a - more, c - more], [b + more, c - more], [b + more, d + more], [a - more, d + more]].map(([u, v]) => [x + u * k + v * s, z + v * k - u * s]) }
const overlap = (P, Q) => { for (const [A, B] of [[P, Q], [Q, P]]) for (let i = 0; i < A.length; i++) { const p = A[i], q = A[(i + 1) % A.length], n = [q[1] - p[1], p[0] - q[0]], pr = (L) => L.map((v) => v[0] * n[0] + v[1] * n[1]), a = pr(A), b = pr(B); if (Math.max(...a) < Math.min(...b) || Math.max(...b) < Math.min(...a)) return false } return true }
const strip = (x, z, turn, back, ahead, half) => { const s = Math.sin(turn * rad), k = Math.cos(turn * rad), at = (u, v) => [x + v * k + u * s, z + u * k - v * s]; return [at(-back, -half), at(-back, half), at(ahead, half), at(ahead, -half)] }
// The room a crewed thing needs: behind, before, to each side
const ROOM = { rfHowitzer: [3.2, 5.5, 1.5], rfTrench: [1.3, 1.35, 4.35], rfBlock: [2.25, 0.62, 2.25] }
// ----- What men do. Each gives [plan, more, how far he goes (tiles), what he takes up: half his breadth, behind, before] -----
const pick = (r, L) => L[Math.floor(r() * L.length)], n1 = (v) => +v.toFixed(2), looks = (r, secs, from = 0) => { let t = from + 0.4 + r() * 1.5, s = ''; while (t < secs) s += `,[${n1(t)},"look",${n1((r() - 0.5) * 1.3)}]`, t += 1.4 + r() * 2.6; return s }
const fires = (r, t0, t1) => { let t = t0 + r(), s = ''; while (t < t1) { const n = 1 + Math.floor(r() * 3); for (let i = 0; i < n; i++) s += `,[${n1(t + i * (0.32 + 0.1 * r()))},"fire"]`; t += 1.6 + r() * 2.4 } return s }, bursts = (r, t0, t1) => { let t = t0 + r(), s = ''; while (t < t1) s += `,...rfBurst(${n1(t)},${4 + Math.floor(r() * 5)})`, t += 1.7 + r() * 1.8; return s }
const STAND = [0.34, 0.38, 0.44], KNEEL = [0.42, 0.56, 0.56], PRONE = [0.48, 1.10, 0.80], END = ',[60,"end"]'
export const ACTS = {
  guard: (r, S) => [`[0,"hold","${pick(r, ['low', 'low', 'port'])}"]${looks(r, S)}${END}`, { role: pick(r, ['rifle', 'rifle', 'grenadier', 'marksman']) }, 0, STAND],
  halt: (r, S) => [`[0,"hold","low"],[0,"look",0],[${n1(0.8 + r())},"hand","halt"],[${n1(4.2 + r())},"hand","${pick(r, ['point', 'halt'])}"]${END}`, { role: 'leader' }, 0, STAND],
  point: (r, S) => [`[0,"look",${n1((r() - 0.5) * 0.6)}],[${n1(1 + r() * 2)},"hand","point"],[${n1(5 + r())},"look",${n1((r() - 0.5))}]${END}`, { role: 'officer' }, 0, STAND],
  watch: (r, S) => [`[0,"look",${n1((r() - 0.5) * 0.5)}],[${n1(0.6 + r())},"hand","glass"],[${n1(0.6 + r() * 0.01)},"right","glass"]${looks(r, S - 1, 2)}${END}`, { role: 'officer' }, 0, STAND],
  listen: (r, S) => [`[0,"post","kneel"],[0,"hold","low"],[${n1(0.8 + r())},"hand","call"]${looks(r, S, 2)}${END}`, { role: 'radio' }, 0, KNEEL],
  kneel: (r, S) => [`[0,"post","kneel"],[0,"hold","low"]${looks(r, S)}${END}`, { role: pick(r, ['rifle', 'rifle', 'marksman', 'rocket']) }, 0, KNEEL],
  aim: (r, S) => [`[0,"war",1],[0,"hold","low"],[0.1,"post","kneel"],[1.1,"hold","aim"]${fires(r, 1.8, S)}${END}`, { role: pick(r, ['rifle', 'rifle', 'marksman']) }, 0, KNEEL],
  prone: (r, S) => [`[0,"hold","low"],[0.05,"post","kneel"],[0.9,"hold","crawl"],[1.0,"post","down"],[2.6,"hold","aim"]${bursts(r, 3.2, S)}${END}`, { role: 'gunner' }, 0, PRONE],
  // the same without a shot: he covers those who come
  cover: (r, S) => [`[0,"war",1],[0,"hold","low"],[0.2,"post","kneel"],[1.0,"hold","aim"],[${n1(3 + r() * 2)},"hold","low"]${looks(r, S, 4)},[${n1(6.5 + r() * 2)},"hold","aim"]${END}`, { role: 'rifle', cover: pick(r, ['rfBags', 'rfNest', 'rfNestOld', 'rfWall', 'rfLog', 'rfStub', 'rfGabion', 'rfTyres', 'rfBoxes']), at: 1.2, ahead: 58 }, 0, [0.72, 0.55, 0.85]],
  lie: (r, S) => [`[0,"hold","low"],[0.05,"post","kneel"],[0.9,"hold","crawl"],[1.0,"post","down"],[2.6,"hold","aim"]${END}`, { role: 'gunner' }, 0, PRONE],
  walk: (r, S) => { const v = n1(1.0 + r() * 0.25); return [`[0,"go",${v}],[0,"hold","${pick(r, ['low', 'port'])}"]${looks(r, S)}${END}`, { role: pick(r, ['rifle', 'rifle', 'gunner', 'medic', 'grenadier', 'radio']) }, v * S, STAND] },
  haul: (r, S) => { const v = n1(0.95 + r() * 0.2); return [`[0,"go",${v}],[0,"hand","hug"],[0,"right","hug"]${END}`, { role: 'loader' }, v * S, STAND] },
  rush: (r, S) => [`[0,"go",2.5],[0,"low",0.6],[0,"hold","port"],[2.2,"go",1.75],[2.5,"stop"],[3.5,"post","kneel"],[4.4,"hold","aim"]${fires(r, 5, S)}${END}`, { role: pick(r, ['rifle', 'gunner', 'grenadier']) }, 7.4, KNEEL],
  behind: (r, S) => [`[0,"war",1],[0,"hold","low"],[0.2,"post","kneel"],[1.0,"hold","aim"]${fires(r, 1.8, S)}${END}`, { role: 'rifle', cover: pick(r, ['rfBags', 'rfNest', 'rfNestOld', 'rfWall', 'rfLog', 'rfStub', 'rfGabion', 'rfTyres', 'rfBoxes']), at: 1.2, ahead: 58 }, 0, [0.72, 0.55, 0.85]],
  barrier: (r, S) => { const [p, q, ...m] = ACTS.behind(r, S); return [p, { ...q, cover: 'rfBarrier' }, ...m] },
  hit: (r, S) => [`[0,"go",2.5],[0,"low",0.6],[0,"hold","port"],[${n1(1.7 + r())},"die","${pick(r, ['run', 'sink', 'back'])}"]${END}`, { role: 'rifle' }, 6.6, [0.7, 0.6, 1.2]],
}
// ----- Groups that belong together, taken as they are from the written scenes, laid down as one: radius, men and things round their middle -----
const turned = ([x, z], a) => { const s = Math.sin(a * rad), c = Math.cos(a * rad); return [x * c + z * s, z * c - x * s] }
const GROUPS = {
  // turn: the way it goes in its old scene; from: the place there that is laid down here
  aid: { turn: 57, from: [0, 0], men: scenes.aid.men.slice(0, 2), keep: strip(0.05, 0.05, 30, 1.0, 1.0, 0.8), ways: [strip(-3.97, -2.60, 57, 0.3, 4.6, 0.32)] },
  bearers: { turn: 74, from: [-4.6, -1.0], men: scenes.litter.men, keep: null, ways: [strip(-4.6, -1.0, 74, 2.4, 9.6, 0.85)] },
  post: { turn: 30, from: [0, 0], men: scenes.post.men.slice(0, 3), props: [['rfMapTable', 0, 0, 30]], keep: strip(-0.1, 0, 30, 1.0, 0.9, 1.35), ways: [] },
  tank: { turn: 0, from: [0, 0], men: scenes.tank.men.slice(0, 2).map((m) => [0, 0, 0, 0, m[4]]), props: [['rfTank', 0, 0, 0]], keep: strip(0, 0, 0, 2.6, 2.5, 1.4), ways: [strip(0, 0, 0, 0, 3.8, 0.25)] },
}
// ----- Places. a: the way the road or the attack goes, degrees; d.thing, d.crew, d.group, d.man(act, zone) lay something into a zone [along from, to, across from, to] in tiles, turned to `face` give or take `play` -----
export const PLACES = {
  checkpoint: { land: 'oasis', secs: 11, span: 4.6, pitch: 0.52, word: 'the checkpoint', lay(d, r) {
    d.flat('rfRuts', 0, 0, 0); d.file(3 + Math.floor(r() * 3), [-6.6, -5.6, -0.35, 0.25], 0, 3, 5.0 + r()); d.thing('rfHedgehog', [0.5, 0.9, -0.75, -0.55], r() * 90); d.thing('rfHedgehog', [1.7, 2.1, 0.55, 0.8], r() * 90); d.thing(pick(r, ['rfHouse', 'rfYard']), [0.6, 1.6, -4.6, -3.9], pick(r, [0, 90, 180]), 8); d.thing('rfWreck', [-2.6, -1.6, 1.9, 2.5], r() * 360, 20); d.thing('rfCrates', [1.6, 2.6, 1.6, 2.4], r() * 180, 90); d.thing('rfPole', [-1.6, 2.4, -1.75, -1.55], 90, 20); d.flat('rfDebris', -1, 1.4, r() * 360)
    d.man('halt', [0.1, 0.4, 0.3, 0.6], 180, 12); d.man('cover', [0.6, 1.2, 1.15, 1.6], 180, 14); d.man('lie', [0.8, 1.5, -1.9, -1.4], 180, 16); d.man('guard', [1.4, 2.8, -1.3, 1.6], 180, 60); d.man('listen', [2.2, 3.2, 1.0, 2.4], 180, 60); d.man(pick(r, ['point', 'watch']), [2.0, 3.0, -0.6, 0.6], 180, 25) } },
  battery: { land: 'fjord', secs: 12, span: 5.2, pitch: 0.50, word: 'the battery', lay(d, r) {
    d.crew('rfHowitzer', [-0.4, 0.4, -0.6, 0], 40, 10); r() < 0.8 && d.crew('rfMortar', [-1.8, 0.2, 2.6, 3.6], 40, 20); d.thing('rfBags', [2.1, 2.8, 1.3, 2.4], 40, 12); d.thing('rfCrates', [-3.6, -2.6, 1.2, 2.4], r() * 180, 90); d.thing('rfHedgehog', [2.6, 3.4, -1.8, -0.6], r() * 90); d.thing('rfWreck', [-1.6, 0.4, -4.4, -3.7], r() * 360, 30); d.thing('rfCraterSmall', [1.8, 3.0, -3.2, -2.0], 0); d.flat('rfPrints', -1.4, 1.5, 20 + r() * 40)
    d.man('kneel', [2.2, 3.2, 0.2, 1.2], 40, 40); d.man('guard', [-3.4, -2.4, -2.4, -1.4], 200, 60); d.man('watch', [1.2, 2.4, 2.2, 3.4], 40, 20); d.man('haul', [-5.6, -4.6, 2.2, 3.0], 20, 8); d.man('guard', [-3.6, -2.2, 3.2, 4.2], 120, 80) } },
  casualties: { land: 'caldera', secs: 13, span: 4.6, pitch: 0.50, word: 'the casualties', lay(d, r) {
    d.group('aid', [-0.6, 0.4, -0.6, 0.1], r() * 360, 0); d.group('bearers', [-5.6, -4.2, 1.7, 2.4], 0, 6); d.thing('rfYard', [1.2, 1.8, -2.6, -1.8], 90, 10); d.thing(pick(r, ['rfCrater', 'rfCraterBig']), [-2.6, -1.6, -2.2, -1.2], 0); d.thing('rfWreck', [2.4, 3.2, 1.6, 2.6], r() * 360, 30); d.thing('rfRubble', [-3.4, -2.4, 2.4, 3.2], r() * 360, 90); d.flat('rfRuts', 0, 1.2, 0); d.flat('rfTrodden', 0, 0, r() * 180)
    d.man('aim', [1.0, 2.2, -0.8, 0.6], 0, 40); d.man('prone', [0.6, 1.8, -1.6, 1.2], 0, 40); d.man('kneel', [-2.0, -1.0, -0.6, 0.6], 200, 60); d.man('listen', [-1.6, -0.6, -1.4, 0.9], 180, 60); d.man('point', [-0.4, 0.8, 0.7, 1.0], 20, 60) } },
  assault: { land: 'oasis', secs: 13, span: 7.0, pitch: 0.70, word: 'the assault', lay(d, r) {
    if (r() < 0.6) d.group('tank', [-3.6, -2.8, -1.2, 1.2], 0, 10)
    d.thing(pick(r, ['rfHouse', 'rfHouse', 'rfYard']), [3.0, 4.2, -4.6, -3.6], pick(r, [0, 90, 180, 270]), 12); d.thing('rfYard', [2.4, 3.4, 2.8, 3.8], pick(r, [0, 90]), 14); for (const n of ['rfWreck', 'rfCraterBig', 'rfCrater', 'rfCraterSmall', 'rfHedgehog', 'rfHedgehog', 'rfRubble']) d.thing(n, [-2.6, 1.6, -3.4, 3.4], r() * 360, 0); d.flat('rfDebris', 0.5, 0.5, r() * 360); d.flat('rfRuts', -1, r() * 2 - 1, r() * 40 - 20)
    const n = 5 + Math.floor(r() * 3); for (let i = 0; i < n; i++) d.man(i === 1 ? 'hit' : pick(r, ['rush', 'rush', 'behind', 'aim', 'prone']), i === 1 || r() < 0.5 ? [-7.6, -5.6, -4 + i * 1.1, -3.4 + i * 1.1] : [-3.2, -1.6, -4 + i * 1.1, -3.4 + i * 1.1], 0, 14)
    const k = 4 + Math.floor(r() * 2); for (let i = 0; i < k; i++) d.man(pick(r, ['behind', 'behind', 'aim', 'prone']), [2.4, 4.4, -2.8 + i * 1.35, -2.0 + i * 1.35], 180, 16, { team: 1 }) } },
  // The defenders' trench across the way, wire before it, holes and stakes between; the others come over the open
  trench: { land: 'caldera', secs: 13, span: 6.6, pitch: 0.66, word: 'the trench', lay(d, r) {
    d.crew('rfTrench', [2.5, 2.8, -0.3, 0.3], 180, 5, 1); d.thing('rfWire', [0.45, 0.7, -3.0, -2.2], 180, 7); d.thing('rfWire', [0.35, 0.7, 1.9, 2.8], 180, 7); r() < 0.5 && d.thing('rfHedgehog', [0.2, 0.6, -0.3, 0.3], r() * 90)
    d.wave(2, 3, [-7.9, -7.5, -0.7, 0.5], 0, 4); const n = 5 + Math.floor(r() * 2); for (let i = 0; i < n; i++) { const v = (i % 2 ? 1 : -1) * (2.3 + 0.75 * Math.floor(i / 2)); d.man(pick(r, ['aim', 'behind', 'prone', 'behind']), [-3.4, -1.0, v - 0.35, v + 0.35], 0, 12) }
    for (const m of ['rfCraterBig', 'rfCrater', 'rfCraterSmall', 'rfCraterSmall', 'rfHedgehog', 'rfRubble']) d.thing(m, [-3.4, 0.2, -4.0, 4.0], r() * 360); d.thing('rfWreck', [-4.4, -2.6, pick(r, [-4.4, 3.2]), pick(r, [-3.4, 4.4])], r() * 360, 30); d.flat('rfDebris', -1.2, r() * 4 - 2, r() * 360); d.flat('rfTrodden', -1.8, r() * 4 - 2, 20) } },
  // A street: houses along the far side, men in the windows, barriers and a wreck between the kerbs; low ruins on the near side, so that one sees in
  street: { land: 'oasis', secs: 13, span: 6.6, pitch: 0.62, word: 'the street', lay(d, r) {
    d.flat('rfStreet', 0, 0, 0); d.crew('rfBlock', [0.6, 1.2, 2.0, 2.08], 270, 0, 1); d.thing('rfBlock', [-4.1, -3.7, 2.0, 2.08], 270); d.thing('rfHouse', [-3.4, -1.4, -6.2, -5.6], pick(r, [90, 270]), 4); d.thing('rfYard', [2.4, 3.4, -3.4, -3.0], 90, 5)
    d.wave(3, 2, [-8.4, -7.9, -0.65, -0.35], 0, 2, 1.35); const k = 3 + Math.floor(r() * 2); for (let i = 0; i < k; i++) d.man(i < 2 ? 'barrier' : pick(r, ['behind', 'aim', 'prone']), [2.4, 4.2, -1.5 + i * 1.0, -0.9 + i * 1.0], 180, 9, { team: 1 })
    d.thing('rfWreck', [0.6, 1.9, -0.7, 0.9], r() * 360, 0); d.thing('rfBarrier', [-1.4, 0.2, 0.7, 1.5], 0, 12); d.thing('rfRubble', [-0.4, 1.2, 1.4, 2.2], r() * 360); d.thing('rfPole', [2.6, 3.8, -2.1, -1.95], 0, 8)
    d.man('hit', [-6.4, -5.6, 0.9, 1.15], 0, 4); d.flat('rfDebris', -0.6, 0.4, r() * 360) } },
  depot: { land: 'river', secs: 11, span: 5.2, pitch: 0.52, word: 'the depot', lay(d, r) {
    d.flat('rfRuts', -0.4, 0, 4); d.group('tank', [-1.4, -0.6, -2.3, -1.9], 180 * Math.round(r()), 8); d.man('haul', [-5.4, -4.6, -0.3, 0.1], 0, 3); d.man('haul', [-6.6, -5.8, 0.5, 0.9], 0, 3); d.group('post', [0.9, 1.7, 1.8, 2.4], r() * 360, 0); for (const n of ['rfPallet', 'rfCrates', 'rfPallet', 'rfCrates']) d.thing(n, [-3.4, 0.4, 0.9, 3.2], r() * 180, 90); d.thing('rfBags', [2.6, 3.4, -1.4, -0.4], 0, 20); d.thing('rfPole', [2.8, 3.6, 0.9, 1.6], 90, 20)
     d.man('guard', [1.8, 2.8, -1.6, 0.2], 0, 50); d.man('guard', [-3.2, -2.0, 3.0, 3.8], 120, 90); d.man('point', [-0.2, 1.0, 0.8, 1.5], 200, 60); d.man('walk', [5.2, 6.0, 0.6, 0.9], 180, 4); d.man('kneel', [2.4, 3.4, 2.6, 3.6], 30, 60) } },
}
const PRINTS = { west: { oasis: 2, fjord: 3 }, east: { fjord: 3, caldera: 1 }, rebel: { fjord: 5 }, hired: { oasis: 2 } }, printOf = (army, land) => PRINTS[army]?.[land] ?? { west: 0, east: 1, rebel: 5, hired: 4 }[army]
// One layout. `again[i]`: how often number i has been laid anew; it draws other numbers then, all the rest stay where they are
function layout(place, number, land, armies, again) {
  const seed = number * 131 + ['oasis', 'caldera', 'fjord', 'river'].indexOf(land) * 17
  const T = PLACES[place], main = dice(seed * 7919 + place.length * 104729), A = 62 + (main() - 0.5) * 50, taken = [], units = [], out = { crews: [], props: [], men: [], flat: [], left: 0 }, uv = (u, v) => [v * Math.cos(A * rad) + u * Math.sin(A * rad), -v * Math.sin(A * rad) + u * Math.cos(A * rad)]; const heart = new Set() /* what the place is about: it never makes way, and is never left out */; let n = 0, lost = null
  // Finds room: up to 60 throws within the zone, a little wider each time. What has been laid anew six times is left out: there is no place for it here
  const find = (zone, face, play, shape, must = false) => { const id = n++; if (!must && (again[id] || 0) > 5) { out.left++; return null } must && heart.add(id); const inWay = new Map(), r = dice(seed * 7919 + id * 6151 + (again[id] || 0) * 40503); for (let k = 0; k < 60; k++) { const w = k * 0.02 * (1 + 0.4 * (again[id] || 0)), u = zone[0] - w + r() * (zone[1] - zone[0] + 2 * w), v = zone[2] - w + r() * (zone[3] - zone[2] + 2 * w), t = A + face + (r() - 0.5) * 2 * play, [x, z] = uv(u, v), S = shape(x, z, t); const by = new Set(taken.filter(([p]) => S.some((q) => overlap(p, q))).map(([, i]) => i)); if (by.size) by.forEach((i) => inWay.set(i, (inWay.get(i) || 0) + 1)); else { taken.push(...S.map((q) => [q, id])); return { id, x: n1(x), z: n1(z), t: Math.round(t), r } } } lost ??= [id, ...[...inWay].filter(([i]) => !heart.has(i)).sort((a, b) => b[1] - a[1]).slice(0, 1).map((q) => q[0])]; return null }
  const d = {
    flat: (name, u, v, turn) => { const [x, z] = uv(u, v); out.flat.push([name, n1(x), n1(z), Math.round(A + turn)]) },
    thing: (name, zone, face, play = 0) => { const q = find(zone, face, play, (x, z, t) => [cornersOf(name, x, z, t, 0.16)]); q && (out.props.push([name, q.x, q.z, q.t]), units.push({ id: q.id, thing: name })) },
    crew: (name, zone, face, play, team = 0) => { const S = posts.things[name], q = find(zone, face, play, (x, z, t) => [cornersOf(name, x, z, t, 0.05), ...Object.values(S.beside).map((b) => { const [bx, bz] = turned(b.at.map((v) => v * CM), t); return cornersOf(b.thing, x + bx, z + bz, t + b.faces, 0.05) })].concat([strip(x, z, t, ...(ROOM[name] || [1.2, 1.0, 1.25]))]).slice(-1), true); if (q) out.crews.push([name, q.x, q.z, q.t, team]), units.push({ id: q.id, crew: Object.keys(S.stands).length }) },
    group: (name, zone, face, play) => { const G = GROUPS[name], [ox, oz] = G.from, shift = (P, x, z, t) => P.map((p) => { const [a, b] = turned([p[0] - ox, p[1] - oz], t); return [x + a, z + b] }), q = find(zone, face - G.turn, play, (x, z, t) => [G.keep, ...G.ways].filter(Boolean).map((P) => shift(P, x, z, t)), true); if (!q) return; const m0 = out.men.length, p0 = out.props.length; for (const p of G.props || []) { const [a, b] = turned([p[1] - ox, p[2] - oz], q.t); out.props.push([p[0], n1(q.x + a), n1(q.z + b), p[3] + q.t]) }
      for (const m of G.men) { const [a, b] = turned([m[1] - ox, m[2] - oz], q.t), e = { ...m[4] }; if (e.ride) e.ride = { ...e.ride, ...(e.ride.on != null ? { on: e.ride.on + m0 } : {}), ...(e.ride.prop != null ? { prop: e.ride.prop + p0 } : {}) }; out.men.push([m[0], +(q.x + a).toFixed(3), +(q.z + b).toFixed(3), m[3] + q.t, e]), units.push({ id: q.id, man: 1 }) } },
    // Men who walk one behind the other: one pace, left and right of the way by turns, the first at the head. He stops at `stop`, each who follows a little later and nearer
    file: (count, zone, face, play, stop) => { const secs = stop ? Math.min(T.secs, stop + 1.6 + count * 0.2) : T.secs, q = find(zone, face, play, (x, z, t) => [strip(x, z, t, count * 1.02 + 0.4, 1.12 * secs, 0.62)], true); if (!q) return; const v = n1(1.0 + q.r() * 0.1)
      for (let i = 0; i < count; i++) { const [a, b] = turned([(i % 2 ? 0.3 : -0.3) + (q.r() - 0.5) * 0.08, -i * 1.02], q.t), role = i === 0 ? 'leader' : pick(q.r, ['rifle', 'rifle', 'gunner', 'medic', 'radio', 'rocket']), at = n1(stop + i * 0.16 + q.r() * 0.1), hold = role === 'gunner' ? 'low' : pick(q.r, ['low', 'port']); out.men.push([0, n1(q.x + a), n1(q.z + b), q.t, { plan: sorted(`[0,"go",${v}],[0,"hold","${hold}"]${looks(q.r, stop || T.secs)}${stop ? `,[${at},"stop"]${q.r() < 0.6 ? `,[${n1(at + 2.1)},"hold","low"],[${n1(at + 2.1)},"post","kneel"]` : ''}` : ''}${END}`), role, team: 0 }]), units.push({ id: q.id, man: 1 }) } },
    // A wave: `cols` beside each other, `rows` deep, all at one run; the first rank stops first, everyone goes down and fires between those before him
    wave: (rows, cols, zone, face, play, wide = 1.5) => { const deep = 1.9, q = find(zone, face, play, (x, z, t) => [strip(x, z, t, (rows - 1) * deep + 0.6, 7.6, (cols - 1) * wide / 2 + 0.55)], true); if (!q) return
      // What each does when they have stopped, one after the other: nobody kneels like his neighbour. t: when, front: he is in the first rank and may fire
      const r = q.r, turn = (t, a) => `,[${t},"turn",[${n1(a)},0.5]]`, first = Math.floor(r() * 6), does = [
        (t, front) => `,[${t},"post","kneel"],[${n1(t + 1)},"hold","aim"]${front ? fires(r, t + 1.8, T.secs) : looks(r, T.secs, t + 2)}`, // kneels and fires
        (t) => `,[${t},"hold","crawl"],[${t},"post","drop"],[${n1(t + 1.5)},"hold","aim"]`, // flat on the ground, covers
        (t) => `${turn(t, 0.55 + 0.4 * r())},[${n1(t + 0.7)},"post","kneel"],[${n1(t + 1.7)},"hold","aim"]${looks(r, T.secs, t + 2)}`, // kneels, covers the left
        (t, front) => `,[${n1(t + 0.2)},"war",1],[${n1(t + 0.3)},"hold","aim"]${front ? fires(r, t + 1.2, T.secs) : looks(r, T.secs, t + 1.5)}`, // stands and fires
        (t) => `,[${t},"hold","low"],[${t},"post","kneel"],[${n1(t + 1.4)},"hand","${r() < 0.5 ? 'halt' : 'ahead'}"]${looks(r, T.secs, t + 3)}`, // kneels, his hand gives the word
        (t) => `${turn(t, -0.6 - 0.5 * r())},[${n1(t + 0.7)},"hold","low"]${looks(r, T.secs, t + 1)}`, // stands and looks to the right
      ]
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const [a, b] = turned([(j - (cols - 1) / 2) * wide + (i % 2 ? wide / 2 : 0) * (cols > 1 ? (j === cols - 1 ? -0 : 1) : 0) + (q.r() - 0.5) * 0.3, -i * deep + (q.r() - 0.5) * 0.7], q.t), late = i * 0.12 + q.r() * 0.1, role = pick(q.r, ['rifle', 'rifle', 'gunner', 'grenadier', 'leader', 'radio']), dies = q.r() < 0.16; out.men.push([0, n1(q.x + a), n1(q.z + b), q.t, { plan: sorted(dies ? `[0,"go",2.5],[0,"low",0.6],[0,"hold","port"],[${n1(1.5 + q.r() * 1.2)},"die","${pick(q.r, ['run', 'sink', 'back'])}"]${END}` : `[0,"go",2.5],[0,"low",0.6],[0,"hold","port"],[${n1(2.2 + late)},"go",1.75],[${n1(2.5 + late)},"stop"]${does[(first + i * cols + j) % does.length](n1(3.6 + late), i === 0)}${END}`), role, team: 0 }]), units.push({ id: q.id, man: 1 }) } },
    man: (act, zone, face, play, more = {}) => { let made; const q = find(zone, face, play, (x, z, t) => { const [w, b, f] = (made ??= ACTS[act](dice(seed * 31 + n * 977 + (again[n - 1] || 0) * 13), T.secs))[3]; return [strip(x, z, t, b, f + made[2], w)] }); if (!q) return
      const [plan, extra] = made; out.men.push([0, q.x, q.z, q.t, { plan: sorted(plan), ...extra, team: more.team || 0 }]), units.push({ id: q.id, man: 1 }) },
  }
  T.lay(d, main); const crewMen = units.flatMap((u) => (u.crew ? Array(u.crew).fill(u.id) : [])), ids = [...crewMen, ...units.filter((u) => u.man).map((u) => u.id)]
  return { lost, ids, things: units.filter((u) => u.thing), scene: { from: 0.3, secs: T.secs, pitch: T.pitch, span: T.span, up: 0.4, still: [0, 0], js: 'rsLook="mix";rsRoles.rocket??={look:1};rsRoles.marksman??={look:1}', word: T.word, ...(land === 'river' ? {} : { map: land }), armies, prints: armies.map((a) => printOf(a, land)), made: { place, seed: number, land, armies, left: out.left }, ...(out.crews.length ? { crews: out.crews } : {}), props: [...out.props, ...out.flat], men: out.men } }
}
// A plan written out of order is played in order (lines of the same second keep theirs)
const sorted = (t) => { const L = t.match(/\.\.\.rfBurst\([^)]*\)|\[[^[\]]*(?:\[[^\]]*\][^[\]]*)*\]/g), at = (q) => +/[\d.]+/.exec(q.replace('...', ''))[0]; return L.map((q, i) => [at(q), i, q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((q) => q[2]).join() }
const play = (tool, scene, more = []) => { const f = path.join(dir, `_try${process.pid}.json`); fs.mkdirSync(dir, { recursive: true }), fs.writeFileSync(f, JSON.stringify(scene)); try { const r = spawnSync(process.execPath, [path.resolve(root, `eras/tools/${tool}.mjs`), `scenes=_try${process.pid}`, ...more], { encoding: 'utf8' }); return { ok: r.status === 0, t: (r.stdout + r.stderr).replaceAll(`_try${process.pid}`, 'scene') } } finally { fs.rmSync(f, { force: true }) } }
// The camera looks at the middle of the men half way through and takes in all who matter; it is never so far that they are ants
const T_ = (p) => PLACES[p]
function framed(scene, T) {
  const c = placed(scene, posts), P = c.men.filter((m) => !m[4]?.ride).map((m) => { const go = /\[0,"go",([\d.]+)\]/.exec(m[4]?.plan || ''), stop = /\[([\d.]+),"stop"\]/.exec(m[4]?.plan || ''), l = go ? Math.min(+go[1] === 2.5 ? 6.5 : +go[1] * c.secs * 0.5, stop ? +go[1] * (+stop[1] + 0.8) : 99) : 0; return [m[1] + Math.sin(m[3] * rad) * l, m[2] + Math.cos(m[3] * rad) * l] }), ride = c.men.filter((m) => m[4]?.ride?.prop != null).map((m) => { const p = c.props[m[4].ride.prop]; return [p[1], p[2]] })
  const S = [...P, ...ride].map(([x, z]) => [x, z]), xs = S.map((p) => p[0]).sort((a, b) => a - b), zs = S.map((p) => p[1]).sort((a, b) => a - b), cut = (L) => [L[Math.floor(L.length * 0.06)], L[Math.ceil(L.length * 0.94) - 1]], [x0, x1] = cut(xs), [z0, z1] = cut(zs), high = Math.max((x1 - x0 + 1.6) / 1.78, (z1 - z0) * Math.sin(T.pitch) + 1.5 * Math.cos(T.pitch) + 1.0)
  return { ...scene, still: [n1((x0 + x1) / 2), n1((z0 + z1) / 2 + 0.15)], span: n1(Math.max(T.span * 0.8, Math.min(T.span * 1.45, high))) }
}
export function make(place, seed, land, armies, say = () => {}) {
  const again = {}; let tries = 0; for (let round = 1; round <= 24; round++) {
    const q = layout(place, seed, land, armies, again); if (q.lost) { for (const i of q.lost) again[i] = (again[i] || 0) + 1; if (++tries < 400) round--; continue }
    const a = play('touch', q.scene, ['step=0.1']), b = a.ok ? play('weight', q.scene) : { ok: false, t: '' }; if (a.ok && b.ok) return { ...framed(q.scene, T_(place)), made: { ...q.scene.made, rounds: round } }
    // Who is named in a fault is laid anew: a free man before a crew, one of two
    const bad = new Set(); for (const line of (a.t + b.t).split('\n').filter((l) => /^ {3}|^scene:/.test(l))) { const all = [...line.matchAll(/\b(?:rifle|gunner|radio|leader|marksman|rocket|medic|grenadier|officer|tanker|loader|mortar|bearer|casualty|flyer|sapper|pilot|drone)(\d+)/g)].map((m) => +m[1]), free = all.filter((i) => i >= q.ids.length - q.scene.men.length); if (all.length) bad.add(q.ids[free.length ? free.at(-1) : all[0]]); else { const i = q.scene.men.findIndex((m) => m[4].cover && line.includes(m[4].cover)), u = q.things.find((v) => line.includes(v.thing)); i >= 0 ? bad.add(q.ids[q.ids.length - q.scene.men.length + i]) : u && bad.add(u.id) } }
    say(`round ${round}: ${(a.t + b.t).trim().split('\n').slice(1, 5).map((l) => l.trim().replace(/\s+/g, ' ').slice(0, 90)).join(' | ')}`); if (!bad.size) return { fault: a.t + b.t }; for (const i of bad) again[i] = (again[i] || 0) + 1
  } return { fault: 'twenty-four rounds were not enough' }
}
if (name === 'acts') { // every action with every role: does any crash, or bend, or sit on air by itself?
  const { man } = await import('./hands.mjs'); let bad = 0; for (const role of (o.roles || 'rifle,gunner,radio,leader,marksman,rocket,medic,grenadier,officer,tanker,loader,mortar,sapper,flyer').split(',')) for (const [act, fn] of Object.entries(ACTS)) for (const [k, army] of ['west', 'rebel', 'east', 'hired', 'west', 'rebel'].entries()) { const [plan] = fn(dice(7 + k * 31), 9); try { const { P } = man(g, role, army, `[${sorted(plan)}]`, 7 + k * 4); while (P.t < 9) P.tick(1 / 60) } catch (e) { bad++; console.log('CRASH', role, army, act, e.message.slice(0, 80)) } } console.log(bad ? `${bad} crash` : 'every action works with every role'), process.exitCode = bad ? 1 : 0
} else if (name === 'try') {
  let ok = 0, all = 0, rounds = 0; for (const place of o.place ? [o.place] : Object.keys(PLACES)) for (const land of o.land ? [o.land] : ['oasis', 'caldera', 'fjord', 'river']) for (let seed = 1; seed <= +(o.n || 2); seed++) { const s = make(place, seed, land, ['west', 'rebel']); all++; if (!s.fault) ok++, rounds += s.made.rounds; console.log(s.fault ? 'FAILED' : 'made  ', place, land, seed, s.fault ? s.fault.slice(0, 300) : `${s.made.rounds} rounds, ${placed(s, posts).men.length} men`) }
  console.log(`${ok} of ${all} made without a hand, ${(rounds / ok).toFixed(1)} rounds each`), process.exitCode = ok === all ? 0 : 1
} else if (name) {
  const T = PLACES[o.place]; if (!T) throw Error(`which place? ${Object.keys(PLACES).join(', ')}`); const s = make(o.place, +(o.seed || 1), o.land || T.land, (o.armies || 'west,rebel').split(','), (t) => console.log(t)); if (s.fault) console.log('NOT MADE:', s.fault.slice(0, 900)), process.exitCode = 1; else fs.mkdirSync(dir, { recursive: true }), fs.writeFileSync(path.join(dir, name + '.json'), JSON.stringify(s, null, 1)), console.log(`eras/scenes/${name}.json: ${placed(s, posts).men.length} men, ${placed(s, posts).props.length} things, ${s.made.rounds} rounds, ${s.made.left} left out`)
}
