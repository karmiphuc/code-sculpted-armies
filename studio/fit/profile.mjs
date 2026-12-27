import { referencePath } from './inputs.mjs'
// Trace the actual side view before looking at any vertices. The nearest
// strong colour change from the plain backdrop gives the leading edge.
// Work in the original JPEG grid. Record horizontal measurements in mm,
// positive forward from the corneal apex. Positive down from eye level.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createRequire } from 'node:module'
const { jpegjs } = createRequire(import.meta.url)('playwright-core/lib/utilsBundle')

export function trace(name, D) {
  const src = fs.readFileSync(referencePath(name))
  const { width, height, data } = jpegjs.decode(src, { formatAsRGBA: false, useTArray: true })
  assert.equal(2 * width, 3 * height)
  const [eyeX, eyeY, , baseY, , chinY] = D.side
  const unit = (10 * D.frame[5] * (D.frame[4] - D.frame[3])) / (chinY - eyeY)
  const pixel = (1120 / width) * unit
  const clean = !(D.beardShape || D.crop || D.moustache)
  const bottom = clean ? (chinY - eyeY) * unit - 4 : (baseY - eyeY) * unit - 2
  const rows = []
  for (let j = 0; j < height; j++) {
    const down = (j + 0.5) * pixel - unit * eyeY
    if (down < -35 || down > bottom) continue
    const pos = 3 * ((j + 1) * width - 1)
    // Track the slow gradient of the background. Freeze the estimate
    // while checking for a sustained edge, even at a dark lip or brow.
    const bg = [0, 1, 2].map((k) => (data[pos + k] + data[pos + k - 3] + data[pos + k - 6] + data[pos + k - 9]) / 4)
    let inside = 0,
      peak = 0,
      edge = NaN
    for (let i = 3; i < width / 4; i++) {
      const q = pos - 3 * i
      const delta = Math.hypot(data[q] - bg[0], data[q + 1] - bg[1], data[q + 2] - bg[2])
      const grad = Math.hypot(data[q - 6] - data[q + 6], data[q - 5] - data[q + 7], data[q - 4] - data[q + 8])
      if (!inside && delta < 12) {
        for (let k = 0; k < 3; k++) bg[k] += (data[q + k] - bg[k]) * 0.143
      }
      if (grad > peak) {
        peak = grad
        edge = width - 0.5 - i
      }
      // Require an uninterrupted run so JPEG noise cannot set the edge.
      inside = delta > 17 ? inside + 1 : 0
      if (inside >= 6) break
    }
    assert.ok(inside >= 6 && Number.isFinite(edge), name + ' missing edge at scanline ' + j)
    rows.push({ down, depth: edge * pixel - eyeX * unit })
  }
  return { rows, unit, pixel }
}

// Gaussian sampling removes stair steps without cutting a sharp corner
// across a turning brow. Only the unoccluded upper bridge is used here.
export function bridgeStations(name, D, { rows, unit } = trace(name, D)) {
  const [eyeX] = D.side
  function read(mm, spread = 1.45) {
    let w = 0,
      sum = 0
    for (const { down, depth } of rows) {
      const k = Math.exp(-(((down - mm) / spread) ** 2))
      w += k
      sum += k * depth
    }
    assert.ok(w > 1, name + ' outside profile at ' + mm)
    return sum / w
  }
  const [, , , eye, , s] = D.frame
  const brow = (D.brows[0][3] + D.brows[1][3]) / 2
  const step = (10 * s * (D.nose[1] - eye)) / 3
  const contour = [10 * s * (brow - eye), 0, step, 2 * step].map((v) => +(eyeX + read(v) / unit).toFixed(2))
  const radix = Array.from({ length: 34 }, (_, i) => +read(2 * i - 32, 1.91).toFixed(2))
  return { contour, radix }
}
