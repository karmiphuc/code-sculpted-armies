// Who stands where. A scene names a crew, `crew: ['rfMortar', side, ahead, turn]`, and the contract of the thing (eras/src/04zw0-contact.js) says the rest:
// its men with their roles and plans, and what stands beside it. Film and checks take the places from here, so they cannot drift apart.
// posts: what rfPosts() of the running program answers. A thing without a contract is refused, unless it still stands in rfOwed
export const CM = 0.00655 // a man's centimetre in tiles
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
  return { ...c, men, props: props.length ? props : c.props }
}
