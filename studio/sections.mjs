// A pack, a cuirass or a bracer can be part of a larger skinned mesh.
// Record the exact triangle runs emitted by those existing builders, in
// both editions. This instrumentation belongs only to the local viewer.
const cuts = [
  ['rsPack', 'Field pack', 'back'],
  ['rsSet', 'Radio set', 'back'],
  ['rsCarrier', 'Plate carrier'],
  ['rsBarrelBag', 'Barrel bag', 'back'],
  ['rsCape', 'Scrim cape', 'back'],
  ['rsBelt', 'Ammunition belt'],
  ['rsHolster', 'Holster', 'left'],
  ['rsBandolier', 'Bandolier'],
  ['rsShovel', 'Entrenching tool', 'back'],
  ['rsBed', 'Bedroll', 'back'],
  ['knLorica', 'Segmented armour'],
  ['knCuirass', 'Cuirass'],
  ['knArmour', 'Arm harness', 'left'],
  ['knPauldron', 'Shoulder plates', 'left'],
  ['knGreaves', 'Leg harness', 'left'],
  ['knScabbard', 'Scabbard', 'right'],
  ['knDagger', 'Belt knife', 'left'],
  ['knSwords', 'Hip swords', 'right'],
  ['knDaisho', 'Paired swords', 'right'],
  ['knKitbag', 'Belt kit', 'left'],
  ['knHawkGlove', 'Gauntlet cuff', 'right'],
  ['jambiya', 'Curved dagger'],
  ['knEastBeads', 'Prayer beads'],
  ['knCharges', 'Powder flasks'],
  ['knBracer', 'Bracer', 'right'],
  ['knBelt', 'Belt'],
  ['knGorget', 'Gorget'],
  ['knSash', 'Sash'],
  ['knApronLong', 'Apron'],
  ['cuirass', 'Chest armour'],
  ['board', 'Shoulder board', 'left'],
  ['skirt', 'Skirt plates'],
]
export function instrument(source, once) {
  for (const [name, title, turn = 'front'] of cuts) {
    const anchor = 'function ' + name + '(p'
    // Realm-local builders (board and skirt in particular) have namesakes.
    // Identify the definition by its unique first line rather than import order.
    let lines = source.split('\n').filter((line) => line.trimStart().startsWith(anchor))
    if (['cuirass', 'board', 'skirt'].includes(name)) lines = lines.filter((l) => l.includes('lace = "plain"'))
    if (lines.length !== 1) throw Error('Inspect builder ' + name + ' matched ' + lines.length + ' definitions')
    const original = lines[0]
    const start = original.indexOf('function ')
    const call =
      'fieldRecord(p,' +
      JSON.stringify(title) +
      ',' +
      JSON.stringify(turn) +
      ',()=>fieldOriginal_' +
      name +
      '(p,...args))'
    const wrapper = original.slice(0, start) + 'function ' + name + '(p,...args){return ' + call + ';}'
    source = once(source, original, wrapper + '\n' + original.replace(anchor, 'function fieldOriginal_' + name + '(p'))
  }
  for (const [fn, title, turn] of [
    ['buckler', 'Buckler', 'right'],
    ['purse', 'Purse', 'right'],
    ['spaulder', 'Spaulder', 'left'],
  ]) {
    const rows = source
      .split('\n')
      .filter((l) => l.startsWith('      ' + fn + '(p, ') && (fn !== 'buckler' || l.includes('T.hip(')))
    if (rows.length !== 1) throw Error('Expected one definition of ' + fn)
    const row = rows[0],
      start = source.indexOf(row),
      block = row.endsWith('},') ? row : source.slice(start, source.indexOf('\n      },', start) + 9)
    const point = block.indexOf(') {') + 3
    if (point === 2 || !block.trimEnd().endsWith('},')) throw Error('Missing end of ' + fn)
    source = once(
      source,
      block,
      block.slice(0, point) +
        'return fieldRecord(p,"' +
        title +
        '","' +
        turn +
        '",()=>{' +
        block.slice(point, block.lastIndexOf('}')) +
        '});},',
    )
  }
  const done = 'g.userData.piece = piece.key;'
  return once(source, done, done + ' if(p.fieldCuts)g.userData.fieldCuts=p.fieldCuts;')
}
