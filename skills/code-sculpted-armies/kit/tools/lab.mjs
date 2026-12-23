// Drive a debug build in real Chrome with the GPU on. import { open } from './lab.mjs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { root } from './core.mjs'
import { screen } from './gate.mjs'
// One place that starts the browser: the installed Chrome, or the program CHROME_PATH names
export async function launch() {
  const { chromium } = await import('playwright-core')
  const where = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }
  return chromium.launch({ ...where, args: ['--enable-gpu', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : []), '--ignore-gpu-blocklist', '--mute-audio', '--disable-background-networking', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] })
}
export const python = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3')
export function build(out = 'out/debug.html', src = 'src') {
  execFileSync(python, ['tools/build.py', out, '--debug', '--src', path.resolve(root, src)], { cwd: root })
  return path.resolve(root, out)
}
// The title screen is skipped unless title: true, so tests start in the game as before.
export async function open({ file, width = 1440, height = 900, storage = {}, title = false } = {}) {
  const leave = await screen()
  const browser = await launch()
  browser.on('disconnected', leave)
  const ctx = await browser.newContext({ offline: true, viewport: { width, height } })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => { errors.push(e.message); console.error('PAGEERROR', e.message) })
  page.on('console', (m) => m.type() === 'error' && (errors.push(m.text()), console.error('CONSOLE', m.text())))
  if (Object.keys(storage).length) await page.addInitScript((s) => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v) }, storage)
  await page.goto(pathToFileURL(file).href + (title ? '' : '#notitle'))
  await page.waitForFunction(() => window.lab && document.getElementById('veil')?.hidden, null, { timeout: 60000 })
  const shot = async (name, opt = {}) => {
    const f = path.resolve(root, 'shots', name); fs.mkdirSync(path.dirname(f), { recursive: true })
    await page.screenshot({ path: f, ...(f.endsWith('.jpg') ? { quality: 90, type: 'jpeg' } : {}), ...opt }); return f
  }
  return { browser, page, errors, shot, X: (code) => page.evaluate((c) => window.X(c), code), close: () => browser.close() }
}
