// Keep reusable palette pieces pure. In knLoosen only, a character gets a
// fresh face in the same bind space as the kit's cached low-detail head.
// The ordinary level-2 cut and the portrait use one set of landmarks.
function studioPlate(d) {
  const kind = d.role || d.c.kind
  if (kind === 'villager' && !d.c.female) return null
  const realm = d.role ? 'service' : d.c.faction
  return studioCasting[realm + '/' + kind]?.[d.studioSeed]
}
function studioLooseSkin(d, piece) {
  const kind = d.role || d.c.kind
  const realm = d.role ? 'service' : d.c.faction
  const home = realm[0].toUpperCase() + realm.slice(1)
  const seed = d.studioSeed
  const sitter = [...(home + '/' + kind)].reduce(
    (id, c) => (Math.imul(id, 31) + c.charCodeAt(0)) >>> 0,
    Math.imul(seed, 104729),
  )
  const plate = studioPlate(d)
  const character = plate === kind ? kind : null
  // Use a local cut cache. Mutating piece.cut[2] here would cause the next
  // wearer of this swatch to inherit whoever sat for inspection first.
  const own = {
    key: piece.key + '/sitter/' + sitter,
    body: piece.body,
    build(p) {
      p.studioFace = { sitter, character, plate }
      return piece.build(p)
    },
  }
  return knCut(own, 2)
}

// The stock tunic, hands and legs can all share a buffer. Work on the
// already cloned loose mesh so two wearers can use one swatch at once.
// Hand-painted joints, nails, old wounds and arm dirt are multipliers in
// linear light. The pen stores those colours as sqrt(linear / 1.6).
function studioMatchSkin(d, mesh) {
  if (studioCut.study || !/^(body|bare|worker)\//.test(mesh.name)) return
  const D = studioReadings[studioPlate(d)]
  if (!D) return
  const arms = /^bare\/arms(\d+)$/.exec(mesh.name)
  const hex = arms ? rsSkins[+arms[1]] : knBooks[d.c.faction]?.people.skin
  if (!hex) return
  const old = knCol(hex)
  const tone = knCol(D.paint[0]).map((v, i) => v * Math.exp(0.0024 * D.glaze[15][i]))
  const ratio = tone.map((v, j) => Math.sqrt(v / old[j]))
  const { skin, color, position } = mesh.knSrc.attributes
  const K = skin.array,
    C = color.array,
    P = position.array
  const dest = mesh.geometry.attributes.color
  let dirty = false
  for (let k = 0, v = 0; k < K.length; k += 4, v += 3) {
    // Dyed pigment uses the same material number as exposed skin.
    if (K[k + 3] % 32 !== knMat.skin || C[k + 3]) continue
    const hand = K[k] === knB.handL || K[k] === knB.handR
    const flush = hand ? knStep(94, 84, P[v + 1]) : 0
    for (let j = 0; j < 3; j++) {
      const warmth = j === 0 ? 1 + 0.021 * flush : 1 - 0.016 * flush
      dest.array[k + j] = Math.min(255, Math.round(C[k + j] * ratio[j] * warmth))
    }
    dirty = true
  }
  if (dirty) dest.needsUpdate = true
}
