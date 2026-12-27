// Build every preview from the same offline renderer as the two viewers.
// Render front and profile in neutral clay when no diptychs were supplied.
// The left image is an inspection aid, never evidence of a likeness.
import fs from 'node:fs'
import { inspect } from '../render.mjs'
import { portraits } from '../catalog.mjs'
import { platePath, proofDir, referenceDir } from '../fit/inputs.mjs'

export async function previews(edition, plates) {
  const thumbs = []
  await inspect(
    async ({ page, show }) => {
      await page.evaluate(() => document.body.classList.add('bare'))
      for (const [index, [yaw, size, delta]] of portraits.entries()) {
        await show({
          index,
          variant: 0,
          yaw,
          pitch: 0.05,
          height: size * 0.89,
          pan: delta + 2.2,
          shift: 0,
          lift: 0,
          mode: 'new',
        })
        const shot = await page.screenshot({ type: 'jpeg', quality: 87 })
        thumbs.push('data:image/jpeg;base64,' + shot.toString('base64'))
      }
      if (referenceDir) return
      fs.mkdirSync(proofDir, { recursive: true })
      await page.setViewportSize({ width: 576, height: 768 })
      for (const { file, index, variant, stops } of plates) {
        const jpeg = await page.evaluate(
          ({ index, variant, stops }) => {
            const source = document.getElementById('stage')
            const sheet = document.createElement('canvas')
            sheet.width = 1152
            sheet.height = 768
            const ctx = sheet.getContext('2d')
            for (const [col, stop] of [0, 2].entries()) {
              field.render({
                ...stops[stop],
                index,
                variant,
                mode: 'new',
                pose: 'rest',
                focus: 0,
                uncover: true,
                quality: 'clay',
                light: 0,
                shift: 0,
                lift: 0,
              })
              if (source.width !== 576 || source.height !== 768) throw Error('Unexpected clay frame size')
              const bg = ctx.createRadialGradient(288, 337, 0, 288, 337, 538)
              bg.addColorStop(0, '#536062')
              bg.addColorStop(1, '#141e24')
              ctx.fillStyle = bg
              ctx.fillRect(0, 0, 576, 768)
              ctx.drawImage(source, 0, 0)
              if (!col) ctx.translate(576, 0)
            }
            return sheet.toDataURL('image/jpeg', 0.92).split(',')[1]
          },
          { index, variant, stops },
        )
        fs.writeFileSync(platePath(file), Buffer.from(jpeg, 'base64'))
      }
    },
    384,
    300,
    1,
    {},
    edition,
  )
  return thumbs
}
