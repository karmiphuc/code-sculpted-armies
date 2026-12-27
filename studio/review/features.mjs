import { referencePath } from '../fit/inputs.mjs'
// Register the corresponding regions at the same physical scale. The
// renderer only receives a camera and a troop. The photograph goes on
// the paper after projection, outside the WebGL scene.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../build.mjs'
import { inspect } from '../render.mjs'
import { readings } from '../fit/readings.mjs'
import { cards } from '../catalog.mjs'
import { gates } from '../fit/gates.mjs'

const studies = [
  ['Eyes', 'Eyes and eyelids', 'iris', 'samurai gunner ironmonk handgunner champion archer villager2 huscarl'],
  [
    'Mouths',
    'Mouths and facial hair',
    'mouth',
    'samurai rocket legionary ironmonk berserker swordsman archer villager2',
  ],
  ['Noses', 'Bridges and nostrils', 'bridge', 'swordsman gunner ironmonk handgunner leader archer longbow2 pathfinder'],
  [
    'Bridges',
    'Brow to nose in profile',
    'profile',
    'halberdier falconer samurai longbow2 gunner handgunner archer berserker',
  ],
  ['Ears', 'Ear rims and lobes', 'ear', 'legionary ironmonk archer samurai leader ironmonk2 villager2 gunner'],
  ['EarFront', 'How the ears sit', 'earFront', 'samurai longbow falconer villager2 ironmonk2 archer rocket leader'],
]
const out = path.join(root, 'Review')
fs.mkdirSync(out, { recursive: true })
function crop(key, region) {
  const D = readings[key]
  const index = cards.findIndex((c) => c[4] === key.replace(/2$/, ''))
  const variant = Number(key.endsWith('2'))
  const title = cards[index][1] + (variant ? ' II' : '')
  const s = D.frame[5]
  const side = (s * (D.frame[4] - D.frame[3])) / (D.side[5] - D.side[1])
  const [, y0, xb, , , y1, xt] = D.shell
  const [xEye, yEye] = D.eyes[0].slice(2)
  const [gate, x, y, span] = {
    iris: [0, xEye, yEye - 0.43 / s, 5.66 / s],
    mouth: [0, D.mouth[2], D.mouth[3], 8.363 / s],
    bridge: [0, D.nose[0], D.nose[1] - 1.215 / s, 7.157 / s],
    profile: [2, D.contour[8] - 2.817 / side, D.side[2] - 0.794 / side, 11.31 / side],
    ear: [2, (xb + xt) / 2, (y0 + y1) / 2, (y1 - y0) * 1.24],
    earFront: [
      0,
      D.frame[0] - (Math.max(...D.earEdge[0]) / 10 - 1.93) / s,
      (D.ear[0] + D.ear[1]) / 2,
      (D.ear[1] - D.ear[0]) * 1.27,
    ],
  }[region]
  const { pan, height, offset, yaw } = gates(D)[gate]
  const unit = height / (2240 / 3)
  const view = {
    index,
    variant,
    mode: 'new',
    shift: 0,
    lift: 0,
    quality: 'model',
    uncover: true,
    focus: 0,
    fov: 0.5,
    pose: 'rest',
    yaw,
    pitch: 0,
    offset: offset + (x - (gate ? 840 : 280)) * unit,
    pan: pan - (y - 1120 / 3) * unit,
    height: span * unit,
  }
  const img = fs.readFileSync(referencePath(key)).toString('base64')
  return { img, x, y, span, view, title }
}
const width = 444
await inspect(
  async ({ page }) => {
    for (const [name, title, region, keys] of studies) {
      if (process.argv[2] && process.argv[2] !== name) continue
      const items = keys.split(' ').map((key) => crop(key, region))
      assert.equal(items.length, 8)
      const jpg = await page.evaluate(
        async ({ items, title, w }) => {
          document.body.classList.add('bare')
          const gap = 6,
            margin = 22,
            header = 105,
            foot = 58
          const paper = document.createElement('canvas')
          const source = document.querySelector('#stage')
          paper.width = 4 * w + gap * 2 + margin * 3
          paper.height = header + 4 * (w + foot) + gap
          const g = paper.getContext('2d')
          g.imageSmoothingQuality = 'high'
          g.fillStyle = '#121b20'
          g.fillRect(0, 0, paper.width, paper.height)
          const text = (str, x, y, align = 'left', size = 20, colour = '#bac7c7') => {
            g.font = size + 'px ' + (size > 21 ? 'Georgia, serif' : '-apple-system, sans-serif')
            g.fillStyle = colour
            g.textAlign = align
            g.fillText(str, x, y)
          }
          text(title, margin, 68, 'left', 47, '#f1e3c7')
          text('ASTRA AND SCULPT   /   MATCHED SCALE', paper.width - margin, 64, 'right')
          for (const [i, { img, x, y, span, view, title }] of items.entries()) {
            const left = margin + (i % 2) * (2 * w + gap + margin),
              top = header + Math.floor(i / 2) * (w + foot)
            const picture = new Image()
            picture.src = 'data:image/jpeg;base64,' + img
            await picture.decode()
            const mag = picture.width / 1120
            g.drawImage(picture, (x - span / 2) * mag, (y - span / 2) * mag, span * mag, span * mag, left, top, w, w)
            const stats = field.render(view)
            if (stats[1].triangles < 10000 || field.gl.getContext().getError()) throw Error('Missing ' + title)
            g.fillStyle = '#33454b'
            g.fillRect(left + w + gap, top, w, w)
            g.drawImage(source, left + w + gap, top, w, w)
            const baseline = top + w + foot * 0.636
            text('ASTRA', left, baseline)
            text(title, left + w + gap * 0.5, baseline, 'center', 27, '#f1e3c7')
            text('SCULPT', left + w * 2 + gap, baseline, 'right', 20, '#d1a967')
          }
          return paper.toDataURL('image/jpeg', 0.963).split(',')[1]
        },
        { items, title, w: width },
      )
      const bytes = Buffer.from(jpg, 'base64')
      assert.ok(bytes.length > 125000)
      fs.writeFileSync(path.join(out, name + '.jpg'), bytes)
      console.log(name, items.length, 'pairs', bytes.length, 'bytes')
    }
  },
  width,
  width,
  1.5,
)
