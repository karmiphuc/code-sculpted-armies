// Offline, gated Chrome. Capture the live, skinned models rather than post-process screenshots.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { launch } from '../skills/code-sculpted-armies/kit/tools/lab.mjs'
import { screen } from '../skills/code-sculpted-armies/kit/tools/gate.mjs'
import { root } from './paths.mjs'
export async function inspect(run, width = 960, height = 960, scale = 1, device = {}, edition = 'Fieldbook.html') {
  const leave = await screen()
  let browser
  try {
    browser = await launch()
    const ctx = await browser.newContext({
      ...device,
      offline: true,
      viewport: { width, height },
      deviceScaleFactor: scale,
    })
    const page = await ctx.newPage()
    const errors = []
    page.on('request', (r) => {
      if (/^https?:/.test(r.url())) errors.push('External request ' + r.url())
    })
    page.setDefaultTimeout(6000)
    page.on('pageerror', (e) => {
      errors.push(e.message)
      console.error('page', e.stack?.slice(0, 1100))
    })
    page.on('console', (m) => {
      if (m.type() === 'error') {
        errors.push(m.text())
        console.error(m.text().slice(0, 1600))
      }
    })
    await page.goto(pathToFileURL(path.join(root, edition)).href)
    if (!(await page.evaluate(() => !!window.field)) || errors.length) throw new Error(edition + ' did not load')
    const show = async (opt) => page.evaluate((o) => window.field.render(o), opt)
    const capture = async (file, opt = {}) => {
      const stats = await show(opt)
      fs.mkdirSync(path.dirname(file), { recursive: true })
      await page.screenshot({ path: file, ...(/\.jpg$/.test(file) ? { quality: 96 } : {}) })
      return stats
    }
    await run({ page, show, capture, errors })
    if (errors.length) throw Error(errors.length + ' browser errors')
  } finally {
    await browser?.close()
    leave()
  }
}
if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const [tag = 'test', ids = '0', options = '{}', res = '850x850'] = process.argv.slice(2)
  if (!/^[a-zA-Z0-9_-]+$/.test(tag) || !/^\d+(,\d+)*$/.test(ids)) throw Error('Choose a run name and numeric troop ids')
  const [w, h] = res.split('x').map(Number)
  if (![w, h].every((d) => Number.isInteger(d) && d >= 160 && d <= 4096))
    throw Error('Provide a viewport from 160 to 4096 pixels on each side')
  await inspect(
    async ({ page, capture }) => {
      await page.evaluate(() => document.body.classList.add('bare'))
      for (const id of ids.split(',')) {
        const opt = { index: +id, shift: 0, ...JSON.parse(options) }
        const record = await capture(path.join(root, 'out', tag, id + '.png'), opt)
        console.log(tag, id, record.map((q) => q.triangles).join(' -> '), record[1].parts.slice(0, 3).join(', '))
      }
    },
    w,
    h,
  )
}
