// A different number of vertices, a new hair colour or a beard can all
// change a mesh hash. Instead, sample the skin in bind space on a fixed
// 2.5 mm grid. Identical surfaces with different tessellations should agree.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../build.mjs'
import { inspect } from '../render.mjs'
import { nearestPair } from '../review/nearest.mjs'

const edition = 'Fieldbook.html'
async function measure({ page }) {
  return page.evaluate(async () => {
    const f = window.field,
      samples = []
    const width = 45,
      height = 61
    function profile(g) {
      const pos = g.attributes.position.array,
        uv = g.attributes.uv.array,
        idx = g.index.array
      const Z = new Float64Array(width * height).fill(-Infinity)
      const spans = new Float64Array(height)
      const x = (i) => pos[3 * i] * 4 + 22,
        y = (i) => (pos[3 * i + 1] - 155.25) * 4,
        z = (i) => pos[3 * i + 2]
      // The same UV region on both versions covers the primary face sheet.
      // Ears, cornea, beard, eyebrows, neck, cap and hair are separate charts.
      let count = 0
      for (let i = 0; i < idx.length; i += 3) {
        const a = idx[i],
          b = idx[i + 1],
          c = idx[i + 2]
        if (uv[a * 2] >= -260 || uv[b * 2] >= -260 || uv[c * 2] >= -260) continue
        count++
        const x1 = x(a),
          x2 = x(b),
          x3 = x(c),
          y1 = y(a),
          y2 = y(b),
          y3 = y(c)
        const bottom = Math.max(0, Math.ceil(Math.min(y1, y2, y3)))
        const top = Math.min(height - 1, Math.floor(Math.max(y1, y2, y3)))
        if (bottom > top) continue
        for (const [s, t] of [
          [a, b],
          [b, c],
          [c, a],
        ]) {
          const low = Math.max(0, Math.ceil(Math.min(y(s), y(t))))
          const high = Math.min(height - 1, Math.floor(Math.max(y(s), y(t))))
          if (y(s) === y(t)) continue
          for (let j = low; j <= high; j++) {
            const q = (j - y(s)) / (y(t) - y(s))
            spans[j] = Math.max(spans[j], Math.abs(x(s) + (x(t) - x(s)) * q - 22) * 0.25)
          }
        }
        if (Math.max(z(a), z(b), z(c)) < 2) continue
        const left = Math.max(0, Math.ceil(Math.min(x1, x2, x3)))
        const right = Math.min(width - 1, Math.floor(Math.max(x1, x2, x3)))
        const det = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1)
        if (Math.abs(det) < 1e-8) continue
        for (let j = bottom; j <= top; j++)
          for (let i = left; i <= right; i++) {
            const s = ((i - x1) * (y3 - y1) - (j - y1) * (x3 - x1)) / det
            const t = ((x2 - x1) * (j - y1) - (y2 - y1) * (i - x1)) / det
            if (s < -1e-6 || t < -1e-6 || s + t > 1.000001) continue
            const value = z(a) + s * (z(b) - z(a)) + t * (z(c) - z(a))
            if (value > 2) Z[j * width + i] = Math.max(Z[j * width + i], value)
          }
      }
      if (count < 8000 || Z.filter(Number.isFinite).length < 2300 || spans.some((x) => !x))
        throw Error('Insufficient skin coverage')
      return { Z, spans }
    }
    // Fixed anatomical frame. Remove mean depth so moving an entire head
    // forward would score zero. Do not fill holes over the eyes.
    function compare(a, b) {
      let sum = 0,
        squares = 0,
        n = 0
      for (let i = 0; i < a.Z.length; i++) {
        const v = a.Z[i] - b.Z[i]
        if (!Number.isFinite(v)) continue
        sum += v
        squares += v * v
        n++
      }
      if (n < 2210) throw Error('Too little common face area')
      const depth = 10 * Math.sqrt(Math.max(0, squares / n - (sum / n) ** 2))
      const outline = 10 * Math.sqrt(a.spans.reduce((s, v, i) => s + (v - b.spans[i]) ** 2, 0) / height)
      return { a: a.label, b: b.label, depth, outline, n }
    }
    const round = (x) => Math.round(x * 1000) / 1000
    function summarize(models, pairs) {
      const metric = (k) => {
        const sorted = pairs.slice().sort((a, b) => a[k] - b[k])
        const first = sorted[0],
          q = sorted.length >> 1
        const median = sorted.length % 2 ? sorted[q][k] : (sorted[q][k] + sorted[q - 1][k]) / 2
        return {
          min: round(first[k]),
          closest: [first.a, first.b],
          median: round(median),
          max: round(sorted.at(-1)[k]),
        }
      }
      return {
        heads: models.length,
        pairs: pairs.length,
        minCommonSamples: Math.min(...pairs.map((p) => p.n)),
        depthMm: metric('depth'),
        halfWidthMm: metric('outline'),
      }
    }
    function report(models) {
      const male = models.filter((m) => !m.variant && m.kind !== 'villager')
      const all = (rows, predicate) =>
        rows.flatMap((head, i) =>
          rows
            .slice(0, i)
            .filter((b) => predicate(head, b))
            .map((b) => compare(head, b)),
        )
      const a = all(male, () => true),
        b = all(models, (l, r) => l.kind === r.kind)
      const pairs = all(models, () => true)
      const group = summarize(models, pairs)
      // This is the pair that was closest in depth at the first checkpoint.
      // Keep it in the report even after its place in the ranking changes.
      const pair = pairs.find((p) => p.a === 'Samurai 2' && p.b === 'Iron monk 2')
      if (pair)
        group.recast = {
          pair: [pair.a, pair.b],
          depthMm: round(pair.depth),
          halfWidthMm: round(pair.outline),
          commonSamples: pair.n,
        }
      return {
        primaryMale: summarize(male, a),
        withinUniform: summarize(models, b),
        all: group,
      }
    }
    const results = {}
    for (const quality of ['portrait', 'clay']) {
      samples.length = 0
      for (const [index, card] of f.cards.entries()) {
        for (let variant = 0; variant < 4; variant++) {
          const [old, study] = f.render({
            index,
            quality,
            variant,
            mode: 'new',
            focus: 0,
            pose: 'rest',
            uncover: false,
            height: 39,
            yaw: 0,
            pitch: 0,
          })
          const heads = f.models().map((m) => m.d.loose.find((q) => q.name.startsWith('face/')))
          if (!heads[0]?.visible || !heads[1]?.visible) throw Error('Invisible face ' + card[1])
          if (quality === 'clay' && f.models().some((m) => m.d.loose.filter((q) => q.visible).length !== 1))
            throw Error('Clothed sculpt')
          const label = card[1] + ' ' + (variant + 1)
          if (study.triangles > 250000)
            throw Error(label + ' exceeds inspection budget with ' + study.triangles + ' triangles')
          if (!old.triangles) throw Error('Missing baseline ' + label)
          const data = profile(heads[1].knSrc)
          samples.push({ ...data, label, variant, kind: card[4] })
        }
      }
      results[quality] = report(samples)
      if (f.gl.getContext().getError() !== 0) throw Error('WebGL error')
    }
    return results
  })
}
let result
await inspect(
  async (ctx) => {
    result = await measure(ctx)
    await nearestPair(ctx.page, result.clay.all.depthMm)
  },
  324,
  344,
  1,
  {},
  edition,
)
const file = path.join(root, 'out/logs', 'faces.json')
fs.mkdirSync(path.dirname(file), { recursive: true })
fs.writeFileSync(file, JSON.stringify(result, null, 2) + '\n')
for (const [edition, sets] of Object.entries(result)) {
  assert.equal(sets.primaryMale.pairs, 171)
  assert.equal(sets.withinUniform.pairs, 120)
  assert.equal(sets.all.pairs, 3160)
  // Regression floors for this cast, in millimetres. They measure
  // geometry only and are not thresholds for human recognition.
  assert.ok(sets.all.depthMm.min > 2, 'Two facial surfaces have converged')
  assert.ok(sets.withinUniform.depthMm.min > 2.45, 'Two wearers of the same uniform have converged')
  assert.ok(sets.all.recast.depthMm > 5 && sets.all.recast.halfWidthMm > 8, 'Former close pair lost its new profiles')
  for (const [kind, sample] of Object.entries(sets)) {
    console.log(
      edition,
      kind,
      sample.pairs,
      'pairs, median depth / half-width in mm',
      sample.depthMm.median,
      sample.halfWidthMm.median,
      'closest depth',
      sample.depthMm.min,
      sample.depthMm.closest.join(' vs '),
    )
    assert.ok(sample.depthMm.min > 0, 'Repeated facial surface')
  }
}
