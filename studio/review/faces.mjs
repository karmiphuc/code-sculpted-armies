// A fixed head angle makes it possible to compare changes of jaw, bridge,
// aperture and hairline without confusing them with a change of pose.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { root } from '../build.mjs'
import { inspect } from '../render.mjs'
import { cards, variations } from '../catalog.mjs'

const draft = process.argv.includes('--draft')
const directory = path.join(root, draft ? 'out/plates' : 'Review')
fs.mkdirSync(directory, { recursive: true })
const w = 438,
  h = 439,
  scale = draft ? 0.55 : 1
const rows = 5,
  columns = 4
assert.ok(cards.every((card) => variations[card[4]].length === columns - 1))
const pages = Math.ceil(cards.length / rows)
await inspect(
  async ({ page }) => {
    await page.evaluate(() => document.body.classList.add('bare'))
    for (let number = 1; number <= pages; number++) {
      const { img, ids } = await page.evaluate(
        ({ number, pages, rows, columns, w, h, scale }) => {
          const f = window.field
          const src = document.querySelector('#stage')
          const paper = document.createElement('canvas')
          const X = 400,
            Y = 204,
            dx = w + 7,
            dy = h + 16
          const width = X + columns * dx + 49,
            height = Y + rows * dy + 45
          paper.width = Math.round(width * scale)
          paper.height = Math.round(height * scale)
          const c = paper.getContext('2d')
          c.scale(scale, scale)
          c.imageSmoothingQuality = 'high'
          const mono = 'Menlo,Consolas,monospace',
            serif = 'Baskerville,Georgia,serif'
          const ink = '#f4efe3',
            amber = '#dbb979',
            grey = '#a9bcbf'
          function fill(x, y, w, h, tone) {
            c.fillStyle = tone
            c.fillRect(x, y, w, h)
          }
          function line(text, x, y, type, color = ink, align = 'left') {
            c.font = type
            c.fillStyle = color
            c.textAlign = align
            c.fillText(text, x, y)
          }
          const two = (n) => String(n).padStart(2, '0')
          fill(0, 0, width, height, '#0d181d')
          line('F I E L D B O O K', 54, 77, '600 26px -apple-system,Arial,sans-serif', ink)
          fill(348, 41, 1, 55, '#425355')
          line('Faces in the ranks', X, 93, '70px ' + serif)
          line('PORTRAIT   ' + two(number) + '  /  ' + two(pages), width - 55, 61, '23px ' + mono, amber, 'right')
          line(
            'Equipment hidden  ·  Same viewing angle',
            width - 55,
            102,
            '29px -apple-system,Arial,sans-serif',
            grey,
            'right',
          )
          fill(54, 131, width - 108, 1, '#425355')
          for (let j = 0; j < columns; j++) line('FACE  ' + two(j + 1), X + j * dx, 178, '22px ' + mono, grey)
          const ids = []
          for (let row = 0; row < rows; row++) {
            const index = (number - 1) * rows + row
            if (index >= f.cards.length) break
            const [faction, title] = f.cards[index]
            const y = Y + row * dy
            const labels = title.length > 11 ? title.split(' ') : [title]
            const base = y + h / 2 + 21 - 23 * (labels.length - 1)
            line(two(index + 1) + '   /   ' + faction.toUpperCase(), 54, base - 60, '22px ' + mono, amber)
            for (const [k, text] of labels.entries()) line(text, 54, base + 48 * k, '47px ' + serif)
            fill(54, y + h + 7, X - 81, 1, '#2b383c')
            const keys = []
            for (let variant = 0; variant < columns; variant++) {
              const [, model] = f.render({
                index,
                variant,
                pose: 'rest',
                focus: 0,
                quality: 'portrait',
                mode: 'new',
                uncover: true,
                height: 40.6,
                shift: 0,
                lift: 0,
                pan: -0.7,
                yaw: 0,
                pitch: 0,
              })
              const m = f.models()[1],
                x = X + dx * variant
              const front = [2, 6, 10].map((off) => m.d.B[4 * 12 + off])
              // Look slightly across the nose in the local frame, even if the
              // idle pose glances left. Model matrices use row-major 3x4 bones.
              const yaw = Math.atan2(front[0] * m.d.wide, front[2] * m.d.wide) - 0.297
              const pitch = Math.atan2(front[1], Math.hypot(front[0], front[2])) + 0.039
              f.render({ yaw, pitch })
              keys.push(model.parts.find((p) => p.startsWith('face/')))
              const bg = c.createRadialGradient(x + w * 0.48, y + h * 0.38, 0, x + w * 0.48, y + h * 0.38, h * 0.83)
              bg.addColorStop(0, '#586764')
              bg.addColorStop(0.58, '#31454a')
              bg.addColorStop(1, '#1b2b30')
              fill(x, y, w, h, bg)
              c.drawImage(src, x, y, w, h)
            }
            ids.push(keys)
          }
          return { img: paper.toDataURL('image/jpeg', 0.959).split(',')[1], ids }
        },
        { number, pages, rows, columns, w, h, scale },
      )
      assert.equal(ids.length, Math.min(rows, cards.length - (number - 1) * rows))
      for (const list of ids) assert.equal(new Set(list).size, columns)
      const jpg = Buffer.from(img, 'base64')
      assert.ok(jpg.length > 54000)
      fs.writeFileSync(path.join(directory, 'Faces-' + number + '.jpg'), jpg)
      console.log('Faces', number, ids.length * columns, 'portraits', jpg.length, 'bytes')
    }
  },
  w,
  h,
  draft ? 1 : 2,
)
