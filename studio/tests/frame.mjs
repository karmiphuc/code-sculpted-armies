// A pose may move a cheek into the space formerly occupied by a nostril.
// Read the actual shader uniform. Check material coordinates against the
// original source buffers, without replacing the actor or its posed mesh.
import assert from 'node:assert/strict'
import { referenceDir } from '../fit/inputs.mjs'
import { inspect } from '../render.mjs'

await inspect(
  async ({ page }) => {
    const report = await page.evaluate((active) => {
      const gl = field.gl.getContext()
      const counters = { posed: 0, disabled: 0, samples: 0, worstMm: 0 }
      const matrix = () => {
        const uniforms = field.gl.info.programs.flatMap(({ program }) => {
          const location = gl.getUniformLocation(program, 'studioToHead')
          return location ? [gl.getUniform(program, location)] : []
        })
        if (!uniforms.length) throw Error('No skin transform in compiled shaders')
        return uniforms[0]
      }
      const verify = (enabled, label) => {
        const m = matrix()
        if (gl.getError()) throw Error('WebGL error checking ' + label)
        if (!enabled) {
          if (m.some((v) => v !== 0)) throw Error('Unexpected material frame on ' + label)
          counters.disabled++
          return
        }
        if (m[15] !== 1) throw Error('Missing material frame on ' + label)
        const head = field.models()[1].d.loose.find((part) => part.name.startsWith('face/'))
        const { skin, uv, position } = head.geometry.attributes
        const source = head.knSrc.attributes.position.array
        let count = 0
        for (let i = 0; i < position.count; i++) {
          if (uv.getX(i) >= -260 || skin.getW(i) % 32 !== 7) continue
          const x = position.getX(i),
            y = position.getY(i),
            z = position.getZ(i)
          const delta = (k) => m[k] * x + m[4 + k] * y + m[8 + k] * z + m[12 + k] - source[i * 3 + k]
          const distance = 10 * Math.hypot(delta(0), delta(1), delta(2))
          if (!(distance < 0.001)) throw Error('Skin sample displaced by ' + distance + ' mm on ' + label)
          counters.worstMm = Math.max(counters.worstMm, distance)
          count++
        }
        if (count < 1000) throw Error('Missing facial samples on ' + label)
        counters.posed++
        counters.samples += count
      }
      for (const [index, card] of field.cards.entries()) {
        for (const variant of [0, 1, 2, 3]) {
          const id = card[4] + (variant ? variant + 1 : '')
          for (const pose of variant ? ['rest', 'ready', 'stride', 'action'] : ['rest']) {
            field.render({
              index,
              variant,
              quality: 'portrait',
              pose,
              mode: 'new',
              uncover: false,
              skinDetail: true,
              focus: 0,
            })
            verify(active && variant !== 0, id + ' ' + pose)
          }
        }
      }
      // Make sure the last character's pose cannot leak into a comparison,
      // a mounted head, or lower-detail views using the same actor seed.
      for (const extra of [
        { skinDetail: false },
        { skinDetail: true, mode: 'old' },
        { mode: 'new', quality: 'model' },
        { quality: 'clay' },
        { quality: 'near' },
      ]) {
        field.render(extra)
        verify(false, JSON.stringify(extra))
      }
      return counters
    }, !referenceDir)
    assert.equal(report.posed, referenceDir ? 0 : 240)
    assert.equal(report.disabled, referenceDir ? 265 : 25)
    console.log('PASS face sampling in the live shader', report)
  },
  376,
  416,
)
