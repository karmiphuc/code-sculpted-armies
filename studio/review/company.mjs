// All four wearers of each uniform under one lamp, with the kit removed.
// Keep the face size independent of the skull width and the size of a hat.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../build.mjs'
import { cards } from '../catalog.mjs'
import { readings } from '../fit/readings.mjs'
import { variants } from '../fit/variants.mjs'
import { inspect } from '../render.mjs'

const draft = process.argv.includes('--draft')
const full = { ...readings, ...variants().faces }
const groups = [
  [15, 10, 2, 16, 18],
  [3, 11, 1, 14, 17],
  [9, 12, 13, 19, 0],
  [4, 5, 6, 7, 8],
]
assert.deepEqual(new Set(groups.flat()), new Set(cards.keys()))
const directory = path.join(root, draft ? 'out/plates' : 'Review')
fs.mkdirSync(directory, { recursive: true })
const w = draft ? 252 : 488,
  h = Math.round(w * 1.165)
const seen = new Set()
await inspect(
  async ({ page }) => {
    for (const [plate, group] of groups.entries()) {
      const rows = group.map((index) =>
        Array.from({ length: 4 }, (_, variant) => {
          const key = cards[index][4] + (variant ? variant + 1 : '')
          assert.ok(full[key] && !seen.has(key), key)
          seen.add(key)
          return { key, index, variant, title: cards[index][1], study: !!readings[key], long: !!full[key].beardShape }
        }),
      )
      const jpg = await page.evaluate(
        ({ rows, w, h, plate }) => {
          document.body.classList.add('bare')
          const stage = document.querySelector('#stage')
          const sheet = document.createElement('canvas')
          const d = w / 488,
            gap = Math.round(9 * d),
            side = gap * 3
          const top = Math.round(116 * d),
            slot = Math.round(65 * d)
          sheet.width = side * 2 + 4 * w + gap * 3
          sheet.height = top + rows.length * (h + slot) + gap
          const c = sheet.getContext('2d'),
            paper = '#121b20',
            bone = '#f4e6cb',
            type = '#c6d7d5',
            brass = '#e5b96e'
          c.fillStyle = paper
          c.fillRect(0, 0, sheet.width, sheet.height)
          function label(copy, x, y, size, ink, face = 'Arial', align = 'left') {
            c.textAlign = align
            c.font = size * d + 'px ' + face
            c.fillStyle = ink
            c.fillText(copy, x, y)
          }
          label('Four faces in each role', side, top * 0.665, 55, bone, 'Georgia')
          label(
            'TROOP PORTRAITS     /     ' + String(plate + 1).padStart(2, '0') + '    OF    04',
            sheet.width - side,
            top * 0.626,
            23,
            type,
            'Arial',
            'right',
          )
          const glow = c.createRadialGradient(0.44 * w, 0.38 * h, 0.031 * w, 0.44 * w, 0.38 * h, 0.96 * w)
          glow.addColorStop(0, '#536566')
          glow.addColorStop(0.66, '#304249')
          glow.addColorStop(1, '#1d2a2f')
          for (const [j, row] of rows.entries()) {
            const y = top + j * (h + slot)
            for (const { index, variant, title, long, study, key } of row) {
              const x = side + variant * (w + gap)
              const stats = field.render({
                index,
                variant,
                mode: 'new',
                quality: 'model',
                pose: 'rest',
                focus: 0,
                uncover: true,
                shift: 0,
                lift: 0,
                offset: 0,
                yaw: -0.202,
                pitch: 0.017,
                fov: 5.7,
                pan: long ? -2.31 : -0.92,
                height: long ? 39.8 : 33.8,
              })
              if (!stats[1].triangles || field.gl.getContext().getError()) throw Error('Missing face ' + key)
              c.save()
              c.translate(x, y)
              c.fillStyle = glow
              c.fillRect(0, 0, w, h)
              c.drawImage(stage, 0, 0, w, h)
              label(title + ' ' + ['I', 'II', 'III', 'IV'][variant], 2 * d, h + 0.664 * slot, 30, bone, 'Georgia')
              label(
                study ? 'ASTRA FIT' : 'VARIANT',
                w - 8 * d,
                h + 0.628 * slot,
                19,
                study ? brass : type,
                'Arial',
                'right',
              )
              c.restore()
            }
          }
          return sheet.toDataURL('image/jpeg', 0.963).split(',')[1]
        },
        { rows, w, h, plate },
      )
      const file = 'Company-' + (plate + 1) + '.jpg'
      fs.writeFileSync(path.join(directory, file), Buffer.from(jpg, 'base64'))
      console.log(file, rows.flat().length, 'wearers')
    }
  },
  w,
  h,
  draft ? 1 : 1.5,
)
assert.deepEqual(seen, new Set(Object.keys(full)))
