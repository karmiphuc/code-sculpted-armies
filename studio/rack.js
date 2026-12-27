// Called by wrappers in the offline HTML, never by roster builds. Nested
// builders such as a breastplate inside a lorica form one wearable object.
function fieldRecord(p, label, turn, draw) {
  if (!p?.I || p.fieldRecording || p.far || p.mid || p.bold) return draw()
  const start = p.I.length
  p.fieldRecording = true
  try {
    return draw()
  } finally {
    p.fieldRecording = false
    if (p.I.length > start) (p.fieldCuts ??= []).push({ start, end: p.I.length, label, turn })
  }
}
// A mounted item is the very same mesh the soldier holds. The inspection
// stage only removes its rigid transform. Keep secondary bones (bending bow,
// magazine and stand) in their resting relationship to the primary bone.
const fieldRack = (() => {
  const names = {
    rifle: 'Carbine',
    leader: 'Carbine',
    radio: 'Carbine',
    gunner: 'Light MG',
    marksman: 'Long rifle',
    rocket: 'Carbine',
    champion: 'Greatsword',
    huscarl: 'Dane axe',
    swordsman: 'Katana',
    legionary: 'Gladius',
    ironmonk: 'Maul',
    falconer: 'Hawk',
    longbow: 'Longbow',
    archer: 'Bow',
    handgunner: 'Arquebus',
    halberdier: 'Halberd',
    berserker: 'Bearded axe',
    samurai: 'Naginata',
    pathfinder: 'Hand axe',
    villager: 'Field hoe',
  }
  const notes = {
    rifle: 'Plate carrier, bandolier, assault pack and canteen.',
    leader: 'A compact pack over the command vest, with a sidearm on the thigh.',
    radio: 'A tall aerial rises from the field radio. Follow the handset cord over the shoulder.',
    marksman: 'A short scrim hood leaves the rear webbing free. Folded legs run under the long rifle.',
    gunner: 'A long spare tube rides diagonally across the back. Look for the belt bag under the gun.',
    rocket: 'The launcher rides diagonally behind one shoulder. The carbine stays in hand.',
    huscarl: 'Round shield over a heavy mantle. The axe takes both hands.',
    champion: 'Sun device on cloth and shield, with a fur collar over the shoulder plates.',
    swordsman: 'A lacquered cuirass and skirt plates over cloth. The scabbard hangs at the hip.',
    legionary: 'Segmented iron above a skirt of leather strips. Turn to inspect the shield grip.',
    berserker: 'The long pelt parts around the belt. Two axes differ in length and balance.',
    longbow: 'An arrow sheaf crosses the back. Look for the buckler and sheathed sword at the belt.',
    archer: 'The hip quiver leaves the shoulders free. The curved dagger sits in the sash.',
    falconer: 'Turn to look along the gloved forearm at the hawk and its talons.',
    handgunner: 'Forked rest across the back. Powder charges hang from the diagonal belt.',
    halberdier: 'A bound sash crosses the fluted breastplate. The scabbard hangs at the hip.',
    ironmonk: 'One shoulder carries the mantle. The beads clear the haft of the maul.',
    samurai: 'The back banner rises above the laced plates. A pair of swords rides at the hip.',
    pathfinder: 'A rolled blanket, coiled rope and cooking pan ride on the stitched pack.',
    villager: 'Bound veil, laced bodice and work belt. The hoe sits across both palms.',
  }
  const backs = {
    huscarl: 'Mantle',
    champion: 'Cloak',
    samurai: 'Back banner',
    berserker: 'Pelt',
    longbow: 'Arrow sheaf',
    archer: 'Quiver',
    handgunner: 'Forked rest',
    pathfinder: 'Trail pack',
  }
  const shields = { huscarl: 'Round shield', legionary: 'Scutum', champion: 'Kite shield' }
  function list(d, kind) {
    const items = []
    function add(pattern, label, form, axis = 0) {
      const m = d.loose.find((m) => pattern.test(m.name))
      if (m && label) items.push({ key: m.name, label, form, axis })
    }
    const ranged = ['rifle', 'radio', 'gunner', 'leader', 'marksman', 'rocket', 'handgunner'].includes(kind)
    if (kind === 'rocket') add(/^arm2\/tube/, 'Launcher', 'long', 22)
    add(/^arm\//, names[kind], ranged ? 'long' : 'edge', 21)
    add(/^gun\//, names[kind], 'long', 21)
    add(/^bow\//, names[kind], 'bow', 22)
    add(/^falcon$/, 'Hawk', 'front')
    // The modern rig reserves a pistol mesh even for soldiers without
    // one on their kit. Match the same role list as the thigh holster.
    if (rsSide(kind)) add(/^arm2\/pistol/, 'Sidearm', 'short', 22)
    add(/^axe2\//, 'Offhand axe', 'edge', 22)
    add(/^shield\//, shields[kind], 'front')
    add(/^arrow\//, 'Arrow', 'arrow')
    add(/^gear\/nade/, 'Grenade', 'round')
    add(/^back\//, backs[kind], 'back')
    add(/^(?:head|whead)\//, 'Headgear', 'front')
    const service = ['rifle', 'leader', 'marksman', 'gunner', 'rocket', 'radio'].includes(kind)
    for (const mesh of d.loose) {
      if (!/^(body|worker)\//.test(mesh.name)) continue
      for (const span of mesh.knSrc.userData.fieldCuts ?? []) {
        if (span.label === 'Belt' && service) continue
        if (items.some((q) => q.label === span.label)) continue
        const label = span.label === 'Belt kit' && kind === 'berserker' ? 'Drinking horn' : span.label
        items.push({ key: mesh.name, label, form: span.turn, axis: 0, span })
      }
    }
    if (!items.length) throw Error('No equipment for ' + kind)
    return items
  }
  function mount(d, item, roll) {
    const { key, form, axis } = item
    const mesh = d.loose.find((m) => m.name === key)
    if (!mesh) throw Error('Missing equipment ' + key)
    const skinned = mesh.visible && (form === 'bow' || (axis === 21 && /^arm\/(rifle|marksman|light)/.test(key)))
    for (const m of d.loose) m.visible = m === mesh
    let src = (skinned ? mesh.geometry : mesh.knSrc).attributes
    if (item.span) {
      // Crop the clone before camera fitting. No invisible torso vertices
      // can inflate its bounds and no inspection writes touch the source.
      const g = mesh.geometry,
        { start, end } = item.span
      const indices = g.index.array.slice(start, end)
      let lo = Infinity,
        hi = -Infinity
      for (const j of indices) {
        lo = Math.min(lo, j)
        hi = Math.max(hi, j)
      }
      if (!Number.isFinite(lo) || hi >= src.position.count) throw Error('Invalid wearable ' + item.label)
      for (const [id, attr] of Object.entries(g.attributes)) {
        const a = id === 'extra' ? attr : src[id],
          s = a.itemSize
        g.setAttribute(id, new un(a.array.slice(s * lo, s * (hi + 1)), s, a.normalized))
      }
      g.setIndex(
        new un(
          indices.map((j) => j - lo),
          1,
        ),
      )
      src = g.attributes
    }
    const dst = mesh.geometry.attributes
    const B = d.B,
      at = axis * 12
    const onSide = ['edge', 'long', 'short', 'bow', 'arrow'].includes(form)
    const angle = onSide ? roll : 0,
      c = Math.cos(angle),
      s = Math.sin(angle)
    for (const prop of ['position', 'normal']) {
      const a = src[prop].array,
        b = dst[prop].array,
        step = src[prop].itemSize
      const point = prop === 'position'
      for (let i = 0; i < a.length; i += step) {
        let x = a[i],
          y = a[i + 1],
          z = a[i + 2]
        if (skinned) {
          if (point) {
            x -= B[at + 3]
            y -= B[at + 7]
            z -= B[at + 11]
          }
          ;[x, y, z] = [0, 1, 2].map((j) => x * B[at + j] + y * B[at + j + 4] + z * B[at + j + 8])
        }
        if (form === 'arrow') [x, y, z] = [z, y, -x]
        else if (form === 'back') [x, y, z] = [-x, y, -z]
        else if (form === 'left') [x, y, z] = [z, y, -x]
        else if (form === 'right') [x, y, z] = [-z, y, x]
        else if (form === 'round') [x, y, z] = [x, z, -y]
        else if (onSide) [x, y, z] = form === 'edge' ? [y, -z, -x] : [y, z, x]
        const write = point ? (q) => q : (q) => Math.max(-127, Math.min(127, Math.round(q)))
        b[i] = write(x * c - y * s)
        b[i + 1] = write(x * s + y * c)
        b[i + 2] = write(z)
      }
      dst[prop].needsUpdate = true
    }
    mesh.geometry.boundingBox = mesh.geometry.boundingSphere = null
  }
  return { list, mount, notes }
})()
