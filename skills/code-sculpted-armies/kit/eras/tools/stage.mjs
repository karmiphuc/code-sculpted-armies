// Who stands where. A scene names a crew, `crew: ['rfMortar', side, ahead, turn]`, and the contract of the thing (eras/src/04zw0-contact.js) says the rest:
// its men with their roles and plans, and what stands beside it. Film and checks take the places from here, so they cannot drift apart.
// posts: what rfPosts() of the running program answers. A thing without a contract is refused, unless it still stands in rfOwed
import { fit } from '../../tools/look/gauge.mjs'
export const CM = 0.00655 // a man's centimetre in tiles
// The very man of the film: film.mjs gives knRig the man's number itself, the tools of the kit give it a number made from that one. Other number, other gait, kneel and gear:
// for half a day these tools looked at other men than the films showed, and the medic stood 116 cm from where he was measured. Who he is has been said before (rfCast, or man below)
export function dress(g, seed) {
  if (!g.sameMan) { g.sameMan = g.G.rig; g.X('globalThis.eraRig=(a,s)=>{const c=Object.assign(Object.create(Object.getPrototypeOf(l0.get(a).c)),l0.get(a).c,{faction:"vale"});knRig(a,c,s);return l0.get(a)}') }
  g.G.rig = (a) => (g.sameMan(a), g.X('eraRig')(a, +seed)); try { return fit(g, 'vale', 'militia', { seed: +seed }) } finally { g.G.rig = g.sameMan }
}
// The scene over other seconds than its own: span "8-40" (from-to) never makes it shorter. The film hands the checks the seconds it is asked for, or it would show what nobody has looked at
export function over(c, span) { if (!span) return c; const [a, b] = span.split('-').map(Number), from = Math.min(c.from || 0, a); return { ...c, from, secs: Math.max((c.from || 0) + c.secs, b) - from } }
// A scene played without a browser, by the very lines the film uses (eras/src/04zx-stage.js). more: other men. What comes back has the bodies too: fits[i] for skin()
export function played(g, c, { until, seen, more = 0 } = {}) {
  g.X('rfCurtain(),1'); c.js && g.X(`(()=>{${c.js};return 1})()`); g.X('rfCast')(c, more)
  const fits = c.men.map((_, i) => dress(g, g.X('rfNumber')(i + more))), S = g.X('rfStage')(c, fits.map((F) => F.d), { until, seen: seen && ((M, f) => seen(M, f, fits[M.i])) }); return { ...S, fits }
}
export function placed(c, posts) {
  const known = (n) => { if (!posts.things[n] && !posts.owed.includes(n)) throw Error(`${n} has no contract: write one with rfObject beside its builder (eras/src/04zw0-contact.js)`); return n }
  // A scene may have several crews (`crews`). They come first, in order; men and things of the scene itself count on after them, and what they say of each other by number (`ride.prop`, `ride.on`) counts from the first of their own
  const men = [], props = [], crews = c.crews || (c.crew ? [c.crew] : [])
  for (const crew of crews) {
    const base = men.length, gun = props.length, [thing, side, on, turn, team = 0] = crew, T = posts.things[known(thing)], a = turn * Math.PI / 180, s = Math.sin(a), k = Math.cos(a), at = ([x, z]) => [side + (x * k + z * s) * CM, on + (z * k - x * s) * CM]
    if (!T) throw Error(`${thing} has no contract, so it has no crew`)
    men.push(...Object.entries(T.stands).map(([n, S]) => [0, ...at(S.at), turn + S.faces, { role: S.role, plan: S.plan, post: `${thing}.${n}`, ...(S.be ? { be: S.be } : {}), ...(S.gives === 'fire' && S.far !== false ? { gun } : {}), ...(S.y ? { ride: { prop: gun, at: [S.at[0], S.y, S.at[1]], turn: S.faces * Math.PI / 180 } } : {}), ...(team ? { team } : {}) }]))
    const word = Object.values(T.stands).findIndex((S) => S.gives === 'fire') // whose word or hand fires it: it kicks and shuts at his seconds
    props.push([thing, side, on, turn, base + Math.max(0, word)], ...Object.values(T.beside).map((b) => [known(b.thing), ...at(b.at), turn + b.faces, base]))
  }
  const m0 = men.length, p0 = props.length, on = (m) => { const q = m[4], r = q?.ride; return !r || !crews.length ? m : [...m.slice(0, 4), { ...q, ride: { ...r, ...(r.prop != null ? { prop: r.prop + p0 } : {}), ...(r.on != null ? { on: r.on + m0 } : {}) } }] }
  men.push(...(c.men || []).map(on)), props.push(...(c.props || []))
  for (const p of props) known(p[0]); for (const m of men) m[4]?.cover && known(m[4].cover)
  return { ...c, men, props }
}
