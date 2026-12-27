// Side-by-side proof prints made directly from paired WebGL draws.
import path from 'node:path'
import fs from 'node:fs'
import { inspect } from '../render.mjs'
import { root } from '../build.mjs'
const quick = process.argv.includes('--draft')
const dir = path.join(root, quick ? 'out/plates' : 'Review')
fs.mkdirSync(dir, { recursive: true })
const sheets = [
  {
    file: 'Portraits',
    title: 'Portrait studies',
    note: 'Matched poses, lighting and lenses',
    shots: [
      [0, 'Rifleman', -0.415, 42.5, -1.36],
      [2, 'Swordsman', -0.49, 42, -1],
      [4, 'Squad leader', 0.17, 46, -1.28],
      [1, 'Huscarl', -0.26, 51, -3.7],
    ],
  },
  {
    file: 'Helmets',
    title: 'Helmets and collars',
    note: 'Details at inspection distance',
    shots: [
      [12, 'Visor and bevor', -0.26, 49, 0],
      [3, 'Cheek guards and crest', -0.993, 60, 4.37],
      [14, 'Bear hood', 0.055, 55, 4],
      [13, 'Morion and linen ruff', 0.18, 56, 1],
    ],
  },
  {
    file: 'Equipment',
    title: 'Equipment and dress',
    note: 'Finishing the uniform at close range',
    shots: [
      [7, 'Visor and headset', -0.63, 39, -1],
      [10, 'Crossed collar and beads', -0.43, 48, 13.1, 1, 0.12],
      [0, 'Webbing and gloves', -0.8, 78, -5.6, 1, 0.189],
      [0, 'Laces and sole', -0.58, 37, -2, 3, 0.226],
    ],
  },
  {
    file: 'Uncovered',
    title: 'Under the helmet',
    note: 'Equipment hidden on both sides',
    shots: [
      [6, 'Marksman', -0.37, 36, -0.9],
      [8, 'Rocket gunner', 0.29, 40, -0.6],
      [3, 'Legionary', -0.54, 40, 0.2],
      [12, 'Halberdier', 0.24, 40, 0.1],
    ],
    uncover: true,
  },
  {
    file: 'Fieldkit',
    title: 'Cloth and metal',
    note: 'Equipment on four more members of the roster',
    shots: [
      [16, 'Roll, buckle and pan', -2.79, 82, 6.4, 1, 0.261],
      [17, 'Great helm', -0.39, 57, 2.1],
      [18, 'Turban and scarf', -0.45, 53, -1.68],
      [19, 'Bound linen veil', 0.143, 52, -0.48],
    ],
  },
  {
    file: 'InMotion',
    title: 'In motion',
    note: 'Matched moments from four movements',
    shots: [
      [14, 'Twin axes', 0.37, 234, -4, 2, 0.108, 'action'],
      [5, 'On the radio', -0.93, 256, -6, 2, 0.15, 'action'],
      [2, 'Blade ready', 0.16, 243, -4, 2, 0.12, 'ready'],
      [0, 'In stride', -1.27, 217, -3, 2, 0.09, 'stride'],
    ],
  },
  {
    file: 'Profile',
    title: 'Faces in profile',
    note: 'A second angle on hair and headgear',
    shots: [
      [1, 'Bound mail and wing', 1.04, 66, 3.5, 0, 0.11, 'rest', false],
      [8, 'Cheek and sideburn', -1.04, 40, -1.89],
      [19, 'Braided crown', 1.96, 42, -1.47],
      [4, 'Ear and jaw', -1.27, 39, -1.7],
    ],
    uncover: true,
  },
]
const W = 610,
  H = 666,
  S = quick ? 0.4 : 1
await inspect(
  async ({ page }) => {
    await page.evaluate(() => document.body.classList.add('bare'))
    for (const [pageNumber, sheet] of sheets.entries()) {
      const image = await page.evaluate(
        ({ W, H, S, sheet, pageNumber, num }) => {
          const f = window.field
          const canvas = document.createElement('canvas')
          const m = 70,
            gap = 53,
            seam = 5,
            top = 177,
            row = 94
          const width = 2 * m + 4 * W + 2 * seam + gap,
            height = top + 2 * (H + row) + 54
          canvas.width = Math.round(width * S)
          canvas.height = Math.round(height * S)
          const ctx = canvas.getContext('2d')
          ctx.scale(S, S)
          ctx.imageSmoothingQuality = 'high'
          const src = document.querySelector('#stage')
          const ink = '#f2ede2',
            gold = '#dfb675',
            grey = '#a8bbbd'
          const sans = '-apple-system,BlinkMacSystemFont,Arial,sans-serif'
          const serif = 'Baskerville,Georgia,serif'
          const mono = 'Menlo,Consolas,monospace'
          const label = (text, x, y, font, color = ink, align = 'left') => {
            ctx.font = font
            ctx.fillStyle = color
            ctx.textAlign = align
            ctx.fillText(text, x, y)
          }
          const rect = (x, y, w, h, colour) => {
            ctx.fillStyle = colour
            ctx.fillRect(x, y, w, h)
          }
          const num2 = (i) => ('0' + (i + 1)).slice(-2)
          rect(0, 0, width, height, '#0c161b')
          ctx.save()
          ctx.translate(m, 43)
          ctx.scale(1.64, 1.64)
          ctx.fillStyle = gold
          for (const path of document.querySelectorAll('.crest path')) ctx.fill(new Path2D(path.getAttribute('d')))
          ctx.restore()
          label('F I E L D B O O K', m + 81, 83, '600 26px ' + sans)
          rect(m + 338, 48, 1, 47, '#3d5257')
          label(sheet.title, m + 389, 98, 'normal 70px ' + serif)
          label('STUDY   ' + num2(pageNumber) + '   /   ' + num2(num - 1), width - m, 67, '24px ' + mono, gold, 'right')
          label(sheet.note, width - m, 116, '30px ' + sans, grey, 'right')
          rect(m, top - 18, width - 2 * m, 1, '#40555a')
          for (const [
            j,
            [index, name, yaw, size, pan, focus = 0, pitch = 0.041, pose = 'rest', uncover = sheet.uncover],
          ] of sheet.shots.entries()) {
            const x = m + (j % 2) * (2 * W + seam + gap),
              y = top + row + (j >> 1) * (H + row)
            const end = x + W * 2 + seam
            label(num2(index), x, y - 33, '27px ' + mono, gold)
            label(name, x + 58, y - 30, 'normal 42px ' + serif)
            const [realm, title] = f.cards[index]
            const group = title === name ? realm : realm + '  /  ' + title
            label(group.toUpperCase(), end, y - 34, '23px ' + mono, grey, 'right')
            for (const [side, mode] of ['old', 'new'].entries()) {
              const left = x + side * (W + seam)
              f.render({
                index,
                mode,
                height: size,
                pan,
                focus,
                yaw,
                pitch,
                shift: 0,
                lift: 0,
                offset: 0,
                pose,
                light: 0,
                uncover: !!uncover,
                quality: 'portrait',
              })
              const bg = ctx.createRadialGradient(
                left + W * 0.54,
                y + H * 0.45,
                0,
                left + W * 0.54,
                y + H * 0.45,
                H * 0.78,
              )
              bg.addColorStop(0, '#576766')
              bg.addColorStop(0.58, '#304247')
              bg.addColorStop(1, '#19282e')
              rect(left, y, W, H, bg)
              ctx.drawImage(src, left, y, W, H)
              const shadow = ctx.createLinearGradient(0, y + H - 85, 0, y + H)
              shadow.addColorStop(0, '#0b111500')
              shadow.addColorStop(1, '#0b1115db')
              rect(left, y + H - 85, W, 85, shadow)
              rect(left + 22, y + H - 38, 19, 3, side ? gold : grey)
              label(side ? 'STUDIO' : 'ORIGINAL', left + 56, y + H - 27, '600 22px ' + mono, side ? gold : ink)
            }
          }
          return canvas.toDataURL('image/jpeg', 0.967).split(',')[1]
        },
        { sheet, pageNumber, num: sheets.length, W, H, S },
      )
      const data = Buffer.from(image, 'base64')
      fs.writeFileSync(path.join(dir, sheet.file + '.jpg'), data)
      console.log(sheet.file, data.length, 'bytes')
    }
  },
  W,
  H,
  quick ? 1 : 2,
)
