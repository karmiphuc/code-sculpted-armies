// Who stands where. A scene names a crew, `crew: ['rfMortar', side, ahead, turn]`, and the contract of the thing (eras/src/04zw0-contact.js) says the rest:
// its men with their roles and plans, and what stands beside it. Film and checks take the places from here, so they cannot drift apart.
// posts: what rfPosts() of the running program answers. A thing without a contract is refused, unless it still stands in rfOwed
export const CM = 0.00655 // a man's centimetre in tiles
export function placed(c, posts) {
  const known = (n) => { if (!posts.things[n] && !posts.owed.includes(n)) throw Error(`${n} has no contract: write one with rfObject beside its builder (eras/src/04zw0-contact.js)`); return n }
  const men = [...(c.men || [])], props = [...(c.props || [])]
  if (c.crew) {
    const [thing, side, on, turn] = c.crew, T = posts.things[known(thing)], a = turn * Math.PI / 180, s = Math.sin(a), k = Math.cos(a), at = ([x, z]) => [side + (x * k + z * s) * CM, on + (z * k - x * s) * CM]
    if (!T) throw Error(`${thing} has no contract, so it has no crew`)
    men.unshift(...Object.entries(T.stands).map(([n, S]) => [0, ...at(S.at), turn + S.faces, { role: S.role, plan: S.plan, post: `${thing}.${n}`, ...(S.be ? { be: S.be } : {}), ...(S.gives === 'fire' && S.far !== false ? { gun: 0 } : {}) }]))
    const word = Object.values(T.stands).findIndex((S) => S.gives === 'fire') // whose word or hand fires it: it kicks and shuts at his seconds
    props.unshift([thing, side, on, turn, Math.max(0, word)], ...Object.values(T.beside).map((b) => [known(b.thing), ...at(b.at), turn + b.faces, 0]))
  }
  for (const p of props) known(p[0]); for (const m of men) m[4]?.cover && known(m[4].cover)
  return { ...c, men, props: props.length ? props : c.props }
}
