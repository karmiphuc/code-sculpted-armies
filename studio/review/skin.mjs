// Two small article figures from the stock, source-only viewer. The second
// exposes the actual profile blend, including the slope and sill gates.
// The diagnostic shader exists only in a disposable copy under out/.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { cards } from '../catalog.mjs'
import { inspect } from '../render.mjs'
import { root } from '../paths.mjs'

const chapter = 'out/skin-study'
const folder = path.join(root, chapter)
const html = fs.readFileSync(path.join(root, 'Fieldbook.html'), 'utf8')
const start = 'const studioSurfaceAtlas='
const at = html.indexOf(start)
assert.ok(at > 0)
const atlas = JSON.parse(html.slice(at + start.length, html.indexOf(';\n', at)))
assert.deepEqual(atlas, { width: 704, height: 790, fields: null }, 'Build without reference images or maps first')
fs.mkdirSync(folder, { recursive: true })
const hook = 'kB.x*=1.46;'
assert.equal(html.split(hook).length, 2)
fs.writeFileSync(
  path.join(folder, 'mask.html'),
  html.replace(
    hook,
    hook + 'kC=mix(vec3(.113,.206,.231),vec3(2.64,.464,.046),smoothstep(.008,.39,turn));kT.xy=vec2(.5);kRough=.7;',
  ),
)

async function figure(file, records, headings, viewer) {
  await inspect(
    async ({ page }) => {
      await page.evaluate(() => document.body.classList.add('bare'))
      const views = []
      for (const [role, number, angle] of records) {
        const index = cards.findIndex((card) => card[4] === role)
        const pair = await page.evaluate(
          ({ index, variant, angle, diagnostic }) => {
            field.render({
              index,
              variant,
              pose: 'rest',
              light: 0,
              quality: 'portrait',
              mode: 'new',
              uncover: true,
              focus: 0,
              height: 34.2,
              shift: 0,
              lift: 0,
              pan: -0.7,
              offset: 0,
              skinDetail: false,
            })
            const actor = field.models()[1]
            const [x, y, z] = [2, 6, 10].map((i) => actor.d.B[48 + i])
            const yaw = Math.atan2(x, z) + angle
            const pitch = Math.atan2(y, Math.hypot(x, z)) * Math.cos(angle)
            // In this fixed 600 × 700 camera inspect two 20 px squares.
            // A changed screenshot alone would also pass a missing nose.
            const orange = (x, y) => {
              const gl = field.gl.getContext()
              const data = new Uint8Array(20 * 20 * 4)
              gl.readPixels(x, 700 - y - 20, 20, 20, gl.RGBA, gl.UNSIGNED_BYTE, data)
              let hits = 0
              for (let i = 0; i < data.length; i += 4)
                if (data[i] > 174 && data[i] > 1.45 * data[i + 1] && data[i] > 2 * data[i + 2]) hits++
              return hits
            }
            return [false, true].map((skinDetail) => {
              field.render({ yaw, pitch, skinDetail })
              if (diagnostic) {
                const cheek = orange(230, 368)
                const nose = orange(386, 369)
                if (skinDetail ? cheek > 8 || nose < 300 : cheek < 300)
                  throw Error('Wrong profile sampling, cheek ' + cheek + ', nose ' + nose)
              }
              if (field.models()[1] !== actor || field.gl.getContext().getError()) throw Error('Bad comparison')
              return field.gl.domElement.toDataURL('image/png')
            })
          },
          { index, variant: number - 1, angle, diagnostic: file === 'placement' },
        )
        assert.notEqual(pair[0], pair[1])
        views.push(
          '<div class="pair">' +
            pair.map((uri) => '<img src="' + uri + '">').join('') +
            '</div>' +
            '<p>' +
            cards[index][1] +
            '<span>Wearer ' +
            number +
            '</span></p>',
        )
      }
      await page.setViewportSize({ width: 908, height: 200 })
      await page.setContent(
        `<!doctype html><style>
      body{margin:0;background:#101c22;color:#f3efe8;padding:22px 24px 0}
      header,.pair{display:grid;grid-template-columns:1fr 1fr;gap:6px}
      header,span{font:500 17px Menlo,monospace;text-transform:uppercase;letter-spacing:.09em}
      header{color:#b7c6c6;padding-bottom:18px;text-align:center}
      header div+div,span{color:#eac490}
      img{display:block;width:100%;background:radial-gradient(ellipse at 47% 42%,#556868,#1c2b32)}
      p{margin:12px 0 23px;font:28px Georgia,serif;display:flex;align-items:center;justify-content:space-between}
    </style><header><div>` +
          headings.join('</div><div>') +
          '</div></header>' +
          views.join(''),
      )
      const height = await page.evaluate(async () => {
        await Promise.all(Array.from(document.images, (img) => img.decode()))
        await document.fonts.ready
        return document.documentElement.scrollHeight
      })
      await page.setViewportSize({ width: 908, height })
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
      await page.screenshot({ path: path.join(folder, file + '.jpg'), quality: 92 })
      console.log('PASS', file, records.length, 'source-only pairs')
    },
    600,
    700,
    1,
    {},
    viewer,
  )
}
await figure(
  'skin',
  [
    ['ironmonk', 3, 0],
    ['archer', 3, 0],
  ],
  ['Before', 'After'],
  'Fieldbook.html',
)
await figure('placement', [['leader', 4, -0.64]], ['Posed coordinates', 'Head coordinates'], chapter + '/mask.html')
