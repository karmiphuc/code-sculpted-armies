// A blind A/B test from two folders of pictures with the same names: node bench/pair.mjs OLD NEW [--out DIR]
// DIR/judge is for the critic: pictures and a page, sides shuffled. DIR/key.json says which is which, so keep it to yourself.
import fs from 'node:fs'
import path from 'node:path'
import { randomInt } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import { die, options, writeJson } from './lib.mjs'

const STYLE =
  'body{font:16px system-ui;margin:24px;background:#1c1c1a;color:#eee}div{display:grid;grid-template-columns:1fr 1fr;gap:12px}figure{margin:0}img{width:100%}'

// sides: { name: folder, name: folder }. Returns the key: { 1: { picture, left: name, right: name } }
export function blindPairs(sides, out, use = () => true) {
  const [one, two] = Object.keys(sides)
  for (const folder of Object.values(sides)) if (!fs.existsSync(folder)) die(`no folder ${folder}`)
  const isPicture = (f) => /\.(jpe?g|png|webp)$/i.test(f)
  const inBoth = (f) => isPicture(f) && fs.existsSync(path.join(sides[two], f)) && use(f)
  const names = fs.readdirSync(sides[one]).filter(inBoth).sort()
  if (!names.length) die('No pictures with the same name in both folders.')

  fs.mkdirSync(out, { recursive: true })
  for (const f of fs.readdirSync(out)) if (/^\d+-(left|right)\.\w+$/.test(f)) fs.rmSync(path.join(out, f))
  // Each side gets half of the pairs, in random order. Pure chance can put one kit on the same side all the time
  const swaps = names.map((_, i) => i % 2 === 0)
  for (let i = swaps.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[swaps[i], swaps[j]] = [swaps[j], swaps[i]]
  }
  if (randomInt(2)) swaps.forEach((swap, i) => (swaps[i] = !swap))
  const key = {}
  const sections = names.map((picture, i) => {
    const n = i + 1
    const [left, right] = swaps[i] ? [two, one] : [one, two]
    key[n] = { picture, left, right }
    const figure = (side, name) => {
      const file = `${n}-${side}${path.extname(picture)}`
      const target = path.join(out, file)
      // Written anew with one date for all: a copy would keep its date and tell which side is older
      fs.writeFileSync(target, fs.readFileSync(path.join(sides[name], picture)))
      fs.utimesSync(target, 1e9, 1e9)
      return `<figure><img src="${file}"><figcaption>${side}</figcaption></figure>`
    }
    return `<section><h2>${n}</h2><div>${figure('left', left)}${figure('right', right)}</div></section>`
  })
  fs.writeFileSync(
    path.join(out, 'pair.html'),
    `<!doctype html><meta charset="utf-8"><title>Which is better?</title><style>${STYLE}</style><h1>Which is better, left or right?</h1>${sections.join('\n')}\n`,
  )
  return key
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const opt = options(['out'])
  const [one, two, ...rest] = opt.words
  const out = opt.out ?? 'out/pair'
  if (!one || !two || rest.length) die('node bench/pair.mjs OLD NEW [--out DIR]')
  const key = blindPairs({ old: one, new: two }, path.join(out, 'judge'))
  writeJson(path.join(out, 'key.json'), key)
  console.log(
    `${Object.keys(key).length} pairs in ${path.join(out, 'judge')}. The key is ${path.join(out, 'key.json')}.`,
  )
}
