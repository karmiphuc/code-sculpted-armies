import path from 'node:path'
import { openGame } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { candidate } from '../build.mjs'
import { cards, variations } from '../catalog.mjs'

export function calipers(archive) {
  const { X } = openGame(path.join(archive ? path.resolve(archive) : candidate, 'out/eras-src'))
  const obtain = X(`(home,kind,army,seed,clay)=>{
  Object.assign(studioCut,{on:true,portrait:true,effort:0,study:clay,uncover:true})
  rsLook='mix'
  rsRoleOf=()=>kind
  const s=home==='Service'
  const c=ya(s?'militia':kind,s?'vale':home.toLowerCase(),Ui[army-1],
    kind==='villager'?2:1,seed&3,0,kind==='villager',seed)
  const d=l0.get(c)
  const piece=d.pieces.find(q=>q.piece.key.startsWith('face/')).piece
  return studioLooseSkin(d,piece)
}`)
  return {
    X,
    head(name, clay = true) {
      const kind = name.replace(/2$/, '')
      const [home, , first, army] = cards.find((c) => c[4] === kind)
      const seed = kind === name ? first : variations[kind][0]
      return obtain(home, kind, army, seed, clay)
    },
  }
}
