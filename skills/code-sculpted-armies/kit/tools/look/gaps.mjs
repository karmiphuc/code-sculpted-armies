// Two faults that only show in a battle, without a screen: node tools/look/gaps.mjs [SRC] [against=OLDSRC]
// 1. A man's iron rests on a foe; then nobody draws him for three seconds, and when he is seen again he strikes a house, has no mark, or the foe stands farther off. No pose may throw or hold a number that is none.
// 2. A foe walks up to a pikeman: between two blows the pike may not jump more than 75 cm from one pose to the next.
// Ends with an error when a limit is broken. This kit breaks both (docs/MOTION.md, section 5): with against=OLDSRC only what is worse than there counts (the numbers, not which men).
import { openGame } from './gauge.mjs'
const words = process.argv.slice(2), old = words.find((a) => a.startsWith('against='))?.slice(8), src = words.find((a) => !a.includes('=')) || 'src'
const look = (src) => { const X = openGame(src).X
return X(`(() => { let men = 0, bad = 0, first = ''; const dt = 1 / 60
  const man = (realm, kind, seed, id) => { const actor = ya(kind, realm, Ui[0], 1, seed & 3, 0, false, seed), d = l0.get(actor); !d.known && !d.spec && knKnow(d); const m = { actor, d, g: { id, swing: null, recoil: 0, team: 1 }, f: { attack: null, locomotion: 0, hit: 0, guard: 0, aimYaw: 0, climbing: false } }; actor.userData.motion = m.f; return m }
  const put = (m, z, a) => { m.actor.position.set(0, 0, z * m.d.cm * m.d.big * m.d.wide); m.actor.rotation.y = a; m.d.cosA = Math.cos(a), m.d.sinA = Math.sin(a) }
  const pose = (m, t, b, s = 0) => { knNow.value = t; m.f.attack = b; knFeels(m.d, m.g, m.actor); knMove(m.d, 'attack', t, 0, s, false, false, 0, m.f); const B = m.d.B; if (B) for (let i = 0; i < B.length; i++) if (!Number.isFinite(B[i])) throw Error('a number that is none') }
  for (const [realm, kind, far] of [['vale', 'halberdier', 150], ['vale', 'billman', 150], ['japan', 'samurai', 150], ['vale', 'axeman', 110], ['vale', 'manatarms', 110], ['vale', 'mauler', 120], ['vale', 'pikeman', 130], ['jade', 'spearman', 130], ['fjord', 'huscarl', 120], ['vale', 'raider', 100]])
    for (let seed = 1; seed <= 9; seed++) for (const then of ['house', 'gone', 'far']) {
      const A = man(realm, kind, seed, 10), F = man('france', 'swordsman', 5, 11), D = A.d, L = ja(kind) / zi; put(A, 0, 0), put(F, far, Math.PI); let t = 20, b = 0, z = far
      const at = () => { if (D.long) D.mark = D.foe = z, D.stop = 1, D.markOf = 11, D.tail = 999 }
      try {
        for (let i = 0; i < 60; i++) t += dt, at(), pose(A, t, null), pose(F, t, null)
        A.g.swing = { at: t, to: 11, spent: false, delay: L * zi }; while (b < 0.42) t += dt, b = (t - A.g.swing.at) / L, A.g.swing.spent = b >= zi, at(), pose(A, t, Math.min(0.999, b)), pose(F, t, null)
        men++; t += 3; if (then === 'far') z = far + 90, put(F, z, Math.PI), pose(F, t, null)
        A.g.swing = { at: t - L * 0.3, to: then === 'far' ? 11 : then === 'house' ? 500 : null, spent: false, delay: L * zi }; for (b = 0; b < 0.98; t += dt) b = (t - A.g.swing.at) / L, A.g.swing.spent = b >= zi, at(), pose(A, t, Math.min(0.999, b)), then === 'far' && pose(F, t, null)
        A.g.swing = null; for (let i = 0; i < 30; i++) t += dt, pose(A, t, null)
      } catch (error) { bad++; first ||= realm + ' ' + kind + ' ' + seed + ' (' + then + ') at ' + b.toFixed(2) + ': ' + error.message }
    }
  let leap = 0, where = ''
  for (const speed of [60, 130, 300]) for (let seed = 1; seed <= 6; seed++) {
    const A = man('vale', 'pikeman', seed, 10), F = man('france', 'swordsman', 5, 11), D = A.d, G = A.g, T = te.pikeman.interval, L = ja('pikeman') / zi, reach = (te.pikeman.range + 0.6) / D.cm; let far = 2.6 / D.cm, t = 20, tick = seed * 3, was = null; put(A, 0, 0)
    const one = (b, s) => { t += dt, tick++, far = Math.max(80, far - speed * dt), put(F, far, Math.PI), pose(F, t, null); if (tick % 10 === 0) D.mark = far < 1.9 / D.cm ? far : 0, D.markX = 0, D.markOf = D.mark ? 11 : 0, D.tail = 9 / D.cm
      const u = Math.min(1, dt * (D.mark ? 13 : 5)); D.stop = (D.stop || 0) + ((D.mark ? 1 : 0) - (D.stop || 0)) * u; if (D.fight?.arm) D.close = (D.close || 0) + knClamp((D.mark > 0 && D.mark < D.fight.arm + (D.close > 0.5 ? 12 : 0) ? 1 : 0) - (D.close || 0), -dt * 2.6, dt * 2.6)
      if (D.mark) D.stop < 0.05 || !D.foe ? (D.foe = D.mark, D.foeX = 0) : D.foe += (D.mark - D.foe) * u
      pose(A, t, b >= 0 ? Math.min(0.999, b) : null, b < 0 ? s : 0); const h = [D.B[255], D.B[259], D.B[263]], way = was ? Math.hypot(h[0] - was[0], h[1] - was[1], h[2] - was[2]) * 175 / 178 : 0; if (b < 0 && way > leap) leap = way, where = speed + ' cm/s, man ' + seed + ', foe at ' + Math.round(far); was = h }
    for (let i = 0; i < 60; i++) one(-1, 1)
    for (let n = 0; n < 6; n++) { for (let i = 0; far > reach && i < 360; i++) one(-1, 1); G.swing = { at: t, to: 11, spent: false, delay: L * zi }; for (let u = 0; u < L; u += dt) one(u / L, 0); G.swing = null; for (let u = L; u < T; u += dt) one(-1, u / T) }
  }
  return { men, bad, first, leap, where } })()`) }
const { men, bad, first, leap, where } = look(src), was = old ? look(old) : { bad: 0, leap: 74.5 }, throws = bad > was.bad, jumps = leap > was.leap + 0.5
const than = (n) => old ? ` (${old}: ${n})` : ''
console.log(throws ? 'FAIL' : 'ok  ', men, 'men came back in the middle of a blow,', bad, 'threw' + than(was.bad), first)
console.log(jumps ? 'FAIL' : 'ok  ', 'a foe walks up to a pikeman: the pike moves at most', Math.round(leap), 'cm from one pose to the next' + than(Math.round(was.leap)), where)
process.exit(throws || men < 200 || jumps ? 1 : 0)
