// Verify the two actual meshes selected in the offline fieldbook. Wearable
// sections are rebased for close inspection. Their index stream must still
// equal the selected part of the original, down to the last triangle.
import assert from 'node:assert/strict'
import { inspect } from '../render.mjs'
import { cards } from '../catalog.mjs'

const contents = {
  rifle: 'Carbine,Grenade,Headgear,Plate carrier,Bandolier,Field pack',
  huscarl: 'Dane axe,Round shield,Mantle,Headgear,Belt,Scabbard',
  swordsman: 'Katana,Headgear,Chest armour,Skirt plates,Hip swords',
  legionary: 'Gladius,Scutum,Headgear,Segmented armour,Belt,Scabbard,Belt kit',
  leader: 'Carbine,Sidearm,Grenade,Headgear,Holster,Plate carrier,Field pack',
  radio: 'Carbine,Grenade,Headgear,Plate carrier,Radio set',
  marksman: 'Long rifle,Sidearm,Headgear,Holster,Plate carrier,Scrim cape',
  gunner: 'Light MG,Grenade,Headgear,Plate carrier,Ammunition belt,Barrel bag,Field pack',
  rocket: 'Launcher,Carbine,Grenade,Headgear,Plate carrier',
  longbow: 'Longbow,Arrow,Arrow sheaf,Headgear,Belt,Bracer,Scabbard,Buckler',
  ironmonk: 'Maul,Headgear,Prayer beads',
  falconer: 'Hawk,Headgear,Gauntlet cuff,Curved dagger',
  halberdier: 'Halberd,Headgear,Cuirass,Leg harness,Arm harness,Spaulder,Gorget,Belt,Sash,Scabbard',
  handgunner: 'Arquebus,Forked rest,Headgear,Powder flasks',
  berserker: 'Bearded axe,Offhand axe,Pelt,Headgear,Belt,Drinking horn',
  samurai: 'Naginata,Back banner,Headgear,Chest armour,Skirt plates,Shoulder board,Hip swords',
  pathfinder: 'Hand axe,Trail pack,Headgear',
  champion: 'Greatsword,Kite shield,Cloak,Headgear,Arm harness,Leg harness,Gorget,Belt,Scabbard',
  archer: 'Bow,Arrow,Quiver,Headgear,Bracer,Curved dagger',
  villager: 'Field hoe,Headgear,Apron,Purse',
}
assert.deepEqual(Object.keys(contents).sort(), cards.map((c) => c[4]).sort())

await inspect(
  async ({ page }) => {
    const press = (key) => page.keyboard.press(key)
    const selected = async (label) => {
      assert.equal(await page.locator('#itemName').textContent(), label)
      assert.equal(await page.locator('#piece option:checked').textContent(), label)
    }
    await press('u')
    await press('w')
    await selected('Carbine')
    await press(']')
    await selected('Grenade')
    await page.locator('#piece').selectOption({ label: 'Plate carrier' })
    await selected('Plate carrier')
    await page.locator('#piece').blur()
    await press('ArrowRight')
    await selected('Dane axe')
    await press('[')
    await selected('Scabbard')
    await press('k')
    assert.equal(await page.evaluate(() => field.state.focus), 5)
    assert.equal(await page.locator('#piece').isVisible(), false)
    await press('s')
    assert.equal(await page.evaluate(() => field.state.quality), 'clay')
    await press('w')
    assert.equal(await page.evaluate(() => field.state.quality), 'portrait')
    await selected('Dane axe')
    console.log('PASS faces to rack, next item, select by label, change wearer, wrap, rear and clay')
    await page.evaluate(() => document.body.classList.add('bare'))
    await page.setViewportSize({ width: 394, height: 332 })
    let count = 0,
      spans = 0
    for (const [index, [, , seed, , kind]] of cards.entries()) {
      const order = contents[kind].split(',')
      const checks = await page.evaluate(
        ({ index, order, seed }) => {
          let sections = 0
          const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i])
          for (const [slot, label] of order.entries()) {
            const state = {
              index,
              variant: 0,
              seed,
              focus: 4,
              slot,
              quality: 'portrait',
              pose: 'rest',
              uncover: false,
              mode: 'split',
              yaw: -0.2,
              pitch: 0.138,
              roll: 0.16,
              shift: 0,
              lift: 0,
              height: 93,
            }
            const stats = field.render(state)
            if (field.state.slot !== slot) throw Error(label + ' lost selection')
            for (const [side, { d }] of field.models().entries()) {
              const { rack, triangles, fit } = stats[side]
              const who = field.cards[index][1] + ' ' + label + ' side ' + side
              const visible = d.loose.filter((m) => m.visible)
              const listed = rack.map((e) => e.label)
              if (!same(listed, order)) throw Error(who + ' list ' + listed.join(','))
              if (visible.length !== 1 || rack[slot].key !== visible[0].name) throw Error(who + ' wrong mesh')
              const { geometry: g, knSrc: source } = visible[0]
              const n = g.attributes.position.count
              if (!(n > 2 && triangles > 0 && triangles === g.index.count / 3)) throw Error(who + ' missing triangles')
              if (g === source || g.attributes.position.array.buffer === source.attributes.position.array.buffer)
                throw Error(who + ' changed source geometry')
              if (!Object.values(g.attributes).every((a) => a.count === n && a.array.every(Number.isFinite)))
                throw Error(who + ' invalid attributes')
              const span = rack[slot].span
              const original = source.index.array
              let base = 0,
                start = 0,
                end = original.length
              if (span) {
                sections++
                start = span.start
                end = span.end
                base = Infinity
                for (let i = start; i < end; i++) base = Math.min(base, original[i])
              }
              const indices = g.index.array
              if (indices.length !== end - start || indices.some((v, i) => v >= n || v + base !== original[i + start]))
                throw Error(who + ' incorrect triangle slice')
              if (
                ![fit.height, fit.width, fit.depth, ...fit.center].every(Number.isFinite) ||
                Math.min(fit.height, fit.width) < 0.01
              )
                throw Error(who + ' invalid bounds')
            }
            if (field.gl.getContext().getError()) throw Error('WebGL error on ' + label)
          }
          return sections
        },
        { index, order, seed },
      )
      count += order.length
      spans += checks
    }
    console.log(
      'PASS',
      cards.length,
      'loadouts,',
      count,
      'pieces in both editions,',
      spans,
      'rebased wearable sections',
    )
  },
  1170,
  826,
)
