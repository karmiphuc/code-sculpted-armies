// Let the measured pair, including any future change of order, choose
// the pictures. Both rows use the same bone pose, lighting and lens.
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../paths.mjs'
import { cards } from '../catalog.mjs'

export async function nearestPair(page, { closest, min }) {
  const pair = closest.map((name) => {
    const index = cards.findIndex((card) => card[1] === name.slice(0, -2))
    const variant = Number(name.at(-1)) - 1
    if (index < 0 || ![0, 1, 2, 3].includes(variant)) throw Error('Unknown wearer ' + name)
    return { index, variant, label: cards[index][1] + ' ' + ['I', 'II', 'III', 'IV'][variant] }
  })
  const w = 438,
    h = 454
  await page.setViewportSize({ width: w, height: h })
  const jpeg = await page.evaluate(
    ({ pair, min, w, h }) => {
      document.body.classList.add('bare')
      const stage = document.querySelector('#stage')
      const paper = document.createElement('canvas')
      const margin = 18,
        gap = 8,
        top = 100
      paper.width = w * 2 + gap + margin * 2
      paper.height = h * 2 + gap + top + margin
      const c = paper.getContext('2d')
      c.fillStyle = '#111d23'
      c.fillRect(0, 0, paper.width, paper.height)
      c.font = '31px Georgia, serif'
      c.fillStyle = '#f4ead3'
      c.fillText('Closest pair by depth', margin, 39)
      c.textAlign = 'right'
      c.font = '18px monospace'
      c.fillStyle = '#e8c48b'
      c.fillText(min.toFixed(3) + ' mm    /    SAME SCALE', paper.width - margin, 36)
      c.fillRect(margin, 56, paper.width - 2 * margin, 1)
      c.textAlign = 'left'
      for (const [i, { index, variant, label }] of pair.entries()) {
        const x = margin + i * (w + gap)
        c.fillStyle = '#f4ead3'
        c.font = '23px Georgia, serif'
        c.fillText(label, x, 87)
        for (const [row, quality] of ['clay', 'model'].entries()) {
          const y = top + row * (h + gap)
          const stats = field.render({
            index,
            variant,
            mode: 'new',
            quality,
            pose: 'rest',
            uncover: true,
            focus: 0,
            light: 0,
            shift: 0,
            lift: 0,
            offset: 0,
            yaw: -0.35,
            pitch: 0.014,
            fov: 5.7,
            pan: -0.92,
            height: 33.8,
          })
          if (!stats[1].triangles || field.gl.getContext().getError()) throw Error('Missing face ' + label)
          const bg = c.createRadialGradient(x + w / 2, y + h * 0.45, 0, x + w / 2, y + h * 0.45, h * 0.72)
          bg.addColorStop(0, '#5c7070')
          bg.addColorStop(1, '#1c2a30')
          c.fillStyle = bg
          c.fillRect(x, y, w, h)
          c.drawImage(stage, x, y, w, h)
        }
      }
      return paper.toDataURL('image/jpeg', 0.91).split(',')[1]
    },
    { pair, min, w, h },
  )
  fs.writeFileSync(path.join(root, 'out', 'nearest.jpg'), Buffer.from(jpeg, 'base64'))
}
