import { platePath, referenceDir } from '../fit/inputs.mjs'
// Check the offline comparison itself. The tests pair every embedded plate
// with its WebGL actor and look at the actual frame after moving the camera.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { inspect } from '../render.mjs'
import { root } from '../build.mjs'
import { readings } from '../fit/readings.mjs'
import { gates } from '../fit/gates.mjs'
import { cards } from '../catalog.mjs'
const edition = 'Faces.html'
const files = Object.keys(readings)
const settle = (page) =>
  page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
const state = (page) => page.evaluate(() => window.field.state)
const pct = async (page) => Number(await page.locator('#grip').getAttribute('aria-valuenow'))
async function checkGrid(page) {
  await settle(page)
  const issues = await page.evaluate(() => {
    const problems = []
    for (const el of document.querySelectorAll('header button,#tools button')) {
      if (el.id === 'base' && el.hidden) continue
      const box = el.getBoundingClientRect()
      if (
        box.left < 0 ||
        box.right > innerWidth ||
        box.bottom > innerHeight ||
        box.top < 0 ||
        !el.contains(document.elementFromPoint((box.left + box.right) / 2, (box.top + box.bottom) / 2))
      )
        problems.push(el.id || el.textContent)
    }
    const desk = document.querySelector('#desk').getBoundingClientRect()
    const live = document.querySelector('#stage').getBoundingClientRect()
    if (
      Math.abs(live.width - live.height * 0.75) > 1 ||
      live.left < desk.left - 1 ||
      live.right > desk.right + 1 ||
      live.top < desk.top - 1 ||
      live.bottom > desk.bottom + 1
    )
      problems.push('sculpt bounds')
    if (document.documentElement.scrollWidth > innerWidth + 1) problems.push('overflow')
    return problems
  })
  assert.deepEqual(issues, [], JSON.stringify(page.viewportSize()))
}
async function desktop({ page }) {
  assert.equal(await page.locator('#roll button').count(), files.length)
  await checkGrid(page)
  assert.ok(
    (await page.locator('#reference figcaption').innerText()).toLowerCase().startsWith(referenceDir ? 'astra' : 'clay'),
  )
  const observed = new Set()
  let peak = 0
  for (const [i, file] of files.entries()) {
    const stops = gates(readings[file])
    await page.locator('#roll button').nth(i).click()
    const snap = await page.evaluate(async () => {
      const pic = document.querySelector('#portrait')
      await pic.decode()
      const binary = Uint8Array.from(atob(pic.src.split(',')[1]), (c) => c.charCodeAt(0))
      const digest = await crypto.subtle.digest('SHA-256', binary)
      const hex = Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, '0')).join('')
      const canvas = document.querySelector('#stage')
      const gl = field.gl.getContext()
      const pixel = new Uint8Array(4)
      gl.readPixels(canvas.width >> 1, canvas.height >> 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel)
      const mesh = field.models()[1].d.loose.filter((x) => x.visible)
      return {
        selection: location.hash,
        hex,
        active: document.querySelectorAll('#roll [aria-current=true]').length,
        state: field.state,
        actor: field.cards[field.state.index][4],
        meshes: mesh.map((m) => m.name),
        triangles: mesh[0].geometry.index.count / 3,
        pixel: Array.from(pixel),
        error: gl.getError(),
      }
    })
    const ref = fs.readFileSync(platePath(file))
    assert.equal(snap.hex, createHash('sha256').update(ref).digest('hex'))
    assert.equal(snap.selection, '#' + file)
    assert.equal(snap.active, 1)
    assert.equal(snap.actor + (snap.state.variant ? '2' : ''), file)
    assert.equal(snap.actor, cards[snap.state.index][4])
    assert.equal(snap.state.yaw, 0)
    assert.equal(snap.state.height, stops[0].height)
    assert.equal(snap.state.quality, 'model')
    assert.equal(snap.meshes.length, 1, file)
    assert.match(snap.meshes[0], /^face\//)
    assert.ok(snap.triangles > 10000 && snap.triangles <= 250000, file)
    assert.ok(snap.pixel[3] > 192 && snap.pixel[0] > 0, file)
    assert.equal(snap.error, 0)
    peak = Math.max(peak, snap.triangles)
    observed.add(snap.hex)
    await page.keyboard.press('3')
    const { yaw, offset, height, pan } = await state(page)
    for (const [k, v] of Object.entries({ yaw, offset, height, pan })) assert.equal(v, stops[2][k])
    const error = await page.evaluate(() => {
      const img = document.querySelector('#portrait').getBoundingClientRect()
      const container = document.querySelector('#reference').getBoundingClientRect()
      return Math.abs(img.right - container.right)
    })
    assert.ok(error < 1)
    await page.keyboard.press('1')
  }
  assert.equal(observed.size, files.length)
  console.log('PASS', observed.size, 'plate checksums, live heads, front and profile cameras, peak', peak, 'triangles')
  await page.keyboard.press('ArrowRight')
  assert.equal((await state(page)).index, 3)
  await page.keyboard.press('w')
  assert.equal(await pct(page), 50)
  const box = await page.locator('#reference').boundingBox()
  const grip = await page.locator('#grip').boundingBox()
  await page.mouse.move(grip.x + 20, grip.y + 20)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.716, grip.y, { steps: 5 })
  await page.mouse.up()
  assert.equal(await pct(page), 72)
  await page.locator('#grip').focus()
  await page.keyboard.press('Home')
  assert.equal(await pct(page), 0)
  await page.keyboard.press('End')
  assert.equal(await pct(page), 100)
  await page.keyboard.press('2')
  assert.equal(await page.isHidden('#bar'), true)
  const before = await state(page)
  await page.keyboard.press('s')
  const clay = await state(page)
  assert.equal(clay.quality, 'clay')
  for (const k of ['yaw', 'height', 'pan', 'pitch', 'offset', 'index', 'variant']) assert.equal(clay[k], before[k])
  await page.keyboard.press('l')
  assert.equal((await state(page)).light, 1)
  const canvas = await page.locator('#stage').boundingBox()
  await page.mouse.move(canvas.x + 100, canvas.y + 132)
  await page.mouse.down()
  await page.mouse.move(canvas.x + 210, canvas.y + 196, { steps: 4 })
  await page.mouse.up()
  await settle(page)
  const rotated = await state(page)
  assert.notEqual(rotated.yaw, clay.yaw)
  assert.notEqual(rotated.pitch, clay.pitch)
  await page.keyboard.press('+')
  await settle(page)
  assert.ok((await state(page)).height < clay.height)
  await page.keyboard.press('r')
  assert.equal((await state(page)).height, clay.height)
  await page.keyboard.press('s')
  await page.reload()
  assert.equal(await page.locator('h1').textContent(), 'Legionary I')
  console.log('PASS offline wipe, switch materials, quarter turn, relight, orbit, zoom, reset and reload')
}
async function touch({ page }) {
  await checkGrid(page)
  assert.ok(await page.isVisible('#bar'))
  const driver = await page.context().newCDPSession(page)
  const fingers = (type, points) =>
    driver.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) })
  const start = await state(page)
  const box = await page.locator('#live').boundingBox()
  const centerX = box.x + box.width * 0.5,
    centerY = box.y + box.height * 0.41
  const spread = (r) => [
    [centerX - r, centerY],
    [centerX + r, centerY],
  ]
  await fingers('touchStart', spread(40))
  await fingers('touchMove', spread(84))
  await fingers('touchEnd', [])
  await settle(page)
  assert.ok((await state(page)).height < start.height * 0.7)
  await page.locator('#two').tap()
  await page.locator('#cast').tap()
  await page.locator('#next').tap()
  assert.equal((await state(page)).quality, 'clay')
  assert.equal((await state(page)).index, 15)
  await page.locator('#skin').tap()
  const viewports = [
    [320, 568],
    [375, 667],
    [430, 932],
    [744, 1080],
    [1024, 768],
    [844, 390],
    [640, 360],
    [568, 320],
  ]
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height })
    await checkGrid(page)
    await page.locator('#one').tap()
    await checkGrid(page)
    await page.locator('#two').tap()
  }
  console.log(
    'PASS touch pinch, material and plate changes, pair and wipe layouts on',
    viewports.length,
    'additional viewports',
  )
}
const only = process.argv[2]
if (!only || only === 'touch') await inspect(touch, 390, 844, 2, { hasTouch: true, isMobile: true }, edition)
if (!only || only === 'desktop') await inspect(desktop, 1440, 900, 1, {}, edition)
