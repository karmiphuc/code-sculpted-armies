// Toggle the actual browser texture on a live actor. An image comparison alone
// cannot detect a needless reassembly, a donor leak or stale per-head uniforms.
import assert from 'node:assert/strict'
import { cards, variations } from '../catalog.mjs'
import { referenceDir } from '../fit/inputs.mjs'
import { inspect } from '../render.mjs'

const available = !referenceDir
const detail = (page) => page.evaluate(() => field.state.skinDetail)
await inspect(
  async ({ page }) => {
    assert.equal(await detail(page), true)
    await page.keyboard.press('d')
    assert.equal(await detail(page), !available)
    await page.locator('#help').click()
    assert.equal(await page.isVisible('#finish'), available)
    if (available) await page.locator('#finish').click()
    else await page.keyboard.press('Escape')
    assert.equal(await detail(page), true)
    assert.equal(await page.isVisible('#guide'), false)
    await page.keyboard.press('v')
    await page.keyboard.press('d')
    assert.equal(await detail(page), !available)
    if (available) await page.keyboard.press('d')
    assert.equal(await detail(page), true)
    const [, , serial, , role] = cards[0]
    const cases = cards.flatMap((_, index) => [0, 1, 2, 3].map((variant) => [{ index, variant }, true]))
    // Deliberately disagree with the UI's variant. The explicit seed wins.
    cases.push(
      [{ index: 0, variant: 0, seed: variations[role][0] }, true, 1],
      [{ index: 0, variant: 1, seed: serial }, true, 0],
      [{ index: 0, variant: 0, quality: 'clay' }, false],
      [{ index: 0, variant: 0, quality: 'near' }, false],
      [{ index: 0, variant: 0, mode: 'old' }, false],
      [{ index: 0, variant: 0, quality: 'portrait', light: 1 }, true],
    )
    const counts = await page.evaluate(
      async ({ cases, available }) => {
        const gl = field.gl.getContext()
        const pixels = async () => {
          const w = gl.drawingBufferWidth,
            h = gl.drawingBufferHeight
          const data = new Uint8Array(w * h * 4)
          gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, data)
          return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data))).join('.')
        }
        const counts = { changed: 0, stable: 0 }
        const seen = new Map()
        for (const [extra, detailed, actualVariant] of cases) {
          const check = (valid, why) => {
            if (!valid) throw Error(why + ' ' + JSON.stringify(extra))
          }
          field.render({
            seed: undefined,
            quality: 'model',
            mode: 'new',
            pose: 'rest',
            uncover: true,
            focus: 0,
            light: 0,
            shift: 0,
            lift: 0,
            height: 37,
            yaw: -0.12,
            pitch: 0,
            pan: -0.7,
            ...extra,
            skinDetail: true,
          })
          const actor = field.models()[1]
          const after = await pixels()
          field.render({ skinDetail: false })
          const before = await pixels()
          const textures = field.gl.info.memory.textures
          field.render({ skinDetail: true })
          check((after !== before) === (available && detailed), 'wrong material')
          if (detailed && extra.light === undefined) {
            const key = extra.index + '/' + (actualVariant ?? extra.variant)
            if (extra.seed === undefined) seen.set(key, after)
            else check(seen.get(key) === after, 'explicit seed selected a different finish')
          }
          check((await pixels()) === after, 'failed to restore skin')
          check(field.models()[1] === actor, 'actor rebuilt on toggle')
          check(field.gl.info.memory.textures === textures, 'texture count grew')
          check(gl.getError() === 0, 'GL error')
          counts[after === before ? 'stable' : 'changed']++
        }
        return counts
      },
      { cases, available },
    )
    assert.equal(counts.changed, available ? 83 : 0)
    assert.equal(counts.stable, cases.length - counts.changed)
    console.log('PASS skin toggle, all 80 wearers and six controls,', counts)
  },
  512,
  544,
)
await inspect(
  async ({ page }) => {
    const base = page.locator('#base')
    assert.equal(await base.isVisible(), available)
    if (!available) return
    await base.tap()
    assert.equal(await detail(page), false)
    await page.locator('#cast').tap()
    await page.keyboard.press('s')
    assert.equal(await base.getAttribute('aria-pressed'), 'true')
    await page.keyboard.press('d')
    assert.equal(await detail(page), true)
    assert.equal(await page.locator('#skin').getAttribute('aria-pressed'), 'true')
    await page.evaluate(() => {
      location.hash = 'legionary2'
    })
    await page.waitForFunction(() => field.state.index === 3 && field.state.variant === 1)
    assert.equal(await base.isVisible(), true)
    await page.keyboard.press('d')
    assert.equal(await detail(page), false)
    await page.locator('#skin').tap()
    assert.equal(await detail(page), true)
    console.log('PASS mobile Before, After, Clay, D and alternate')
  },
  390,
  844,
  1,
  { hasTouch: true, isMobile: true },
  'Faces.html',
)
