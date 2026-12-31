// The battle of Vienna as one unbroken event: one list of men, one clock, no pictures. The film puts cameras into it, the demo lets you watch it and command the hussars.
//   const b = Battle.create({ seed: 1683 });  b.step() is a tenth of a second;  b.order(['h1'], { type: 'charge', to: [r, d] }) at any time
// Places are [r, d]: right and down in tiles from the breach, as everywhere in the film. The city lies at d > 0, the camp near -95, the crest of the hill at -206. A tile is about the height of a man.
// Same seed and same orders give the same battle, on every computer and at every speed.
//
// Men are not chess pieces. Each has a nerve of his own and a fear that grows and fades:
//   - the thunder of horses that come at him, louder the more they are, the faster and the nearer, and worse from behind
//   - comrades who fall beside him, and comrades who run
//   - what steadies him: a full rank beside him, a pike in his hands, a quiet minute
// First he looks round, then he wavers and gives ground, then he runs. A few never run.
;((root) => {
const DT = 0.1, TAU = Math.PI * 2
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t
const near = (a, b, most) => { const d = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return a + clamp(d, -most, most) }
const angle = (a, b) => Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a)))

// reach in tiles, every: seconds between two blows, hit: how often a blow lands, guard: how often he turns one away, life: blows he can take
const KINDS = {
  pike: { reach: 2.3, every: 1.7, hit: 0.34, guard: 0.45, life: 2, walk: 1.25, run: 2.7, size: 0.30 },
  shot: { reach: 1.0, every: 2.2, hit: 0.20, guard: 0.20, life: 1.6, walk: 1.25, run: 2.9, size: 0.30, range: 15, load: 7 },
  sword: { reach: 1.15, every: 1.5, hit: 0.34, guard: 0.48, life: 2, walk: 1.3, run: 3.0, size: 0.30 },
  foot: { reach: 1.25, every: 1.6, hit: 0.28, guard: 0.30, life: 1.6, walk: 1.3, run: 3.05, size: 0.30 },
  crew: { reach: 1.0, every: 2.4, hit: 0.15, guard: 0.15, life: 1.2, walk: 1.2, run: 3.1, size: 0.30 },
  janrider: { horse: 1, reach: 1.7, every: 1.6, hit: 0.26, guard: 0.30, life: 1.8, walk: 1.3, run: 8.0, size: 0.52 },
  hussar: { horse: 1, reach: 2.0, every: 1.3, hit: 0.50, guard: 0.60, life: 2.8, walk: 1.3, run: 10.2, size: 0.52, lance: 1 },
  knight: { horse: 1, reach: 2.0, every: 1.3, hit: 0.48, guard: 0.68, life: 3.6, walk: 1.3, run: 9.8, size: 0.54, lance: 1 },
  sabre: { horse: 1, reach: 1.7, every: 1.1, hit: 0.54, guard: 0.60, life: 2.8, walk: 1.3, run: 10.2, size: 0.52, lance: 0.9 },
}
// middle and spread of a man's nerve, by army
const NERVE = { vienna: [2.8, 0.4], relief: [1.9, 0.3], hussar: [4, 0.3], horse: [1.05, 0.34], foot: [0.80, 0.27], camp: [0.45, 0.15], guard: [0.95, 0.22] }

const WALL = 1.5, BREACH = 5.6 // the wall runs along d = 1.5; the mine opens it from r = -5.6 to 5.6
// Six great guns, each served by one of the four crews: [where, crew, where on the wall its balls strike]
const GUNS = [[-23.3, 0, -1.5], [-20.7, 0, 0.5], [-6.1, 1, -4], [6.1, 2, 5], [20.7, 3, -0.5], [23.3, 3, 3.2]], GUNLINE = -29.2
const TENTS = [[-13, -91], [-7.5, -97], [-2, -91.5], [4.5, -96], [10, -90.5], [15.5, -96.5], [-18.5, -98], [21, -91], [0.5, -102], [-10.5, -103.5], [12, -103], [-24, -92.5], [27, -98]]

function create({ seed = 1683, player = false } = {}) {
  let s = (seed * 48271) % 2147483647 || 1
  const R = () => (s = (s * 48271) % 2147483647) / 2147483647, G = () => (R() + R() + R() + R() - 2) * 1.73 / 1
  const B = { t: 0, men: [], bodies: {}, events: [], breach: false, player, lost: { vienna: 0, relief: 0, hussar: 0, otto: 0 }, fled: 0, result: null, orders: [], log: [] }
  const say = (type, more = {}) => { const e = { t: +B.t.toFixed(1), type, ...more }; B.events.push(e); return e }

  // ----- the armies -----
  // A body of men: files, ranks, gap between files, row between ranks. It has a place and a way it faces (0: towards the city), and it does what its order says
  function body(id, side, kinds, files, ranks, r, d, more = {}) {
    const { gap = 0.86, row = 0.95, loose = 0.12, face = 0, nerve = side === 'otto' ? 'foot' : side, order = { type: 'hold' }, ...rest } = more
    const b = B.bodies[id] = { id, side, r, d, face, files, ranks, gap, row, loose, order, v: 0, skein: 0, men: [], n: 0, ...rest }
    kinds = [].concat(kinds)
    for (let k = 0; k < ranks; k++) for (let f = 0; f < files; f++) {
      const kind = typeof kinds[0] === 'function' ? kinds[0](R) : kinds[k % kinds.length], K = KINDS[kind], [m, w] = NERVE[nerve]
      const u = { id: B.men.length, body: b, side, kind, K, file: f, rank: k, lr: (R() - 0.5) * 2 * loose, ld: (R() - 0.5) * 2 * loose, r: 0, d: 0, vr: 0, vd: 0, a: face, life: K.life * (1 + 0.95 * (rest.elite || 0)), cd: R() * 2, nerve: Math.max(0.25, m + w * G()), fear: 0, state: 'rank', pace: 0.94 + 0.12 * R(), brave: R() < (side === 'otto' ? 0.07 : 0.4), dice: R(), look: 0, blow: null, foe: null, shoot: 0, since: 0, elite: rest.elite || 0 }
      b.men.push(u); B.men.push(u)
    }
    b.n = b.men.length
    for (const u of b.men) { const [x, y] = slot(b, u); u.r = x; u.d = y }
    return b
  }
  // where a man of this body belongs
  function slot(b, u) {
    const x = (u.file - (b.files - 1) / 2) * b.gap + u.lr, y = -u.rank * b.row + u.ld - Math.abs(x) * b.skein, S = Math.sin(b.face), C = Math.cos(b.face)
    return [b.r + x * C + y * S, b.d - x * S + y * C]
  }
  const F = Math.PI // facing the hill

  // Vienna: about a hundred in the breach, all of them picked men, and musketeers along the wall
  body('v-pike', 'vienna', 'pike', 6, 5, 0, 7, { face: F, gap: 0.8, row: 0.8, elite: 2 })
  for (const x of [-1, 1]) body('v-shot' + (x < 0 ? 'l' : 'r'), 'vienna', 'shot', 4, 4, x * 4.3, 7, { face: F, gap: 0.8, row: 0.8, elite: 2 })
  body('v-sword', 'vienna', 'sword', 12, 3, 0, 12.5, { face: F, elite: 2 })
  for (const x of [-21, -9.5, 9.5, 21]) body('v-wall' + x, 'vienna', 'shot', 9, 1, x, WALL, { face: F, gap: 1.5, post: true, reachFar: 62, order: { type: 'post' } })
  // The besiegers on foot
  for (const x of [-19, 0, 19]) body('o-trench' + x, 'otto', 'shot', 10, 2, x, -33, { nerve: 'guard', cap: 1, order: { type: 'siege' } })
  body('o-storm0', 'otto', ['foot', 'sword'], 12, 8, 0, -25); body('o-storm1', 'otto', ['foot', 'sword'], 9, 7, -11.5, -25.5); body('o-storm2', 'otto', ['foot', 'sword'], 9, 7, 11.5, -25.5)
  ;[[-28, -39], [28, -39], [-9.5, -43], [9.5, -43], [-19, -52], [0, -52], [19, -52], [-34, -60], [34, -60]].forEach(([r, d], i) => body('o-main' + i, 'otto', ['foot', 'sword', 'foot'], 12, 5, r, d, { row: 1.0 }))
  ;[-22, -5, 5, 22].forEach((r, i) => body('o-gun' + i, 'otto', 'crew', 2, 1, r, -30.6, { gap: 0.7, nerve: 'camp', order: { type: 'serve' } }))
  for (let i = 0; i < 46; i++) body('o-camp' + i, 'otto', i % 4 ? 'foot' : 'sword', 1, 1, -26 + 54 * R(), -106 + 18 * R(), { face: R() * TAU, nerve: 'camp', order: { type: 'camp' }, camp: 1 })
  // The Ottoman horse: mounted Janissaries, two wings of two hundred. They wait before the camp until the relief shows itself on the hill
  for (const w of [-1, 1]) {
    for (let i = 0; i < 8; i++) body(`j-troop${w < 0 ? 'l' : 'r'}${i}`, 'otto', 'janrider', 4, 1, w * (10 + i * 4.3), -74, { gap: 1.2, loose: 0.3, nerve: 'horse', wing: w, troop: i })
    for (let l = 0; l < 2; l++) for (let i = 0; i < 4; i++) body(`j-line${w < 0 ? 'l' : 'r'}${l}${i}`, 'otto', 'janrider', 7, 3, w * (12.8 + i * 8.9), -77 - l * 7.4 + 0, { gap: 1.22, row: 2.05, loose: 0.22, nerve: 'horse', wing: w, line: l, col: i })
  }
  // The relief on foot: two regiments, and a wide hole between them
  for (const w of [-1, 1]) {
    const n = w < 0 ? 'l' : 'r', c = w * 24
    body('r-pike' + n, 'relief', 'pike', 11, 6, c, -232, { gap: 0.72, row: 0.78, reg: w })
    for (const x of [-1, 1]) body(`r-shot${n}${x < 0 ? 0 : 1}`, 'relief', 'shot', 9, 4, c + x * 7.7, -232, { gap: 0.84, row: 0.85, reg: w })
  }
  // The hussars: nine banners of twenty-seven, among them allied knights and riders with the sabre; a gilded leader and the man with the horn
  const lances = (R) => { const x = R(); return x < 0.23 ? 'knight' : x < 0.40 ? 'sabre' : 'hussar' }
  for (let i = 0; i < 9; i++) body('h' + (i + 1), 'hussar', lances, 9, 3, (i - 4) * 11.6, -247, { gap: 1.24, row: 2.3, loose: 0.2, banner: i })
  body('h-lead', 'hussar', 'hussar', 1, 1, 0, -243.2, { elite: 2, leader: 1 }); body('h-horn', 'hussar', 'hussar', 1, 1, -1.8, -243.8, { elite: 1, horn: 1 })

  // Fifty more knights and paladins of the allies, scattered at random through the nine banners. They have dice of their own, so that whatever happened before they came stays as it was
  { const kept = s; s = (seed * 69621) % 2147483647 || 1
    for (let i = 0; i < 50; i++) {
      const b = B.bodies['h' + (1 + i % 9)], K = KINDS.knight, [m, w] = NERVE.hussar, free = [...Array(b.files).keys()].filter((f) => !b.men.some((u) => u.rank === 3 && u.file === f))
      const u = { ...b.men[0], id: B.men.length, kind: 'knight', K, look: ['gendarme', 'knight', 'paladin'][(R() * 3) | 0], file: free[(R() * free.length) | 0], rank: 3, lr: (R() - 0.5) * 2 * b.loose, ld: (R() - 0.5) * 2 * b.loose, life: K.life, cd: R() * 2, nerve: m + w * G(), pace: 0.94 + 0.12 * R(), dice: R(), extra: true }
      // he does not ride behind the others: he changes places with somebody in the ranks
      const o = b.men[(R() * 27) | 0]; if (!o.extra) for (const k of ['file', 'rank', 'lr', 'ld']) [u[k], o[k]] = [o[k], u[k]]
      b.men.push(u); B.men.push(u); for (const q of [u, o]) { const [x, y] = slot(b, q); q.r = x; q.d = y }
    }
    for (let i = 1; i <= 9; i++) B.bodies['h' + i].n = B.bodies['h' + i].men.length
    s = kept }

  const all = B.men, bodies = Object.values(B.bodies), otto = all.filter((u) => u.side === 'otto'), ours = all.filter((u) => u.side !== 'otto' && !u.extra)
  B.roster = Object.fromEntries(['vienna', 'relief', 'hussar', 'otto'].map((k) => [k, all.filter((u) => u.side === k).length])); B.roster.horse = all.filter((u) => u.kind === 'janrider').length

  // ----- orders -----
  // type: hold | go { to, speed } | way { points: [[r, d, speed]...] } | charge { to } | rally
  B.order = (ids, o) => { B.orders.push({ t: +B.t.toFixed(1), ids: [].concat(ids), o }); for (const id of [].concat(ids)) { const b = B.bodies[id]; if (b) { b.order = { ...o, i: 0 }; b.since = B.t } } }
  const give = (ids, o) => { for (const id of [].concat(ids)) { const b = B.bodies[id]; if (b) { b.order = { ...o, i: 0 }; b.since = B.t } } }
  const which = (f) => bodies.filter(f).map((b) => b.id)
  // What the armies mean to do. Everything after the first shots hangs on what happens, not on the clock, so that a player may change it
  const TROT = 2.35
  const plan = [
    { when: () => B.t >= 4, do: () => { for (const w of [-1, 1]) for (const b of bodies.filter((b) => b.reg === w)) give(b.id, { type: 'way', points: [[b.r, -178, 1.3]] }) } },
    { when: () => B.t >= 30, do: () => { B.breach = true; say('mine'); for (const u of all) if (u.side === 'vienna' && u.body.post && Math.abs(u.r) < BREACH + 1) die(u, null, 'mine') } },
    { when: () => B.t >= 31.2, do: () => { give('o-storm0', { type: 'storm', lane: 0 }); give('o-storm1', { type: 'storm', lane: -3 }); give('o-storm2', { type: 'storm', lane: 3 }) } },
    { when: () => B.t >= 32, do: () => { give('v-pike', { type: 'go', to: [0, -0.4], speed: 1.5 }); give('v-shotl', { type: 'go', to: [-4.1, -0.5], speed: 1.5 }); give('v-shotr', { type: 'go', to: [4.1, -0.5], speed: 1.5 }); give('v-sword', { type: 'go', to: [0, 4.6], speed: 1.4 }) } },
    // The relief is seen on the crest: the Ottoman horse goes up against it
    { when: () => B.bodies['r-pikel'].d > -212, do: () => { say('seen'); for (const b of bodies) if (b.wing) give(b.id, { type: 'way', points: [[b.wing * (b.troop !== undefined ? 11 + b.troop * 4.2 : 13.4 + b.col * 8.8), b.troop !== undefined ? -163.5 : -160.2 + b.line * 7.6, 6.2]], face: F, then: b.troop !== undefined ? 'harass' : 'stand' }) } },
    { when: () => B.t >= (player ? 70 : 76.5), do: () => { for (const b of bodies.filter((b) => b.side === 'hussar')) give(b.id, { type: 'way', points: player ? [[b.r, b.d + 40, 1.6]] : [[b.r, b.d + 33, 1.6], [b.r, b.d + 90, TROT]] }) } }, // up the back of the hill at a walk, and over the crest at a trot: they never stand still
  ]
  const attack = [ // the charge as it is told; a player gives these orders himself
    { when: () => B.t >= 99.6, do: () => say('horn') } /* he lifts it; it sounds at second 100 */,
    { when: () => B.t >= 100.9, do: () => B.charge() }, // the horn has called, and the trot becomes a gallop
  ]
  // The great charge: the middle through the hole like geese, the others after it, the outermost round the ends. The foot goes in with them
  B.charge = () => {
    if (B.charged) return; B.charged = true; B.chargeAt = B.t; say('charge')
    const go = (id, points, more) => give(id, { type: 'charge', points, ...more })
    B.bodies['h5'].skein = 0.62; for (const id of ['h4', 'h6']) B.bodies[id].skein = 0.3
    go('h-lead', [[0, -176], [0, -150], [0, -96], [0, -40], [0, -7]]); go('h-horn', [[-1.8, -177], [-1.8, -150], [-1.8, -96], [-2, -40], [-2.4, -9]])
    go('h5', [[0, -178], [0, -150], [0, -96], [0, -42], [0, -9]])
    go('h4', [[-6, -180], [-7, -163], [-13, -148], [-12, -96], [-13, -42], [-9, -12]]); go('h6', [[6, -180], [7, -163], [13, -148], [12, -96], [13, -42], [9, -12]])
    go('h3', [[-7, -186], [-7.5, -164], [-13, -153], [-26, -141], [-25, -96], [-24, -44], [-20, -16]]); go('h7', [[7, -186], [7.5, -164], [13, -153], [26, -141], [25, -96], [24, -44], [20, -16]])
    go('h2', [[-43, -184], [-43, -164], [-36, -148], [-34, -96], [-34, -50], [-30, -24]]); go('h8', [[43, -184], [43, -164], [36, -148], [34, -96], [34, -50], [30, -24]])
    go('h1', [[-55, -184], [-54, -164], [-47, -146], [-42, -96], [-42, -56]]); go('h9', [[55, -184], [54, -164], [47, -146], [42, -96], [42, -56]])
    B.reliefIn = B.t + 2.2
  }

  // What a player may order the hussars. ids: banners, 'h1' to 'h9' (the leader and the horn go with the fifth). type: move | charge | rally
  // Several banners ride side by side, in the order in which they stand
  const CREST = B.crest = 72 // until then they are still on their way through the woods
  B.command = (ids, type, to) => {
    const own = [].concat(ids).map((id) => B.bodies[id]).filter((b) => b && b.side === 'hussar' && b.n > 0 && b.banner !== undefined); if (!own.length || B.result === 'lost' || B.t < CREST) return false
    B.orders.push({ t: B.t, ids: own.map((b) => b.id), type, to })
    const mid = (k) => own.reduce((a, b) => a + b.men.filter((u) => u.life > 0).reduce((s, u) => s + u[k], 0) / b.n, 0) / own.length, r = mid('r'), d = mid('d'), x = to[0] - r, y = to[1] - d, l = Math.hypot(x, y) || 1, dir = Math.atan2(x, y), S = Math.sin(dir), C = Math.cos(dir)
    // where a banner is now, seen across the way it shall ride
    const row = own.map((b) => { const live = b.men.filter((u) => u.life > 0), br = live.reduce((s, u) => s + u.r, 0) / b.n, bd = live.reduce((s, u) => s + u.d, 0) / b.n; if (b.order.type === 'melee' || Math.hypot(b.r - br, b.d - bd) > 6) { b.r = br; b.d = bd } return [b, br * C - bd * S] }).sort((p, q) => p[1] - q[1]).map(([b]) => b)
    row.forEach((b, i) => {
      const o = (i - (row.length - 1) / 2) * 11.6, p = [to[0] + o * C, to[1] - o * S]; b.skein = 0
      if (type === 'charge') { const over = 14; b.order = { type: 'charge', points: [p, [p[0] + S * over, Math.min(p[1] + C * over, -7)]], i: 0 }; for (const u of b.men) u.rode = 0 }
      else b.order = { type: 'way', points: [[...p, type === 'rally' ? 5 : 4.4]], i: 0, face: type === 'rally' ? 0 : dir }
      b.since = B.t; b.v = Math.min(b.v, 6)
      if (b.banner === 4) for (const [id, dx] of [['h-lead', 0], ['h-horn', -1.8]]) { const m = B.bodies[id]; if (m.n) { m.r = m.men[0].r; m.d = m.men[0].d; const lead = 3.6, q = (P) => [P[0] + S * lead + dx * C, P[1] + C * lead - dx * S, ...P.slice(2)]; m.order = { ...b.order, points: b.order.points.map(q) }; m.since = B.t } }
    })
    if (type === 'charge' && !B.charged) { B.charged = true; B.chargeAt = B.t; say('horn'); say('charge'); B.reliefIn = B.t + 2.5 }
    return true
  }

  // ----- who stands where: a net of cells, so that nobody has to ask everybody -----
  const CELL = 2.5, net = new Map(), key = (r, d) => (Math.floor(r / CELL) + 500) * 2000 + Math.floor(d / CELL) + 1000
  const cast = () => { net.clear(); for (const u of all) if (u.life > 0 && !u.gone) { const k = key(u.r, u.d), l = net.get(k); l ? l.push(u) : net.set(k, [u]) } }
  const around = (r, d, far, f) => { const a = Math.floor((r - far) / CELL), b = Math.floor((r + far) / CELL), c = Math.floor((d - far) / CELL), e = Math.floor((d + far) / CELL); for (let i = a; i <= b; i++) for (let j = c; j <= e; j++) { const l = net.get((i + 500) * 2000 + j + 1000); if (l) for (const u of l) f(u) } }
  const foes = (a, b) => (a.side === 'otto') !== (b.side === 'otto')

  const o_ = (u) => u.body.order.type === 'melee', blown = () => B.chargeAt === undefined ? 1 : 1 - 0.42 * clamp((B.t - B.chargeAt - 15) / 12)
  const deaths = [] // the last few, for those who see them
  function die(u, by, how) {
    if (u.life <= 0) return; u.life = 0; u.state = 'dead'; u.diedAt = B.t; u.by = by ? by.id : -1; u.how = how; u.body.n--; B.lost[u.side]++; deaths.push([B.t, u.r, u.d, u.side === 'otto'])
    if (how === 'ridden' && by) { const v = Math.hypot(by.vr, by.vd); u.thrown = [by.vr / (v || 1), by.vd / (v || 1), v] }
  }
  function hurt(u, much, by, how) { u.life -= much; u.fear += u.body.order.type === 'storm' || B.t < 70 ? 0.1 : 0.22; if (u.life <= 0.001) { u.life = 1; die(u, by, how) } }

  // ----- fear -----
  const riders = () => bodies.filter((b) => b.side === 'hussar' && b.n > 0)
  let sound = []
  function listen() { // the hussars as they are heard: each banner where its middle is, how many, how fast, which way
    sound = []
    for (const b of riders()) { let r = 0, d = 0, vr = 0, vd = 0, n = 0; for (const u of b.men) if (u.life > 0) r += u.r, d += u.d, vr += u.vr, vd += u.vd, n++; if (!n) continue; const v = Math.hypot(vr, vd) / n; if (v > 3) sound.push([r / n, d / n, vr / n, vd / n, n, v]) }
    while (deaths.length && deaths[0][0] < B.t - 1.6) deaths.shift()
  }
  function feel(u) { // every half second
    // before the charge a broken man runs only as far as his own trenches, and pulls himself together there
    if (u.state === 'flee' && !B.charged && !u.K.horse && u.d < -35 && u.side === 'otto') { u.state = 'rank'; u.fear = 0; return }
    const T = 0.5, storming = u.body.order.type === 'storm' && !B.charged ? 0.42 : 1, horse = u.K.horse, b = u.body; let gain = 0, tr = 0, td = 0, hear = 0
    if (u.side === 'otto') for (const [r, d, vr, vd, n, v] of sound) {
      const x = u.r - r, y = u.d - d, l = Math.hypot(x, y) || 1, coming = (vr * x + vd * y) / (l * v), far = clamp(1 - l / 78)
      if (far <= 0) continue
      const loud = far ** 2.6 * Math.min(1.4, n / 22) * (v / 9) * (coming > 0.55 ? 1 : coming > 0 ? 0.55 : 0.22)
      hear += loud; tr += x / l * loud; td += y / l * loud
    }
    u.hear = hear
    // rested men in closed ranks stand; after an hour's climb and fight, or a day in the trenches, they do not
    const fresh = u.side !== 'otto' || b.camp ? 1 : lerp(0.10, 1, clamp((B.t - 74) / 26)) * (b.n < b.men.length * 0.6 ? 1.3 : 1)
    if (hear > 0.004) { const l = Math.hypot(tr, td) || 1; u.tr = tr / l; u.td = td / l; const back = angle(u.a, Math.atan2(-u.tr, -u.td)); gain += hear * clamp(hear / 0.6, 0.12, 1.4) * 0.52 * fresh * (back > 1.9 ? 1.25 : back > 1 ? 1.1 : 0.85) }
    for (const [, r, d, o] of deaths) if (o === (u.side === 'otto')) { const l = Math.hypot(u.r - r, u.d - d); if (l < 7) gain += 0.05 * storming * fresh * (1 - l / 7) }
    let run = 0, stay = 0, them = 0
    around(u.r, u.d, 4, (e) => { if (e === u) return; const l = Math.hypot(e.r - u.r, e.d - u.d); if (l > 4) return; if (foes(u, e)) them++; else if (e.state === 'flee') run++; else stay++ })
    if (run) gain += (B.charged ? 0.46 * fresh * (0.3 + 0.7 * clamp(hear / 0.4)) : b.camp || u.d < -35 ? 0 : 0.2) * run / (run + stay + 1.5)
    const calm = (u.kind === 'pike' ? 0.05 : 0.02) + 0.018 * Math.min(6, stay) + (them && !hear && !run ? 0.03 : 0)
    if (them > stay + 2) gain += 0.05
    // nobody goes on being afraid of nothing, but he who runs does not stop at the first quiet moment
    u.fear = clamp(u.fear + gain * T * (0.85 + 0.3 * u.dice) - (gain < 0.03 ? calm + 0.05 : calm * 0.35) * T * (u.state === 'flee' ? (hear || run > 3 ? 0.4 : 2.4) : 1), 0, 3)
    const n = u.nerve * (b.camp ? 0.9 : 1), was = u.state
    if (u.state === 'flee') { if (u.fear < n * 0.25 && !hear) u.state = 'rank' }
    else if (u.brave && u.side !== 'otto') u.state = 'rank'
    else if (u.fear > n) { if (u.brave) u.state = 'stand'; else { u.state = 'flee'; u.since = B.t; u.side_ = 0; b.broke = (b.broke || 0) + 1; if (b.broke > b.men.length * 0.5 && !b.told) b.told = say('broken', { body: b.id }) } }
    else if (u.fear > n * 0.72) u.state = 'waver'
    else if (u.fear > n * 0.38 && hear > 0.02) u.state = 'look'
    else if (u.state !== 'stand') u.state = 'rank'
    if (was !== u.state && u.state === 'flee' && !horse) u.cd = 1
  }

  // ----- how bodies move -----
  function lead(b) {
    const o = b.order, T = DT; if (!b.n) return
    if (o.type === 'way' || o.type === 'go' || o.type === 'charge') {
      const P = o.points || [[...o.to, o.speed]], p = P[o.i || 0]
      if (!p) { b.v = Math.max(0, b.v - 5 * T) } else {
        const x = p[0] - b.r, y = p[1] - b.d, l = Math.hypot(x, y), last = (o.i || 0) === P.length - 1
        const top = o.type === 'charge' ? 9.4 : p[2] || o.speed || 1.3, want = last && l < top * 0.6 ? Math.max(0.25, l * 1.6) : top, grow = o.type === 'charge' ? (b.v < 4 ? 2.6 : 3.4) : b.side === 'hussar' || b.wing ? 2.4 : 1.6
        b.v = b.v < want ? Math.min(want, b.v + grow * T) : Math.max(want, b.v - 6 * T)
        if (l < (last ? 0.12 : Math.max(0.4, b.v * 0.45))) { o.i = (o.i || 0) + 1; if (last) { b.v = 0; if (o.then) b.order = { type: o.then }; else if (o.type === 'charge') b.order = { type: 'melee' }; else b.order = { type: 'hold' } } }
        else { const a = Math.atan2(x, y); if (o.type === 'charge' || l > 2.5 && !(o.face !== undefined && l < 9)) b.face = near(b.face, a, (o.type === 'charge' ? 0.9 : 1.2) * T); b.r += x / l * b.v * T; b.d += y / l * b.v * T }
      }
      if (o.face !== undefined && (!p || Math.hypot(p[0] - b.r, p[1] - b.d) < 9)) b.face = near(b.face, o.face, 1.6 * T)
    } else if (o.type === 'press') { // step by step towards the enemy, never into him
      let front = 99; const S = Math.sin(b.face), C = Math.cos(b.face)
      for (const u of otto) if (u.life > 0 && u.state !== 'flee' && Math.abs(u.r - b.r) < b.files * b.gap / 2 + 2) { const f = (u.r - b.r) * S + (u.d - b.d) * C; if (f > -1 && f < front) front = f }
      const want = B.reliefIn && B.t > B.reliefIn ? (front > 1.2 ? 2.7 : 0.6) : front > 6 ? 0.42 : front > 3.2 ? 0.2 : 0
      b.v = lerp(b.v, want, 0.12); b.r += S * b.v * T; b.d += C * b.v * T
    } else b.v = Math.max(0, b.v - 4 * T)
    if (b.reg && o.type === 'hold') b.order = { type: 'press' }
  }

  // ----- what each man wants: [where to, how fast, which way to look] -----
  const want = { r: 0, d: 0, v: 0, a: null, free: false }
  function mind(u) {
    const b = u.body, K = u.K, o = b.order, w = want; w.a = null; w.free = false
    if (u.state === 'flee') return bolt(u)
    const [sr, sd] = slot(b, u); w.r = sr; w.d = sd; w.v = b.v + 1.6
    if (u.state === 'waver') { // he gives ground with his face to the danger
      w.r = u.r + (u.tr || 0) * 1.2; w.d = u.d + (u.td || 0) * 1.2; w.v = K.horse ? 1.5 : 0.9; w.a = Math.atan2(-(u.tr || 0), -(u.td || 0)); w.free = true; return }
    if (u.state === 'look') { w.a = Math.atan2(-(u.tr || 0), -(u.td || 0)) }
    if (u.state === 'stand') { w.r = u.r; w.d = u.d; w.v = 0.6; w.a = Math.atan2(-(u.tr || 0), -(u.td || 0)); w.free = true; const f = seek(u, 5); if (f) { w.r = f.r; w.d = f.d; w.v = K.walk * 1.4; stop(u, f) } return }
    if (o.type === 'charge' || o.type === 'melee') { // he keeps his place in the banner, and leans towards whoever stands before his lance
      w.v = K.run * blown()
      if (o.type === 'melee') { const f = u.dice < 0.6 || u.side === 'otto' ? seek(u, u.side === 'otto' ? 26 : 9) : null; if (f) { w.r = f.r + (f.r - u.r) * 0.3; w.d = f.d + (f.d - u.d) * 0.3; w.v = K.run * 0.62 * blown(); w.free = true } else { w.v = 3.2; w.free = true; w.r = sr; w.d = sd } return }
      const S = Math.sin(b.face), C = Math.cos(b.face); let best = null, least = 8.5
      around(u.r + S * 4, u.d + C * 4, 5, (e) => { if (!foes(u, e)) return; const x = e.r - u.r, y = e.d - u.d, f = x * S + y * C, q = Math.abs(x * C - y * S); if (f > 0.4 && f < least && q < 0.5 + f * 0.24) { least = f; best = e } })
      if (best) { w.r += clamp((best.r - u.r) * 0.8, -1.5, 1.5); w.d += clamp((best.d - u.d) * 0.1, -0.4, 0.4) }
      return
    }
    if (o.type === 'storm') return storm(u, o)
    if (o.type === 'harass') return harass(u, b)
    if (o.type === 'camp') { w.r = u.r; w.d = u.d; w.v = 0; w.a = b.face; return }
    if (o.type === 'post') { w.r = sr; w.d = sd; w.v = 0; w.a = F; return }
    // in the ranks: whoever is close enough is fought, without leaving the place by more than a step
    if (!K.horse || o.type === 'stand') { const f = seek(u, K.reach + 1.3); if (f) { const x = f.r - u.r, y = f.d - u.d, l = Math.hypot(x, y) || 1; w.a = Math.atan2(x, y); if (u.side === 'otto' && l > K.reach * 0.85) { w.r = u.r + x / l; w.d = u.d + y / l; w.v = K.walk } } }
    if (w.a === null && b.v < 0.4) w.a = b.face
  }
  const stop = (u, f) => { const x = f.r - u.r, y = f.d - u.d, l = Math.hypot(x, y) || 1; want.a = Math.atan2(x, y); if (l < u.K.reach * 0.8) { want.r = u.r; want.d = u.d; want.v = 0.4 } }
  function seek(u, far) { if (u.foe && u.foe.life > 0 && !u.foe.gone && Math.hypot(u.foe.r - u.r, u.foe.d - u.d) < far && u.dice * 9 + B.t * 1.1 % 1 < 9.5) return u.foe; let best = null, least = far; around(u.r, u.d, Math.min(far, 26), (e) => { if (!foes(u, e) || e.body.post) return; const l = Math.hypot(e.r - u.r, e.d - u.d); if (l < least) least = l, best = e }); return u.foe = best }
  // Up the slope of rubble and into the breach. Whoever finds no foe presses on behind the others
  function storm(u, o) {
    const w = want, K = u.K, f = seek(u, 3.4); w.free = true
    if (f) { w.r = f.r; w.d = f.d; w.v = K.walk * 1.25; stop(u, f); return }
    const door = clamp(u.r * 0.55 + o.lane * 0.4, -BREACH + 0.7, BREACH - 0.7), t = B.t - u.body.since
    if (t < u.rank * 0.16 + u.dice * 0.5) { w.r = u.r; w.d = u.d; w.v = 0; w.a = 0; return }
    if (u.d < -3) { w.r = lerp(u.r, door, clamp((u.d + 24) / 20) * 0.6); w.d = u.d + 3; w.v = K.run * u.pace } else { w.r = door; w.d = u.d < 3 ? u.d + 2 : u.d + 3; w.v = K.walk * 1.5; if (u.d > 3) w.r = u.r }
  }
  // Four riders gallop at the pikes, cut at whoever stands foremost, wheel and are gone; they breathe behind, and come again
  function harass(u, b) {
    const w = want; w.free = true
    b.go ??= { phase: 'rest', until: B.t + 0.4 + (b.troop * 1.55) % 3.6, side: 1 }; const g = b.go, home = [b.wing * (11 + b.troop * 4.2), -163.5]
    if (u.file === 0 || !b.men[0].life && u === b.men.find((m) => m.life > 0)) {
      if (g.phase === 'rest' && B.t > g.until) { let best = null, least = 40; for (const e of ours) if (e.side === 'relief' && e.life > 0) { const l = Math.abs(e.r - home[0]) * 1.5 + Math.abs(e.d - home[1]); if (l < least) least = l, best = e } if (best) { g.phase = 'in'; g.to = [best.r, best.d + 1.5]; g.side = R() < 0.5 ? -1 : 1; g.until = B.t + 4 } else g.until = B.t + 1 }
      else if (g.phase === 'in' && (u.d < g.to[1] + 0.5 || B.t > g.until)) { g.phase = 'cut'; g.until = B.t + 0.55 }
      else if (g.phase === 'cut' && B.t > g.until) { g.phase = 'out'; g.until = B.t + 3.4 }
      else if (g.phase === 'out' && (Math.abs(u.d - home[1]) < 1.6 || B.t > g.until)) { g.phase = 'rest'; g.until = B.t + 0.5 + 1.6 * R() }
    }
    const x = (u.file - 1.5) * 1.3
    if (g.phase === 'in') { w.r = g.to[0] + x; w.d = g.to[1]; w.v = 7.2 } else if (g.phase === 'cut') { w.r = g.to[0] + x + g.side * 2.4; w.d = g.to[1] + 0.3; w.v = 3.4 } else if (g.phase === 'out') { w.r = home[0] + x; w.d = home[1] + 1.5; w.v = 7.4 } else { w.r = home[0] + x; w.d = home[1]; w.v = 2.6; if (Math.hypot(w.r - u.r, w.d - u.d) < 1) w.a = F }
  }
  // Away. From the noise, out of the crowd, never against the wall: on the hill down and outwards, before the city to the side
  function bolt(u) {
    const w = want, K = u.K; w.free = true
    if (!u.side_) u.side_ = Math.abs(u.r) > 7 ? Math.sign(u.r) : R() < 0.5 ? -1 : 1
    let x = (u.tr || 0) * 1.0, y = (u.td || 0) * 1.0
    if (!u.hear && !B.charged) { x = u.side_ * 0.25; y = -1 } else
    if (u.d > -34) { x += u.side_ * 1.5; y = Math.min(y, u.d > -9 ? -0.25 : 0.15) } else { x += u.side_ * (K.horse ? 0.55 : 0.8); y += 0.25 }
    // the nearest rider at his heels counts more than the thunder as a whole
    let hr = 0, hd = 0; around(u.r, u.d, 5, (e) => { if (!foes(u, e)) return; const a = u.r - e.r, b = u.d - e.d, l = Math.hypot(a, b) || 1; if (l < 5) hr += a / l * (5 - l) / 5, hd += b / l * (5 - l) / 5 })
    x += hr * 1.2; y += hd * 0.7; if (Math.abs(x) > 0.05) u.side_ = lerp(u.side_, Math.sign(x), 0.05) || u.side_
    const l = Math.hypot(x, y) || 1; w.r = u.r + x / l * 4; w.d = u.d + y / l * 4; w.v = K.run * u.pace * clamp(0.55 + (B.t - u.since) * 0.6, 0.3, 1)
    if (Math.abs(u.r) > 96 && !u.gone) { u.gone = true; B.fled++ }
  }

  // ----- a step -----
  function move(u) {
    const K = u.K, w = want; mind(u); if (u.gone) return
    if (u.body.post) { u.a = near(u.a, F, 0.3); return }
    let x = w.r - u.r, y = w.d - u.d, l = Math.hypot(x, y), v = l < 0.05 ? 0 : Math.min(w.v, l * (K.horse ? 2.2 : 3.2)), lazy = !w.free && u.body.v < 0.1 && l < 0.22; if (lazy) v = 0
    const b = u.body, inRank = !w.free && b.v > 0.1; if (inRank) { const S = Math.sin(b.face), C = Math.cos(b.face); let cr = S * b.v + x * 1.5, cd = C * b.v + y * 1.5; const c = Math.hypot(cr, cd), top = Math.max(w.v, b.v * 1.18) * u.pace; v = Math.min(c, Math.min(top, K.run * 1.04)); x = cr; y = cd; l = c || 1 }
    const now = Math.hypot(u.vr, u.vd)
    if (K.horse) { // a horse goes where its head points: it wheels, it does not slide
      const to = v > 0.15 ? Math.atan2(x, y) : w.a ?? u.a, turn = now > 5 ? 2.5 : now > 1.5 ? 3.4 : 2.6, off = angle(u.a, to); u.a = near(u.a, to, turn * DT); const goal = v * (off > 1.6 ? 0.35 : off > 0.8 ? 0.65 : 1), s2 = now < goal ? Math.min(goal, now + (u.side === 'hussar' ? 4.4 : 5.2) * DT) : Math.max(goal, now - 9 * DT); u.vr = Math.sin(u.a) * s2; u.vd = Math.cos(u.a) * s2
    } else { const k = l > 0 ? v / l : 0, tr = x * k, td = y * k, most = 7 * DT; let ar = tr - u.vr, ad = td - u.vd; const a = Math.hypot(ar, ad); if (a > most) ar *= most / a, ad *= most / a; u.vr += ar; u.vd += ad; const s2 = Math.hypot(u.vr, u.vd); u.a = near(u.a, s2 > 0.55 && !(w.a !== null && s2 < 1.3) ? Math.atan2(u.vr, u.vd) : w.a ?? u.a, 5.5 * DT) }
    u.r += u.vr * DT; u.d += u.vd * DT
  }
  // Two men do not stand in one place; walls, tents and the city stop everybody
  function room(u) {
    around(u.r, u.d, 1.1, (e) => { if (e.id <= u.id || e.body.post || u.body.post) return; const x = e.r - u.r, y = e.d - u.d, need = (u.K.size + e.K.size) * (foes(u, e) ? 1 : u.state === 'flee' || e.state === 'flee' ? 0.86 : 0.92), l = Math.hypot(x, y); if (l >= need) return; const p = (need - l) * 0.5, a = l > 0.01 ? x / l : u.dice - 0.5, b = l > 0.01 ? y / l : 0.5, hu = u.K.horse ? 4 : 1, he = e.K.horse ? 4 : 1, sum = hu + he; u.r -= a * p * 2 * he / sum * 0.8; u.d -= b * p * 2 * he / sum * 0.8; e.r += a * p * 2 * hu / sum * 0.8; e.d += b * p * 2 * hu / sum * 0.8 })
  }
  function bounds(u) {
    if (u.body.post) return
    const inside = u.side === 'vienna' || u.d > WALL
    if (Math.abs(u.d - WALL) < 0.8 && !(B.breach && Math.abs(u.r) < BREACH - 0.3)) { if (B.breach && Math.abs(u.r) < BREACH + 0.8 && (u.state !== 'flee')) u.r -= Math.sign(u.r) * 0.2; else u.d = clamp(inside ? WALL + 0.8 : WALL - 0.8, u.d - 0.25, u.d + 0.25) }
    if (u.d > -108 && u.d < -84) for (const [r, d] of TENTS) { const x = u.r - r, y = u.d - d, l = Math.hypot(x, y); if (l < 1.7) { if (u.side === 'hussar' && Math.hypot(u.vr, u.vd) > 6) { const t = B.tents ??= {}; if (!t[r]) t[r] = say('tent', { at: [r, d] }) } else { const k = Math.min(0.2, 1.7 - l); u.r += x / (l || 1) * k; u.d += y / (l || 1) * k } } }
  }
  function strike(u) {
    const K = u.K; if (u.cd > 0) u.cd -= DT
    // the blow falls a moment after he has begun it
    if (u.blow && B.t >= u.blow.at + u.blow.delay) { const e = u.blow.to; if (e && e.life > 0 && (u.blow.shot || Math.hypot(e.r - u.r, e.d - u.d) < K.reach + 0.7)) { const hit = u.blow.shot ? u.blow.luck : K.hit * (u.kind === 'janrider' && u.nerve * 1.0 > u.fear && B.t < 112 && B.chargeAt < 96 ? 2.4 : 1) * (u.side === 'hussar' && Math.hypot(u.vr, u.vd) < 3.5 ? 0.6 : 1) * (1 + 0.3 * u.elite) * (1 - Math.min(0.93, (e.side === 'hussar' && Math.hypot(e.vr, e.vd) < 3.5 ? 0.45 : 1) * e.K.guard * (e.state === 'flee' ? 0 : 1 + 0.62 * e.elite) * 0.8)) * (u.side === 'otto' && e.elite ? lerp(0.62, 3.4, clamp((B.t - 128) / 55)) : 1) /* two minutes hand to hand, and the best arm grows heavy */ * (e.state === 'flee' ? 1.8 : 1); if (R() < hit) hurt(e, 1, u, u.blow.shot ? 'shot' : 'blow') } u.blow = null }
    const v = Math.hypot(u.vr, u.vd)
    // Riders at speed: whoever is before the lance goes down
    if (K.lance && v > 4.5) { const S = u.vr / v, C = u.vd / v; around(u.r + S * 0.8, u.d + C * 0.8, 1.9, (e) => { if (!foes(u, e) || e.life <= 0 || e.body.post) return; const x = e.r - u.r, y = e.d - u.d, f = x * S + y * C, q = Math.abs(x * C - y * S); if (f > -0.15 && f < K.reach && q < 0.62 && (u.rode || 0) < B.t) { u.rode = B.t + ((u.broken = u.broken || (u.thrusts = (u.thrusts || 0) + 1) > 2) ? 1.9 : 0.55); const force = u.broken ? 0.62 : 1; const steady = e.kind === 'pike' && e.state === 'rank' ? 0.5 : 0; if (R() < (e.K.horse ? 0.80 : 0.92) * K.lance * force * (B.t < 96 && e.state !== 'flee' ? 0.45 : 1) - steady) { die(e, u, 'ridden'); u.vr *= 0.965; u.vd *= 0.965 } else { hurt(e, 0.8, u, 'ridden'); u.vr *= 0.90; u.vd *= 0.90; if (e.state !== 'flee' && R() < 0.30 + (B.t < 96 ? 0.3 : 0)) hurt(u, 3, e, 'blow') } } }); return }
    if (u.cd > 0 || u.blow || u.state === 'flee' || u.state === 'waver') return
    let foe = null, least = K.reach + 0.25; around(u.r, u.d, K.reach + 0.3, (e) => { if (!foes(u, e) || e.body.post) return; const l = Math.hypot(e.r - u.r, e.d - u.d); if (l < least && angle(u.a, Math.atan2(e.r - u.r, e.d - u.d)) < 1.5) least = l, foe = e })
    if (foe) { u.blow = { at: B.t, delay: 0.35, to: foe }; u.cd = K.every * (0.8 + 0.5 * R()); return }
    if (!K.range) return
    // Muskets: one shot, then half a minute's work in seven seconds. Ranks take turns; on the wall each man for himself
    const far = u.body.reachFar || K.range; if (v > 0.6 && u.side !== 'otto') return
    if (u.body.id.startsWith('v-shot') && B.t < 41) return
    let best = null, lucky = 1e9; const S = Math.sin(u.body.post ? F : u.body.face), C = Math.cos(u.body.post ? F : u.body.face), pool = u.side === 'otto' ? ours : otto
    for (let i = 0; i < 26; i++) { const e = pool[(R() * pool.length) | 0]; if (e.life <= 0 || e.gone) continue; const x = e.r - u.r, y = e.d - u.d, l = Math.hypot(x, y); if (l > far || (x * S + y * C) / l < 0.62) continue; if (u.side === 'otto' && e.side === 'vienna' && !e.body.post && !B.breach) continue; const q = l * (0.7 + 0.6 * R()); if (q < lucky) lucky = q, best = e }
    if (!best) { u.cd = 0.4 + 0.5 * R(); return }
    if (!u.body.post && u.side !== 'otto' && u.rank > 1) { u.cd = 0.6; return }
    const l = Math.hypot(best.r - u.r, best.d - u.d); u.blow = { at: B.t, delay: 0.55, to: best, shot: true, luck: clamp(0.42 - l / far * 0.34, 0.05, 0.4) * (u.elite ? 1.4 : 1) * (u.side === 'otto' ? 0.35 : 1) * (best.body.post ? 0.12 : 1) }; u.cd = K.load * (0.85 + 0.4 * R()); u.shots = (u.shots || 0) + 1
  }
  // When a man falls, the one behind him steps up
  function close(b) { if (!b.men.length || b.camp || b.post) return; const F_ = b.files; for (let f = 0; f < F_; f++) { let k = 0; for (let j = 0; j < b.ranks; j++) { const u = b.men[j * F_ + f]; if (u && u.life > 0 && u.state !== 'flee') u.rank = lerp(u.rank, k, 0.35), k++ } } }

  // The storm on the breach: whenever too few are at it, the next body is sent in; a broken one gathers at the trenches and may be sent again
  const reserve = ['o-main2', 'o-main3', 'o-main5', 'o-main4', 'o-main6']
  function answer() {
    if (!B.charged || B.t > 98) return
    for (const b of bodies) if (b.wing && b.n && b.order.type !== 'melee') { const u = b.men.find((m) => m.life > 0); let close = 99; for (const h of bodies) if (h.banner !== undefined && h.n) { const m = h.men.find((x) => x.life > 0); close = Math.min(close, Math.hypot(m.r - u.r, m.d - u.d)) } if (close < 38) { b.order = { type: 'melee' }; b.since = B.t; if (!B.told) B.told = say('answer') } }
  }
  // The guns fire one after the other, a shot every 1.3 s, each gun every eighth second. They fall silent when their own men storm, or when nobody serves them any more
  const ORDER = [0, 5, 1, 4, 2, 3]
  function guns() {
    const k = Math.round((B.t - 1.306) / 1.304), at = +(1.306 + k * 1.304).toFixed(1)
    if (k < 0 || Math.abs(B.t - at) > 0.04 || B.t > 28.9) return
    const i = ORDER[k % 6], crew = B.bodies['o-gun' + GUNS[i][1]]
    if (crew.men.some((u) => u.life > 0 && u.state !== 'flee')) say('gun', { gun: i, from: [GUNS[i][0], GUNLINE], to: [GUNS[i][2] + (R() - 0.5) * 3, WALL, 1 + 1.6 * R()] })
  }
  function waves() {
    if (!B.breach || B.charged && B.t > B.chargeAt + 9) return
    let at = 0; for (const u of otto) if (u.life > 0 && !u.gone && !u.K.horse && u.d > -14 && u.state !== 'flee' && Math.abs(u.r) < 16) at++
    for (const b of bodies) if (b.order.type === 'storm' && B.t > b.since + 9) { let run = 0, live = 0; for (const u of b.men) if (u.life > 0) { live++; if (u.state === 'flee' || u.d < -33 && B.t > b.since + 14) run++ } if (live && run > live * 0.6) { b.r = clamp(b.r * 1.4, -20, 20); b.d = -37; b.face = 0; b.order = { type: 'hold' }; b.told = null; b.broke = 0; if (live > 24) reserve.push(b.id) } }
    if (at < (B.t < 125 ? 45 : 110) && B.t > (B.nextWave || 44) && reserve.length) { const b = B.bodies[reserve.shift()]; b.order = { type: 'storm', lane: clamp(b.r * 0.25, -3, 3) }; b.since = B.t; B.nextWave = B.t + (B.t < 125 ? 16 : 6); say('wave', { body: b.id, at }) }
  }
  let tick = 0
  // One step of the battle. It can also be taken in small slices, so that a page never has to wait for all of it at once
  B.step = () => { for (const _ of B.slices()); }
  B.slices = function* () {
    B.t = +((++tick) * DT).toFixed(1)
    for (const p of player ? plan : [...plan, ...attack]) if (!p.done && p.when()) p.done = true, p.do()
    if (tick % 5 === 1) listen()
    for (const b of bodies) lead(b)
    cast(); yield
    for (const u of all) { if (u.life > 0 && !u.gone) { u.pr = u.r; u.pd = u.d; if ((tick + u.id) % 5 === 0) feel(u); move(u) } if (u.id % 100 === 99) yield }
    cast(); yield
    for (const u of all) { u.r0 = u.r; u.d0 = u.d }
    for (const u of all) { if (u.life > 0 && !u.gone) room(u); if (u.id % 200 === 199) yield }
    for (const u of all) { const x = u.r - u.r0, y = u.d - u.d0, l = Math.hypot(x, y); if (l > 0.22) { u.r = u.r0 + x / l * 0.22; u.d = u.d0 + y / l * 0.22 } }
    for (const u of all) { if (u.life > 0 && !u.gone) { bounds(u); strike(u) } if (u.id % 200 === 199) yield }
    if (tick % 7 === 0) for (const b of bodies) close(b)
    guns(); if (tick % 10 === 0) { waves(); answer(); if (!B.result) judge() }
  }
  function judge() {
    let hold = 0, inCity = 0, foot = 0, run = 0
    for (const u of all) if (u.life > 0) { if (u.side === 'vienna' && !u.body.post) hold++; else if (u.side === 'otto' && !u.K.horse && !u.body.camp) { foot++; if (u.state === 'flee' || u.gone) run++; if (u.d > 7) inCity++ } }
    B.hold = hold; B.foot = foot; B.run = run
    if (hold < 14 || inCity > 25) B.result = say('lost').type
    else if (B.charged && B.t > 45 && foot - run < (player ? 110 : 60)) {
      B.result = say('saved').type
      // It is over. The banners gather before the breach, their leader foremost
      if (!player) { give('h-lead', { type: 'way', points: [[0, -7, 4.5]], face: 0 }); give('h-horn', { type: 'way', points: [[-1.9, -7.6, 4.5]], face: 0 }); for (let i = 0; i < 9; i++) give('h' + (i + 1), { type: 'way', points: [[(i - 4) * 11.6, -13 - Math.abs(i - 4) * 1.5, 4.5]], face: 0 }) }
    }
  }
  return B
}
root.Battle = { create, KINDS, GUNS, GUNLINE, TENTS, WALL, BREACH, DT }
})(typeof window !== 'undefined' ? window : globalThis)
