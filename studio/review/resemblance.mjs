import { referencePath } from '../fit/inputs.mjs'
// Do the references still separate in a fixed crop between the temples?
// Diagnostic only. This compares renders to the views used for modelling.
// It cannot measure a person's ability to recognise the different heads.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../build.mjs'
import { inspect } from '../render.mjs'
import { readings } from '../fit/readings.mjs'
import { cards } from '../catalog.mjs'

const keys = Object.keys(readings)
const w = 90,
  h = 108,
  step = 0.136,
  drop = 3.29
const edition = 'Fieldbook.html'
const dest = path.join(root, 'out', 'resemblance')
fs.mkdirSync(dest, { recursive: true })

// Hold the scale fixed. Register only the original centre and pupil
// line. Do not align individual noses, mouths, contours or eyes.
async function crops() {
  const images = {}
  await inspect(
    async ({ page }) => {
      await page.evaluate(() => document.body.classList.add('bare'))
      for (const key of keys) {
        const D = readings[key]
        const index = cards.findIndex((c) => c[4] === key.replace(/2$/, ''))
        const variant = Number(key.endsWith('2'))
        const jpg = fs.readFileSync(referencePath(key)).toString('base64')
        const { frame, eyeHeight = 164.56 } = D
        images[key] = await page.evaluate(
          async ({ frame, eyeHeight, jpg, index, variant, w, h, step, drop }) => {
            const image = new Image()
            image.src = 'data:image/jpeg;base64,' + jpg
            await image.decode()
            const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
            ctx.canvas.width = w
            ctx.canvas.height = h
            ctx.imageSmoothingQuality = 'high'
            const take = (src, ...args) => {
              ctx.fillStyle = '#787878'
              ctx.fillRect(0, 0, w, h)
              ctx.drawImage(src, ...args, 0, 0, w, h)
              const { data } = ctx.getImageData(0, 0, w, h)
              return Array.from({ length: w * h }, (_, i) =>
                Math.round(0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]),
              )
            }
            const [x, , , y, , s] = frame
            const k = image.width / 1120
            const source = take(
              image,
              (x - (0.5 * w * step) / s) * k,
              (y + (drop - 0.5 * h * step) / s) * k,
              (w * step * k) / s,
              (h * step * k) / s,
            )
            function render(quality, light) {
              const stats = field.render({
                index,
                variant,
                quality,
                mode: 'new',
                uncover: true,
                pose: 'rest',
                focus: 0,
                light,
                yaw: 0,
                pitch: 0,
                shift: 0,
                lift: 0,
                fov: 0.5,
                height: h * step * 1.0019,
                pan: eyeHeight - 164.2 - drop,
                offset: 0,
              })
              if (stats[1].triangles < 10000 || field.gl.getContext().getError() !== 0) throw Error('Face did not draw')
              return take(document.querySelector('#stage'))
            }
            return { source, finished: render('model', 0), clay: render('clay', 0), reverse: render('clay', 1) }
          },
          { frame, eyeHeight, jpg, index, variant, w, h, step, drop },
        )
      }
    },
    4 * w,
    4 * h,
    1,
    {},
    edition,
  )
  return images
}
const cropFile = path.join(dest, 'crops.json')
const images = await crops()
fs.writeFileSync(cropFile, JSON.stringify(images))

// Compare local grey contrast and histograms of unsigned edge directions
// at two scales. Subtract the group average in each feature to prevent the
// common layout of a human face from dominating every distance.
const location = (x, y) => Math.max(0, Math.min(h - 1, y)) * w + Math.max(0, Math.min(w - 1, x))
function blur(a, r) {
  let src = a
  for (const stride of [1, w]) {
    const dst = new Float32Array(a.length)
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        let t = 0
        for (let i = -r; i <= r; i++) t += src[location(stride === 1 ? x + i : x, stride === 1 ? y + i : y)]
        dst[y * w + x] = t / (2 * r + 1)
      }
    src = dst
  }
  return src
}
function unit(a) {
  const norm = Math.sqrt(a.reduce((v, x) => v + x * x, 0))
  return a.map((x) => x / Math.max(0.0001, norm))
}
function features(a) {
  assert.equal(a.length, w * h)
  const grey = [],
    directions = []
  for (const r of [1, 3]) {
    const near = blur(a, r)
    const low = blur(near, 4 * r)
    for (let y = 9; y < h; y += 9)
      for (let x = 9; x < w; x += 9) {
        // Taper the border at the temples, the upper brow and the jaw.
        const d = Math.hypot((x - w / 2) / (w * 0.51), (y - h * 0.475) / (h * 0.635))
        const weight = Math.min(1, Math.max(0, (1.11 - d) * 3.45))
        const bins = Array(8).fill(0)
        const block = []
        for (let j = -6; j <= 6; j += 2)
          for (let i = -6; i <= 6; i += 2) {
            const ix = location(x + i, y + j)
            const dx = near[ix + r] - near[ix - r],
              dy = near[ix + r * w] - near[ix - r * w]
            const length = Math.hypot(dx, dy)
            const q = (Math.atan2(dy, dx) / Math.PI + 1) * 8
            const bin = Math.floor(q),
              t = q - bin
            const m = Math.sqrt(length) * Math.exp(-(i * i + j * j) / 31)
            bins[bin % 8] += (1 - t) * m
            bins[(bin + 1) % 8] += t * m
            block.push(Math.tanh((near[ix] - low[ix]) / 23))
          }
        const strength = Math.sqrt(bins.reduce((s, x) => s + x * x, 0) + 176)
        directions.push(...bins.map((x) => (weight * x) / strength))
        grey.push(...block.map((x) => x * weight))
      }
  }
  return [...unit(grey), ...unit(directions)]
}
function centre(label) {
  const rows = keys.map((key) => features(images[key][label]))
  const mean = rows[0].map((_, i) => rows.reduce((s, v) => s + v[i], 0) / rows.length)
  return rows.map((a) => unit(a.map((v, i) => v - mean[i])))
}
function order(scores, i) {
  const rank = scores.map((val, index) => ({ key: keys[index], val })).sort((a, b) => b.val - a.val)
  return {
    rank: 1 + rank.findIndex((v) => v.key === keys[i]),
    first: rank[0].key,
    second: rank[1].key,
    own: +scores[i].toFixed(4),
    margin: +(scores[i] - rank.find((v) => v.key !== keys[i]).val).toFixed(4),
  }
}
const base = centre('source')
const report = {}
for (const finish of ['finished', 'clay', 'reverse']) {
  const rows = centre(finish)
  const ranks = rows.map((vec, i) =>
    order(
      base.map((a) => a.reduce((sum, x, j) => sum + x * vec[j], 0)),
      i,
    ),
  )
  assert.ok(ranks.every((r) => Number.isFinite(r.margin)))
  const top = (n) => ranks.filter((r) => r.rank <= n).length
  const summaries = Object.fromEntries(ranks.map((r, i) => [keys[i], r]))
  const confusion = ranks.map((r, i) => [keys[i], r]).filter(([, r]) => r.rank !== 1)
  console.log(finish, top(1), 'first,', top(3), 'in first three of', keys.length)
  for (const [id, r] of confusion) console.log('  ', id, '#' + r.rank, 'closest', r.first, r.margin)
  report[finish] = { first: top(1), three: top(3), byHead: summaries }
}
fs.writeFileSync(path.join(dest, 'report.json'), JSON.stringify(report, null, 2) + '\n')
