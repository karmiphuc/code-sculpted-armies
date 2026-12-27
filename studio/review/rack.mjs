// The inspector mounts the selected item from the live troop. Each crop
// can use its own scale, so the captions describe the owner and the piece.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../build.mjs'
import { cards } from '../catalog.mjs'
import { inspect } from '../render.mjs'

const draft = process.argv.includes('--draft')
const directory = path.join(root, draft ? 'out/plates' : 'Review')
fs.mkdirSync(directory, { recursive: true })
// Troop, slot, name and optional yaw, elevation, roll in radians.
const plates = [
  [
    'Weapons',
    'Blades, bows and firearms',
    2,
    998,
    343,
    [
      [2, 0, 'Katana', 0.285, 0.132, 0.11],
      [3, 0, 'Gladius', 0.164, 0.174, 0.141],
      [17, 0, 'Greatsword', -0.07, 0.251, 0.186],
      [15, 0, 'Naginata', -0.093, 0.212, 0.117],
      [1, 0, 'Dane axe', 0.153, 0.114, 0.237],
      [14, 0, 'Bearded axe', -0.127, 0.123, 0.211],
      [12, 0, 'Halberd', 0.137, 0.181, 0.173],
      [10, 0, 'Maul', -0.08, 0.189, 0.186],
      [9, 0, 'Longbow', 0.032, 0.088, 0.081],
      [18, 0, 'Bow', 0.061, 0.131, 0.118],
      [13, 0, 'Arquebus', 0.123, 0.164, 0.185],
      [4, 1, 'Sidearm', -0.164, 0.185, 0.126],
      [0, 0, 'Carbine', 0.196, 0.133, 0.11],
      [6, 0, 'Long rifle', 0.132, 0.119, 0.12],
      [7, 0, 'Light MG', -0.105, 0.117, 0.123],
      [8, 0, 'Launcher', 0.225, 0.141, 0.128],
    ],
  ],
  [
    'Armour',
    'Armour and shields',
    4,
    493,
    512,
    [
      [3, 2, 'Headgear', -0.723],
      [12, 1, 'Headgear', -0.56],
      [15, 2, 'Headgear', -0.332],
      [0, 2, 'Headgear', 0.428],
      [3, 3, 'Segmented armour', -0.448],
      [12, 2, 'Cuirass'],
      [15, 3, 'Chest armour', 0.323],
      [0, 3, 'Plate carrier', -0.437],
      [12, 4, 'Arm harness'],
      [12, 3, 'Leg harness'],
      [15, 5, 'Shoulder board'],
      [15, 4, 'Skirt plates'],
      [3, 1, 'Scutum'],
      [1, 1, 'Round shield'],
      [17, 1, 'Kite shield'],
      [9, 7, 'Buckler'],
    ],
  ],
  [
    'Loadouts',
    'What each troop carries',
    4,
    493,
    506,
    [
      [11, 0, 'Hawk', 0.863],
      [11, 2, 'Gauntlet cuff'],
      [11, 3, 'Curved dagger'],
      [10, 2, 'Prayer beads'],
      [13, 3, 'Powder flasks'],
      [14, 5, 'Drinking horn'],
      [9, 5, 'Bracer'],
      [18, 2, 'Quiver'],
      [15, 6, 'Hip swords'],
      [16, 1, 'Trail pack', -0.52],
      [19, 2, 'Apron'],
      [19, 3, 'Purse'],
      [0, 5, 'Field pack', -0.523],
      [5, 4, 'Radio set', 0.452],
      [6, 5, 'Scrim cape'],
      [0, 4, 'Bandolier'],
      [4, 4, 'Holster'],
      [0, 1, 'Grenade'],
      [7, 4, 'Ammunition belt'],
      [7, 5, 'Barrel bag'],
    ],
  ],
]
const specimens = new Set()
for (const [file, title, columns, wide, high, shots] of plates) {
  assert.equal(shots.length % columns, 0)
  const factor = draft ? 0.5 : 1
  const w = Math.round(wide * factor),
    h = Math.round(high * factor)
  for (const [index, slot] of shots) {
    assert.ok(cards[index] && !specimens.has(index + '/' + slot))
    specimens.add(index + '/' + slot)
  }
  await inspect(
    async ({ page }) => {
      const jpg = await page.evaluate(
        ({ title, columns, w, h, shots, factor }) => {
          document.body.classList.add('bare')
          const sheet = document.createElement('canvas'),
            stage = document.querySelector('#stage')
          const gap = 12 * factor,
            margin = 28 * factor,
            cap = 74 * factor,
            top = 129 * factor
          sheet.width = margin * 2 + columns * w + (columns - 1) * gap
          sheet.height = top + (shots.length / columns) * (h + cap) + gap
          const c = sheet.getContext('2d')
          c.imageSmoothingQuality = 'high'
          c.fillStyle = '#111b20'
          c.fillRect(0, 0, sheet.width, sheet.height)
          const titleColor = '#f3e4ca',
            ink = '#bbcecd',
            brass = '#efc584'
          const label = (text, x, y, size, color = titleColor, align = 'left', face = 'Georgia') => {
            c.fillStyle = color
            c.textAlign = align
            c.font = size * factor + 'px ' + face
            c.fillText(text, x, y)
            return c.measureText(text).width
          }
          label(title, margin, 84 * factor, 58)
          label(
            'FIELD EQUIPMENT     /     INDIVIDUALLY SCALED',
            sheet.width - margin,
            77 * factor,
            23,
            ink,
            'right',
            'Arial',
          )
          const glow = c.createRadialGradient(0.455 * w, 0.394 * h, 0.016 * w, 0.454 * w, 0.42 * h, 0.74 * w)
          glow.addColorStop(0, '#546767')
          glow.addColorStop(0.698, '#2c3e45')
          glow.addColorStop(1, '#1e2e36')
          for (const [j, [index, slot, caption, yaw = -0.3, pitch = 0.146, roll = 0.172]] of shots.entries()) {
            const { fit, rack } = field.render({
              index,
              slot,
              variant: 0,
              quality: 'portrait',
              focus: 4,
              uncover: false,
              pose: 'rest',
              mode: 'new',
              yaw,
              pitch,
              roll,
              offset: 0,
              pan: 0,
              shift: 0,
              lift: 0,
              height: 136,
            })[0]
            if (rack[slot]?.label !== caption)
              throw Error(index + ' expected ' + caption + ', found ' + rack[slot]?.label)
            const height = Math.max((fit.width * h) / w, fit.height) * 1.111 + fit.depth * 0.171
            const [, stats] = field.render({ height })
            if (!stats.triangles || field.gl.getContext().getError()) throw Error('Empty item ' + caption)
            c.save()
            c.translate(margin + (j % columns) * (w + gap), top + Math.floor(j / columns) * (h + cap))
            c.fillStyle = glow
            c.fillRect(0, 0, w, h)
            c.drawImage(stage, 0, 0, w, h)
            const name =
              caption === 'Headgear'
                ? { 3: 'Crested helmet', 12: 'Plumed visor', 15: 'Horned helmet', 0: 'Twin optics' }[index]
                : caption
            const a = label(name, 3 * factor, h + 0.605 * cap, 31)
            const b = label(
              field.cards[index][1].toUpperCase(),
              w - 3 * factor,
              h + 0.575 * cap,
              20,
              brass,
              'right',
              'Arial',
            )
            if (a + b + 22 * factor > w) throw Error('Label collision ' + caption)
            c.restore()
          }
          return sheet.toDataURL('image/jpeg', 0.964).split(',')[1]
        },
        { title, columns, w, h, shots, factor },
      )
      fs.writeFileSync(path.join(directory, file + '.jpg'), Buffer.from(jpg, 'base64'))
      console.log(file + '.jpg', shots.length, 'items')
    },
    w,
    h,
    draft ? 1 : 1.5,
  )
}
console.log('PASS', specimens.size, 'distinct rack items')
