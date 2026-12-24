// Does every shot begin at the weapon, and does the weapon point along its first flight? Real fights by the rules, the shooters posed as the picture poses them, no browser, 20 s
// node tools/look/muzzle.mjs [KINDS] [--src DIR] [--fps 60] [--all 1] [--json FILE]        ends with an error when a limit is broken; edge.mjs runs it too
//   place: from the end of the weapon in the picture that first shows the shot to the start of the drawn flight, at most 6 cm
//   angle: between the weapon and the first flight, at most 6 degrees for nine shots of ten (a man who is jostled or whose mark jumps aside may
//          miss by more; shots at a foe who stands beside the muzzle, nearer than 1.2 m, are left out: no ball can fly along the barrel to him)
//   A sling, a hawk, a stone and the arm of an engine have a place but no direction. Older sources have no mzWay: there the start is that of the rules
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { lib, fight, arena } from '../battle/field.mjs'
const { hypot, sin, cos, atan2, acos, abs, max, min, exp, PI } = Math, deg = 180 / PI
const kindsOf = { foot: ['archer', 'longbow', 'yumi', 'yeoman', 'crossbow', 'arbalest', 'repeater', 'pavise', 'handgunner', 'slinger', 'falconer', 'skirmisher', 'javelineer'], mounted: ['horsebow', 'windbow', 'outrider', 'towerElephant', 'dragoon', 'conquistador'], engine: ['ballista', 'scorpion', 'mangonel', 'onager', 'trebuchet', 'bombard', 'organCart'], wall: ['archer', 'crossbow', 'swordsman', 'handgunner'] }
const home = { yumi: 'japan', repeater: 'jade', yeoman: 'vale', conquistador: 'spain', windbow: 'jade', falconer: 'dune', javelineer: 'rome', pavise: 'france' }
// What 05-view.js does with a man before and while it poses him (draw), in short
function pose(P, view, g, t, n) {
  const r = view.game, o = view.time, te = P.te
  let T = view.models.get(g.id)
  if (!T) T = P.ya(g.kind, r.teams[g.team].faction, P.Ui[0], 1, g.variant, 0, false, g.id), T.rotation.y = g.angle, view.models.set(g.id, T)
  T.visible = true
  const I = T.userData.motion ??= { tick: -1, previous: 0, locomotion: 0, aimYaw: 0 }, X = g.x - g.px, Z = g.z - g.pz, L = hypot(X, Z), siege = te[g.kind].role === 'Siege', horse = te[g.kind].mounted, U = g.action === 'walk' || g.action === 'carry', q = U ? min(1, L / 0.035) : 0
  T.position.set(g.px + X * t, (P.mxDeck(r.get(g.post)) || 0) + 0.024, g.pz + Z * t)
  const re = g.angle - T.rotation.y, C = atan2(sin(re), cos(re)), me = g.swing && !g.swing.spent, ne = n * (me ? 16 : siege ? 4.2 : horse ? 6.7 : 8.9)
  T.rotation.y += max(-ne, min(ne, C * (1 - exp(-n * (me ? 17 : siege ? 7.5 : horse ? 10.8 : 13.6))))), I.locomotion += (q - I.locomotion) * (1 - exp(-n * 16)), I.attack = g.swing ? max(0, min(1, (o - g.swing.at) * P.zi / g.swing.delay)) : null
  if (g.swing?.mobile && !g.swing.spent) { const e = r.get(g.swing.to); if (e) { const a = atan2(e.x - T.position.x, e.z - T.position.z) - T.rotation.y; I.aimYaw = max(-1.55, min(1.55, atan2(sin(a), cos(a)))) } } else g.swing?.mobile || (I.aimYaw = 0)
  I.guard = 0, I.hit = 0, I.climbing = false
  const crew = P.po(r, g) && !P.us(r, r.get(g.post)); crew !== !!T.userData.stoneCrew && (P.bf(T, crew), T.userData.stoneCrew = crew)
  P.mzAim?.(view, T, g, I), P.to(T, g.action, o + g.id * 1.6, g.walk - (U ? L * (1 - t) : 0), max(0, min(1, 1 - g.cd / te[g.kind].interval)), P.ps(g, r), P.Ko(g), 0, I, 1)
  return T
}
// The end of a weapon by its own shape, not by the game's word for it: [bone, point, axis]. A man of 178 units
const ends = (d, japan) => d.guard ? [21, [0, 15, 12]] : d.gun ? [21, [0, d.c.prop === 'dragoon' ? 55 : japan ? 89 : 83, 2.4], 1] : d.xbow ? [21, [0, 44, 1.6], 1] : d.bow ? [22, [0, 4.2, 0], 2] : d.hawk ? [22, [0, 10, 2]] : d.style === 'sling' ? [21, [0, -42, 0]] : d.style === 'throw' ? [10, [-32, 84.2, -1], 1, 21] : [10, [-32, 84.2, -1]]
const machine = { ballista: ['engine', [0, 3.6, 53], 0], scorpion: ['engine', [0, 3.6, 42.6], 0], bombard: ['engine', [0, 10.7, 42], 0.25], organCart: ['engine', [0, 6.4, 37.5], 0.17], mangonel: ['engine', [0, 8.6, -34]], onager: ['engine', [0, 11, -60]], trebuchet: ['basket', [0, -10.4, 0]] }
function weapon(P, T) {
  const d = P.l0.get(T), a = T.rotation.y, c = cos(a), s = sin(a), p = T.position
  if (d.engine) { const [part, q, up] = machine[d.c.kind], m = d[part]; m.updateWorldMatrix(true, false); const e = m.matrixWorld.elements, f = (v, w) => [0, 1, 2].map((i) => e[i] * v[0] + e[4 + i] * v[1] + e[8 + i] * v[2] + e[12 + i] * w); return { at: f(q, 1), to: up == null ? null : f([0, sin(up), cos(up)], 0) } }
  const [bone, q, axis, by = bone] = ends(d, d.c.faction === 'japan'), B = d.B, h = d.cm * d.big, w = h * d.wide, f = (b, v, k) => { const o = b * 12, x = (B[o] * v[0] + B[o + 1] * v[1] + B[o + 2] * v[2] + B[o + 3] * k) * w, z = (B[o + 8] * v[0] + B[o + 9] * v[1] + B[o + 10] * v[2] + B[o + 11] * k) * w; return [x * c + z * s, (B[o + 4] * v[0] + B[o + 5] * v[1] + B[o + 6] * v[2] + B[o + 7] * k) * h, z * c - x * s] }
  const at = f(bone, q, 1); return { at: [at[0] + p.x, at[1] + p.y, at[2] + p.z], to: axis ? f(by, [0, 1, 2].map((i) => +(i === axis)), 0) : null }
}
// Where the flight begins in the picture, and which way it goes first
function flight(P, view, e, T) {
  const r = view.game, S = P.Hu(r, e, r.get(e.to))
  if (P.mzWay) { const w = P.mzWay(view, e, S, T); return { at: [w.x, w.y, w.z], to: [S.tx - w.x + w.bx, S.ty - w.y + w.by, S.tz - w.z + w.bz], rise: w.by / 4 } }
  const x = S.tx - S.x, z = S.tz - S.z, L = hypot(x, z), k = max(0.09, min(1.42, L / 6)), arrow = !S.volley && !S.stone && (!S.big || S.flight === 'bolt') && S.flight !== 'sling'
  const up = arrow ? 4 * k * (S.flight === 'bolt' ? 0.46 : S.flight === 'dart' ? 0.9 : 1.12) : PI * (S.stone ? 0.88 : S.volley ? 0.15 : S.big ? 2.64 : 0.74)
  return { at: [S.x, S.high, S.z], to: [x, S.ty - S.high + up, z], rise: up / 4 }
}
const angle = (a, b) => acos(max(-1, min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / hypot(...a) / hypot(...b)))) * deg
export function muzzles({ src = 'src', fps = 60, kinds = null, all = 0 } = {}) {
  const P = lib(src), out = {}, bad = [], frames = max(1, Math.round(fps / 10))
  for (const place of Object.keys(kindsOf)) for (const kind of kindsOf[place]) {
    if (kinds && !kinds.includes(kind)) continue
    const rows = [], view = { models: new Map(), time: 0, ln: null, heightPx: 40 }, done = new WeakSet(), faction = home[kind] || 'france'
    // From the clock of the rules to the clock of the picture: after every step the picture shows the tenth of a second that follows it
    const show = (g, men) => {
      view.game = g, g.visible.fill(1) // (the player sees it all)
      for (let i = 0; i < frames; i++) {
        const t = (i + 0.5) / frames; view.time = g.time + t * 0.1
        for (const u of men) u.hp > 0 && pose(P, view, u, t, 0.1 / frames)
        for (const e of g.projectiles) {
          if (done.has(e)) continue; done.add(e)
          const u = g.get(e.from); if (!u || u.kind !== kind || !men.includes(u) || !view.models.has(u.id)) continue
          const w = weapon(P, view.models.get(u.id)), f = flight(P, view, e, P.tb(e, t)); rows.push([hypot(w.at[0] - f.at[0], w.at[1] - f.at[1], w.at[2] - f.at[2]) * 150, w.to && hypot(f.to[0], f.to[2]) > 0.8 /* nearer than that his foe stands beside the muzzle */ ? angle(w.to, f.to) : null, atan2(f.to[1], hypot(f.to[0], f.to[2])) * deg, f.rise])
        }
      }
    }
    if (place === 'wall' || place === 'engine') {
      // Men on their own tower, or two engines on the field, and before them foes who stand
      const g = arena(P, { faction, enemy: 'vale', tech: ['leather'] }), tower = g.buildings.find((b) => b.team === 1 && b.kind === 'tower'), men = [], wall = place === 'wall', foe = g.buildings.find((b) => b.team === 2 && b.kind === 'tower'), heavy = kind === 'trebuchet', side = foe && foe.z > g.height / 2 ? -1 : 1, at = wall ? tower : heavy ? { x: foe.x, z: foe.z + side * 9 } : g.spot, far = wall ? kind === 'swordsman' ? 1.6 : 5 : P.te[kind].range * 0.75
      for (let i = 0; i < (wall ? 4 : 2); i++) { const u = g.spawn(g.teams[1], kind, at.x + (wall ? 2 : i * 3 - 1.5), at.z + (wall ? 2 : 0)); if (!u) continue; men.push(u), wall ? P.Wf(g, tower, u, [tower.id]) : (u.angle = 0) }
      for (let i = 0; i < (heavy ? 0 : 6); i++) { const u = g.spawn(g.teams[2], 'swordsman', at.x - 3 + i, at.z + far); u && (u.hp = u.max = 1e5, u.order = 'hold') }
      g.refresh(), heavy && men.forEach((u) => g.command(u, 'attack', foe)) // (it throws at walls only)
      for (let i = 0; i < (wall ? 110 : 300); i++) g.step(), g.events.length = 0, show(g, men)
    } else fight(P, [[kind, 8]], [['swordsman', 5], ['knight', 3]], { seconds: 12, seed: 3, faction, enemy: 'vale', gap: 3, each: (g, A) => show(g, A) })
    const name = `${place} ${kind}`; if (!rows.length) { out[name] = null; bad.push(`${name}: no shot seen`); continue }
    const d = rows.map((r) => r[0]).sort((a, b) => a - b), a = rows.filter((r) => r[1] != null).map((r) => r[1]).sort((x, y) => x - y), up = rows.map((r) => r[2]).sort((x, y) => x - y), q = (l, k) => l[min(l.length - 1, l.length * k | 0)]
    out[name] = [rows.length, q(d, 0.5), d.at(-1), a.length ? q(a, 0.5) : null, a.length ? q(a, 0.9) : null, a.length ? a.at(-1) : null, q(up, 0.5)]
    d.at(-1) > 6 && bad.push(`${name}: the shot begins ${d.at(-1).toFixed(0)} cm from the weapon, limit 6`), a.length && q(a, 0.9) > 6 && bad.push(`${name}: the weapon points ${q(a, 0.9).toFixed(1)} degrees off the first flight, limit 6`)
  }
  return { out, bad }
}
export function tell(out) {
  const n = (v, w, k = 0) => (v == null ? '-' : v.toFixed(k)).padStart(w)
  console.log(`\nMUZZLES                    shots   start from the weapon, cm   weapon against first flight, degrees   flight rises at first\n${''.padEnd(33)}middle worst                middle  9 of 10  worst                degrees`)
  for (const [k, r] of Object.entries(out)) console.log(k.padEnd(26) + (r ? n(r[0], 6) + n(r[1], 7) + n(r[2], 6) + n(r[3], 22, 1) + n(r[4], 9, 1) + n(r[5], 7, 1) + n(r[6], 23) : '  no shot seen'))
}
if (import.meta.url === pathToFileURL(path.resolve(process.argv[1] || '')).href) {
  const words = [], o = {}; for (let a = process.argv.slice(2), i = 0; i < a.length; i++) if (a[i].startsWith('--')) o[a[i].slice(2)] = a[++i]; else words.push(a[i])
  const { out, bad } = muzzles({ src: o.src, fps: +o.fps || 60, kinds: words[0] && words[0] !== '-' ? words[0].split(',') : null }); tell(out), o.json && fs.writeFileSync(o.json, JSON.stringify(out))
  console.log(bad.length ? `\nBROKEN LIMITS: ${bad.length}\n  ` + bad.join('\n  ') : '\nNo limit broken.'), process.exitCode = bad.length ? 1 : 0
}
