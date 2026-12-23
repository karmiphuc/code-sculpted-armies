// What happens inside the page while the benchmark takes its pictures.
// These functions run in the kit's own scope, so they use its names:
//   lab    the running app            C      the middle of the scene
//   Me     all kinds of building      Ht     all realms with their rosters
//   Zl     makes a building's model   twKeep, twNearly   its near shape
//   qtFlag the companies' standards   gwRole the role of a kind

export function rosters() {
  const fighters = ([realm, { roster }]) => [realm, [...roster].filter((kind) => gwRole(kind) !== 'siege')]
  return Object.fromEntries(Object.entries(Ht).map(fighters))
}

export function buildings() {
  return Object.keys(Me).filter((kind) => !Me[kind].wk && !Me[kind].lcModel)
}

export function look({ span, up }) {
  const view = lab.view.view
  const back = up / Math.tan(0.765)
  view.x = C.x - Math.sin(0.53) * back
  view.z = C.z - Math.cos(0.53) * back
  view.span = span
  view.pitch = 0.765
  lab.view.syncCamera()
}

// Company flags belong to armies. In a line-up they only hide the men, and flags of the last line would still stand there.
export function flags(shown) {
  lab.game.fallen.length = 0
  qtFlag.men.clear()
  qtFlag.down.length = 0
  qtFlag.at = shown ? -1e9 : 1e9
}

// The number of the next man or building. Faces, dress and weather come from it.
export function nextNumber(id) {
  lab.game.id = id
}

export function buildTown({ team }) {
  const wanted =
    'hall house house mill farm market barracks range stable smith abbey tower keep workshop camp mine'.split(' ')
  const game = lab.game
  const owner = game.teams[team]
  const cos = Math.cos(lab.view.view.angle)
  const sin = Math.sin(lab.view.view.angle)
  const missing = []
  let right = -13
  let down = -7
  owner.age = 4
  for (const kind of wanted) {
    if (!Me[kind]) continue
    const wide = Me[kind].size * 1.12 + 0.6
    if (right + wide > 14) {
      right = -13
      down += 6.4
    }
    const middle = right + wide / 2
    right += wide
    try {
      const x = Math.round(C.x + middle * cos + down * sin)
      const z = Math.round(C.z - middle * sin + down * cos)
      game.structure(owner, kind, x, z, 0, true).age = 4
    } catch (e) {
      missing.push(`${kind}: ${e.message}`)
    }
  }
  game.visible.fill(1)
  game.explored.fill(1)
  return missing
}

// One building four times, each time turned by a quarter
export function buildFour({ team, kind }) {
  const game = lab.game
  const owner = game.teams[team]
  const cos = Math.cos(lab.view.view.angle)
  const sin = Math.sin(lab.view.view.angle)
  const step = (Me[kind].size + 1.6) * 1.25
  owner.age = 4
  for (let turn = 0; turn < 4; turn++) {
    const right = ((turn % 2) - 0.5) * step
    const down = ((turn >> 1) - 0.5) * step + 1.7 // the roofs stand up, so the middle of the picture is higher
    const x = Math.round(C.x + right * cos + down * sin)
    const z = Math.round(C.z - right * sin + down * cos)
    game.structure(owner, kind, x, z, turn, true).age = 4
  }
  game.visible.fill(1)
  game.explored.fill(1)
}

// Triangles at age 4, far and near. Houses are the mean of their three sorts, the rest the mean of all other buildings.
export function buildingTriangles(realm) {
  const count = (kind, sort) => {
    let far = 0
    let near = 0
    Zl(kind, realm, 4, '#326ee4', 0, sort).traverse((part) => {
      if (part.geometry?.index) far += part.geometry.index.count / 3
      const shape = part.userData?.tw && twKeep.get(part.userData.tw)
      if (!shape || part.userData.part) return
      twNearly(shape)
      for (const g of shape.near.geo) near += g.index.count / 3
    })
    return { far, near }
  }
  const mean = (counts, key) => Math.round(counts.reduce((sum, c) => sum + c[key], 0) / counts.length)
  const houses = [0, 1, 2].map((sort) => count('house', sort))
  const others = Object.keys(Me)
    .filter((kind) => !Me[kind].wk && !Me[kind].lcModel && kind !== 'house')
    .map((kind) => {
      try {
        return count(kind, 0)
      } catch {
        return { far: 0, near: 0 }
      }
    })
  return {
    houseFar: mean(houses, 'far'),
    houseNear: mean(houses, 'near'),
    otherFar: mean(others, 'far'),
    otherNear: mean(others, 'near'),
  }
}

// Runs in the page, not in the kit: compares a picture with one in which every man is painted flat magenta
export async function measureMen([picture, mask]) {
  const pixels = async (url) => {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = new OffscreenCanvas(image.width, image.height).getContext('2d')
    canvas.drawImage(image, 0, 0)
    return canvas.getImageData(0, 0, image.width, image.height).data
  }
  const lit = await pixels(picture)
  const men = await pixels(mask)
  let points = 0
  let sum = 0
  let dark = 0
  let pale = 0
  for (let i = 0; i < lit.length; i += 4) {
    const isMan = men[i] > 200 && men[i + 1] < 110 && men[i + 2] > 200
    if (!isMan) continue
    const light = lit[i] * 0.2126 + lit[i + 1] * 0.7152 + lit[i + 2] * 0.0722
    points++
    sum += light
    if (light < 26) dark++
    if (light > 235) pale++
  }
  return { points, brightness: sum / points, nearBlack: dark / points, pale: pale / points }
}
