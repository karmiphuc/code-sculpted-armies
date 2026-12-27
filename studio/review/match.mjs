import { referencePath } from '../fit/inputs.mjs'
// Matched photographic gates. Render front, clay three-quarter, and side
// at the same magnification as the two independently registered source views.
import path from 'node:path'
import fs from 'node:fs'
import { root } from '../build.mjs'
import { inspect } from '../render.mjs'
import { readings } from '../fit/readings.mjs'
import { cards } from '../catalog.mjs'

import { gates } from '../fit/gates.mjs'

const out = path.join(root, 'Review', 'Likeness')
fs.mkdirSync(out, { recursive: true })
const subset = process.argv.slice(2)
const targets = subset.length ? subset : Object.keys(readings)
await inspect(
  async ({ page }) => {
    await page.evaluate(() => document.body.classList.add('bare'))
    for (const file of targets) {
      const D = readings[file]
      const variant = Number(file.endsWith('2'))
      const index = cards.findIndex((c) => c[4] === file.replace(/2$/, ''))
      const card = cards[index]
      if (!card || !D) throw Error('Unknown sitter ' + file)
      const source = fs.readFileSync(referencePath(file)).toString('base64')
      const title = card[0] + '  /  ' + card[1] + (variant ? '   II' : '')
      const gate = gates(D)
      const jpeg = await page.evaluate(
        async ({ index, variant, source, gate, title }) => {
          const sheet = document.createElement('canvas')
          const w = 600,
            h = 800,
            pad = 7,
            top = 84
          sheet.width = 5 * w + pad * 6
          sheet.height = h + top + pad
          const c = sheet.getContext('2d')
          c.fillStyle = '#131d22'
          c.fillRect(0, 0, sheet.width, sheet.height)
          const pic = new Image()
          pic.src = 'data:image/jpeg;base64,' + source
          await pic.decode()
          const slot = (i) => pad + i * (w + pad)
          const labels = [
            'ASTRA    /    FRONT',
            'SCULPT    /    FRONT',
            title,
            'SCULPT    /    PROFILE',
            'ASTRA    /    PROFILE',
          ]
          for (let i = 0; i < 5; i++) {
            const x = slot(i)
            c.fillStyle = i === 2 ? '#ffdb99' : '#ccd4d6'
            c.font = i === 2 ? '33px Georgia,serif' : '500 21px -apple-system, sans-serif'
            c.textAlign = 'center'
            c.fillText(labels[i], x + w * 0.5, 54)
            if (i === 0 || i === 4) {
              c.drawImage(pic, i ? pic.width * 0.5 : 0, 0, pic.width / 2, pic.height, x, top, w, h)
              continue
            }
            const bg = c.createRadialGradient(
              x + w * 0.46,
              top + h * 0.379,
              w * 0.12,
              x + w * 0.46,
              top + h * 0.379,
              w * 0.87,
            )
            bg.addColorStop(0, '#495b63')
            bg.addColorStop(1, '#233039')
            c.fillStyle = bg
            c.fillRect(x, top, w, h)
            const stats = field.render({
              index,
              variant,
              mode: 'new',
              pose: 'rest',
              focus: 0,
              uncover: true,
              shift: 0,
              lift: 0,
              ...gate[i - 1],
            })
            if (stats[1].triangles < 10000 || field.gl.getContext().getError() !== 0)
              throw Error('Failed portrait ' + title)
            c.drawImage(stage, x, top, w, h)
          }
          return sheet.toDataURL('image/jpeg', 0.966).split(',')[1]
        },
        { index, variant, source, gate, title },
      )
      fs.writeFileSync(path.join(out, file + '.jpg'), Buffer.from(jpeg, 'base64'))
      console.log('Fitted', file)
    }
  },
  600,
  800,
  1.5,
)
