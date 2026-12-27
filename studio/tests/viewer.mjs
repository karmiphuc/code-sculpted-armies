// Exercise the shipped, offline HTML in a real WebGL browser. All the screen
// distances here are CSS pixels; compare the actual framebuffer at display DPI.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { inspect } from '../render.mjs'
import { cards } from '../catalog.mjs'
import { root } from '../build.mjs'

const screens = path.join(root, 'out/ui')
fs.mkdirSync(screens, { recursive: true })
const ready = async (page) => {
  await page.waitForFunction(
    () =>
      document.querySelector('#stage').width ===
      Math.floor(document.querySelector('#stage').clientWidth * Math.min(devicePixelRatio, 2)),
  )
  await page.waitForTimeout(220)
}
async function shot(page, name) {
  await ready(page)
  await page.screenshot({ path: path.join(screens, name + '.png') })
}
async function pixelTest(page) {
  const result = await page.evaluate(() => {
    const field = window.field,
      gl = field.gl.getContext(),
      w = gl.drawingBufferWidth,
      h = gl.drawingBufferHeight
    const wipe = 0.46
    const sample = (mode) => {
      field.render({ mode, wipe })
      const bytes = new Uint8Array(w * h * 4)
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, bytes)
      return bytes
    }
    const a = sample('old'),
      b = sample('new'),
      c = sample('split')
    let different = 0,
      wrong = 0,
      covered = 0,
      drift = 0
    const edge = Math.round(w * wipe)
    for (let i = 0; i < a.length; i += 4) {
      const x = (i / 4) % w
      if (Math.abs(x - edge) < 3) continue
      const expected = x < edge ? a : b
      let d = 0,
        delta = 0
      for (let j = 0; j < 4; j++) {
        d = Math.max(d, Math.abs(a[i + j] - b[i + j]))
        delta = Math.max(delta, Math.abs(expected[i + j] - c[i + j]))
      }
      if (d > 6) different++
      if (delta > 1) wrong++
      if (c[i + 3]) covered++
      drift = Math.max(delta, drift)
    }
    sample('new')
    return { pixels: w * h, different, covered, wrong, drift, error: gl.getError() }
  })
  assert.equal(result.error, 0)
  assert.ok(result.different / result.pixels > 0.018, 'same image on both sides')
  assert.ok(result.covered / result.pixels > 0.1, 'scene lost')
  console.log('Comparison framebuffer', JSON.stringify(result))
  assert.equal(result.wrong, 0, 'wipe differs from the two separate frames')
}
async function gallery(page, save = false) {
  await page.click('#browse')
  await page.waitForSelector('#gallery[open]')
  assert.equal(await page.locator('#roll button').count(), cards.length)
  assert.equal(await page.locator('#roll [aria-current=true]').count(), 1)
  const thumbs = await page.evaluate(async () => {
    const images = Array.from(document.querySelectorAll('#roll img'))
    await Promise.all(
      images.map((img) => {
        img.loading = 'eager'
        return img.decode()
      }),
    )
    return images.filter((i) => i.src.startsWith('data:image/jpeg;base64,') && i.naturalWidth >= 300).length
  })
  assert.equal(thumbs, cards.length)
  if (save) await shot(page, 'index')
  await page.locator('#roll button').nth(12).click()
  assert.equal(await page.locator('h1').innerText(), 'Halberdier')
  assert.equal(await page.locator('dialog[open]').count(), 0)
}
async function desktop({ page }) {
  const state = () => page.evaluate(() => window.field.state)
  const click = (selector) => page.click(selector)
  const press = (key) => page.keyboard.press(key)
  const focus = async () => page.focus('#stage')
  const m = page.mouse
  assert.equal(await page.title(), 'Rifleman · Fieldbook')
  await shot(page, 'desktop')
  await pixelTest(page)
  await click('[data-mode="split"]')
  await shot(page, 'split')
  const box = await page.locator('#handle').boundingBox()
  await m.move(box.x + box.width / 2, box.y + box.height / 2)
  await m.down()
  await m.move(432, 400, { steps: 6 })
  await m.up()
  assert.ok(Math.abs((await state()).wipe - 0.3) < 0.002)
  await page.focus('#handle')
  await press('End')
  assert.equal((await state()).wipe, 1)
  await press('Home')
  assert.equal((await state()).wipe, 0)
  await press('Shift+ArrowRight')
  assert.equal((await state()).wipe, 0.1)
  await focus()
  await press('c')
  assert.equal((await state()).mode, 'old')
  await press('c')
  assert.equal((await state()).mode, 'new')
  await press('ArrowLeft')
  assert.equal((await state()).index, cards.length - 1)
  await click('#next')
  assert.equal((await state()).index, 0)
  await click('#prev')
  assert.equal((await state()).index, cards.length - 1)
  await focus()
  await press('ArrowRight')
  assert.equal((await state()).index, 0)
  await click('#variant')
  assert.equal((await state()).variant, 1)
  await focus()
  await press('v')
  assert.equal((await state()).variant, 2)
  await press('ArrowRight')
  assert.equal((await state()).variant, 0)
  await press('ArrowLeft')
  assert.equal((await state()).variant, 2)
  await press('Shift+v')
  assert.equal((await state()).variant, 1)
  await press('Shift+v')
  assert.equal((await state()).variant, 0)
  await press('Shift+v')
  assert.equal((await state()).variant, 3)
  await press('v')
  assert.equal((await state()).variant, 0)
  const base = await state()
  await m.move(800, 450)
  await m.down()
  await m.move(904, 484, { steps: 4 })
  await m.up()
  assert.notEqual((await state()).yaw, base.yaw)
  assert.notEqual((await state()).pitch, base.pitch)
  await page.keyboard.down('Shift')
  await m.down()
  await m.move(806, 401, { steps: 4 })
  await m.up()
  await page.keyboard.up('Shift')
  assert.notEqual((await state()).offset, 0)
  await m.wheel(0, -128)
  await page.waitForFunction((h) => window.field.state.height < h, base.height)
  await click('#fit')
  for (const k of ['height', 'yaw', 'pitch', 'offset', 'pan']) assert.equal((await state())[k], base[k])
  await click('#closer')
  assert.ok((await state()).height < base.height)
  await click('#farther')
  assert.ok(Math.abs((await state()).height - base.height) < 0.001)
  await click('#light')
  assert.equal((await state()).light, 1)
  await focus()
  await press('l')
  assert.equal((await state()).light, 0)
  await press('Space')
  await page.waitForFunction((a) => window.field.state.yaw !== a, base.yaw)
  await click('#turn')
  assert.equal(await page.getAttribute('#turn', 'aria-pressed'), 'false')
  await focus()
  await press('r')
  for (const n of [2, 3, 4, 1]) {
    await press(String(n))
    assert.equal((await state()).focus, n - 1)
  }
  await page.selectOption('#detail', 'near')
  assert.equal((await state()).quality, 'near')
  await focus()
  await press('m')
  assert.equal((await state()).quality, 'portrait')
  await page.selectOption('#pose', 'ready')
  assert.equal((await state()).pose, 'ready')
  await page.selectOption('#pose', 'rest')
  await gallery(page, true)
  await click('#uncover')
  assert.equal((await state()).uncover, true)
  await focus()
  await press('h')
  assert.equal((await state()).uncover, false)
  await click('#uncover')
  await click('[data-focus="1"]')
  assert.equal((await state()).uncover, false)
  await click('#help')
  await page.waitForSelector('#guide[open]')
  await press('Escape')
  await page.waitForSelector('#guide', { state: 'hidden' })
  await click('[data-mode="split"]')
  const [download] = await Promise.all([page.waitForEvent('download'), click('#snapshot')])
  assert.equal(download.suggestedFilename(), 'fieldbook-halberdier-split-portrait.png')
  const stream = await download.createReadStream(),
    data = []
  for await (const chunk of stream) data.push(chunk)
  const png = Buffer.concat(data)
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  assert.equal(png.readUInt32BE(16), 1440)
  assert.equal(png.readUInt32BE(20), 900)
  assert.ok(png.length > 30000)
  console.log(
    'PASS offline desktop controls,',
    cards.length,
    'embedded previews, face cycling, keyboard, dialogs, camera, wipe and PNG export',
    png.length,
    'bytes',
  )
}

// Catch a blind helmet, bad role, hidden model, broken index or a growing
// geometry cache as the user moves through all four stances.
async function roster({ page }) {
  const result = await page.evaluate(async () => {
    const f = window.field,
      poses = ['rest', 'ready', 'stride', 'action']
    document.body.classList.add('bare')
    let total = 0,
      peak = 0,
      triangles = 0
    const states = [],
      issues = []
    for (const [index, card] of f.cards.entries())
      for (const pose of poses) {
        const models = f.render({
          index,
          pose,
          focus: 2,
          yaw: -0.33,
          pitch: 0.083,
          height: 260,
          shift: 0,
          lift: 0,
          pan: 0,
          quality: 'portrait',
          mode: 'new',
          uncover: false,
        })
        const [old, newer] = models
        const memory = f.gl.info.memory.geometries
        const pair = f.models()
        if (!newer.parts.some((p) => p.startsWith('face/'))) issues.push([card[1], pose, 'missing face'])
        if (old.anchor.some((v, i) => Math.abs(v - newer.anchor[i]) > 0.001))
          issues.push([card[1], pose, 'poses differ'])
        if (newer.triangles < 20000 || newer.triangles > 250000 || old.triangles < 5000)
          issues.push([card[1], pose, 'triangle budget', old.triangles, newer.triangles])
        for (const model of pair) {
          if (!model.actor || model.d.loose.some((m) => !m.geometry.attributes.position.array.every(Number.isFinite)))
            issues.push([card[1], pose, 'mesh'])
          if (model.d.B.some((v) => !Number.isFinite(v))) issues.push([card[1], pose, 'skeleton'])
        }
        for (const value of [newer.fit.width, newer.fit.height, newer.fit.depth]) {
          if (!Number.isFinite(value) || value < 12 || value > 800) issues.push([card[1], pose, 'bound', value])
        }
        peak = Math.max(peak, memory)
        triangles = Math.max(triangles, newer.triangles)
        states.push([card[1], pose, newer.triangles, old.triangles, memory])
        total++
      }
    for (const [index, card] of f.cards.entries()) {
      const [a, b] = f.render({ index, pose: 'rest', focus: 0, uncover: true, mode: 'split', height: 46 })
      if (f.models().some((m) => m.d.loose.some((q) => q.visible && !/^(face|body|bare|worker)\//.test(q.name))))
        issues.push([card[1], 'head gear still visible'])
      if (a.triangles >= b.triangles) issues.push([card[1], 'no detail'])
    }
    // All four portraits come from real heads with the same hat, tunic
    // and carried kit. Compare exact keys so a changed outfit fails the test.
    const faces = []
    const headsByForm = new Map()
    const shape = async () => {
      // Compare positions only. Quantise to 1 mm to ignore changes to ink,
      // hair colour and roundoff. The first rows include the jaw and lips.
      const mesh = f.models()[1].d.loose.find((q) => q.name.startsWith('face/'))
      const pos = mesh.geometry.attributes.position
      const xyz = Int16Array.from(pos.array.subarray(0, 9408), (x) => Math.round(x * 10))
      const digest = await crypto.subtle.digest('SHA-256', xyz)
      return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
    }
    for (const [index, card] of f.cards.entries()) {
      const heads = new Set()
      let reference
      for (let variant = 0; variant < 4; variant++) {
        const [a, b] = f.render({
          index,
          variant,
          pose: 'rest',
          mode: 'new',
          focus: 0,
          uncover: false,
          quality: 'portrait',
          height: 60,
        })
        const key = b.parts.find((k) => k.startsWith('face/'))
        if (!key || !a.parts.includes(key)) issues.push([card[1], variant, 'face mismatch'])
        heads.add(key)
        const dress = b.parts.filter((k) => /^(body|head|worker|whead|back)\//.test(k)).join(' ')
        if (!variant) reference = dress
        if (!dress || dress !== reference) issues.push([card[1], variant, 'outfit changed', reference, dress])
        if (a.anchor.some((v, i) => Math.abs(v - b.anchor[i]) > 0.001))
          issues.push([card[1], variant, 'different poses'])
        if (!b.triangles || b.triangles > 250000) issues.push([card[1], variant, 'triangle count'])
        peak = Math.max(peak, f.gl.info.memory.geometries)
        triangles = Math.max(triangles, b.triangles)
        const signature = await shape()
        if (headsByForm.has(signature))
          issues.push([card[1], variant, 'repeated facial geometry', headsByForm.get(signature)])
        headsByForm.set(signature, [card[1], variant])
        faces.push([card[1], variant, key, b.triangles, signature])
      }
      if (heads.size !== 4) issues.push([card[1], 'repeated face', Array.from(heads)])
    }
    // Revisit every sitter in reverse, now without helmet, cloak or weapon.
    // A different mesh cache order must not change the face under the helmet.
    const uncovered = []
    for (const [index, card] of [...f.cards.entries()].reverse()) {
      for (let variant = 3; variant >= 0; variant--) {
        const [, b] = f.render({ index, variant, pose: 'rest', mode: 'split', uncover: true })
        if ((await shape()) !== faces[index * 4 + variant][4])
          issues.push([card[1], variant, 'facial geometry changed with equipment'])
        for (const model of f.models()) {
          for (const mesh of model.d.loose) {
            if (!mesh.visible) continue
            if (!/^(face|body|bare|worker)\//.test(mesh.name))
              issues.push([card[1], variant, 'gear still visible', mesh.name])
            if (!mesh.geometry.attributes.position.array.every(Number.isFinite))
              issues.push([card[1], variant, 'non-finite uncovered mesh'])
          }
        }
        if (b.triangles < 15000 || b.triangles > 250000) issues.push([card[1], variant, 'uncovered triangle budget'])
        peak = Math.max(peak, f.gl.info.memory.geometries)
        triangles = Math.max(triangles, b.triangles)
        uncovered.push([card[1], variant, b.triangles])
      }
    }
    const memory = f.gl.info.memory.geometries
    return { total, states, peak, memory, triangles, issues, faces, uncovered, uniqueShapes: headsByForm.size }
  })
  fs.writeFileSync(path.join(root, 'out/logs/poses.json'), JSON.stringify(result, null, 2) + '\n')
  assert.deepEqual(result.issues, [])
  assert.equal(result.uniqueShapes, cards.length * 4)
  assert.equal(result.uncovered.length, cards.length * 4)
  assert.ok(result.peak < 72, 'geometry cache grew')
  console.log(
    'PASS',
    result.total,
    'paired pose builds,',
    result.uncovered.length,
    'uncovered pairs and',
    result.faces.length,
    'appearance pairs, peak',
    result.peak,
    'GPU geometries,',
    result.triangles,
    'max visible triangles',
  )
}
async function controlsFit(page) {
  const issues = await page.evaluate(() => {
    const items = [...document.querySelectorAll('main button,main .value,#name,.brand')].filter(
      (x) => x.id !== 'handle' && x.getClientRects().length,
    )
    const out = []
    for (let i = 0; i < items.length; i++) {
      const a = items[i],
        r = a.getBoundingClientRect(),
        name = a.id || a.textContent.trim().slice(0, 18)
      if (r.left < -0.1 || r.right > innerWidth + 0.1 || r.top < -0.1 || r.bottom > innerHeight + 0.1)
        out.push([name, 'overflow', r.x, r.y, r.right, r.bottom])
      if (!a.matches('h1,.brand') && !a.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)))
        out.push([name, 'hidden hit point'])
      for (const b of items.slice(i + 1)) {
        const q = b.getBoundingClientRect()
        if (
          Math.min(r.right, q.right) - Math.max(r.left, q.left) > 1 &&
          Math.min(r.bottom, q.bottom) - Math.max(q.top, r.top) > 1
        )
          out.push([name, b.id || b.textContent.trim().slice(0, 15), 'overlap'])
      }
    }
    return out
  })
  return issues
}
async function touch({ page }) {
  const tap = async (sel) => page.locator(sel).tap()
  await shot(page, 'mobile')
  await pixelTest(page)
  await tap('[data-mode="split"]')
  await shot(page, 'mobile-split')
  await tap('[data-mode="new"]')
  await tap('#next')
  assert.equal(await page.locator('h1').innerText(), 'Huscarl')
  await shot(page, 'mobile2')
  await tap('[data-focus="2"]')
  await shot(page, 'mobile3')
  await tap('#uncover')
  assert.equal(await page.evaluate(() => window.field.state.uncover), true)
  const start = await page.evaluate(() => window.field.state.height)
  // Use real browser touch contacts so gesture capture and cancellation run.
  const driver = await page.context().newCDPSession(page)
  const fingers = (type, points) =>
    driver.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) })
  await fingers('touchStart', [
    [144, 305],
    [224, 305],
  ])
  await fingers('touchMove', [
    [112, 296],
    [254, 314],
  ])
  await fingers('touchEnd', [])
  assert.ok((await page.evaluate(() => window.field.state.height)) < start * 0.8)
  await tap('#fit')
  await tap('#variant')
  assert.equal(await page.evaluate(() => window.field.state.variant), 1)
  await tap('#uncover')
  await gallery(page)
  const sizes = [
    [320, 568],
    [360, 740],
    [390, 844],
    [412, 915],
    [768, 1024],
    [844, 390],
    [667, 375],
    [1024, 768],
    [1366, 768],
    [1440, 900],
  ]
  const errors = []
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height })
    await ready(page)
    await page.evaluate(() => {
      const btn = document.querySelector('#roll').children[7]
      document.querySelector('#browse').click()
      btn.click()
      document.querySelector('[data-mode="split"]').click()
      const select = document.querySelector('#detail')
      select.value = 'near'
      select.dispatchEvent(new Event('change'))
    })
    const problems = await controlsFit(page)
    if (problems.length) errors.push([width, height, problems])
    if (problems.length || width === 390 || width === 844)
      await page.screenshot({ path: path.join(screens, 'layout-' + width + '.jpg'), quality: 89 })
  }
  assert.deepEqual(errors, [])
  console.log(
    'PASS touch pinch and navigation, no control collisions across',
    sizes.length,
    'layouts from 320 to 1440 pixels',
  )
}
fs.mkdirSync(path.join(root, 'out/logs'), { recursive: true })
const only = process.argv[2]
if (!only || only === 'desktop') await inspect(desktop, 1440, 900)
if (!only || only === 'roster') await inspect(roster, 520, 640)
if (!only || only === 'touch') await inspect(touch, 390, 844, 2, { isMobile: true, hasTouch: true })
