// Does any file declare a top-level name that another file already has? node tools/names.mjs [src] [file part]
// All src files share one scope, and there a second var silently overwrites the first. The engine finds them itself: with let in the
// place of var and function in one file, a name that stands anywhere else is a syntax error. Nothing is run, only read.
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
const dir = process.argv[2] || 'src', part = process.argv[3] || '', files = fs.readdirSync(dir).filter((f) => /^0.*\.js$/.test(f)).sort(), text = files.map((f) => fs.readFileSync(path.join(dir, f), 'utf8')), strict = (t) => t.replace(/^  var (?=[\w$])/gm, '  let ').replace(/^  (async )?function(\*?) ([\w$]+)\(/gm, (m, a, s, n) => `  let ${n} = ${a || ''}function${s} (`)
const reads = (list) => { try { new vm.Script(list.join('\n')); return '' } catch (e) { return e instanceof SyntaxError ? e.message : String(e) } }
// The function that 09-main.js closes is opened in the page itself
reads(text) && (text[0] = '(()=>{' + text[0])
const plain = reads(text)
if (plain) { console.log('the source itself does not read:', plain); process.exit(2) }
let bad = 0
files.forEach((f, i) => {
  if (part && !f.includes(part)) return
  let mine = strict(text[i]); const seen = new Set()
  for (let n = 0; n < 40; n++) {
    const e = reads(text.map((t, k) => k === i ? mine : t)), name = /'([\w$]+)' has already been declared/.exec(e)?.[1]
    if (!name) { if (e) console.log(f, 'cannot be tested:', e); break }
    if (seen.has(name)) { console.log(f, name, '(cannot be set aside, the rest is not tested)'); break }
    seen.add(name), bad++; console.log(f, 'declares', name, 'again; also in', files.filter((q, k) => k !== i && new RegExp(`(?:var|let|const|,|function|class)\\s*${name.replace(/\$/g, '\\$')}\\s*[=(,;{]`).test(text[k])).join(' ') || '(the same file)')
    mine = mine.replace(new RegExp(`(^  let |, )${name.replace(/\$/g, '\\$')}(?=\\s*[=,;])`, 'm'), `$1${name}_${n}_twice`)
  }
})
// A shader value is an object { value } that somebody must feed. One that is written but is no such object, or that starts at a
// number and is never written, is the trace of a renaming that hit too much or too little
const whole = text.join('\n').replace(/^\s*\/\/.*$/gm, ''), given = new Set([...whole.matchAll(/(?:var |, |let |const )(kn[A-Z]\w*) = \{ value: /g)].map((m) => m[1])), fed = new Set([...whole.matchAll(/\b(kn[A-Z]\w*)\.value\s*(?:[+\-*]|\|\||\?\?|&&)?=(?!=)/g)].map((m) => m[1]))
for (const n of fed) given.has(n) || (bad++, console.log(n, 'is fed as a shader value but is none'))
for (const n of given) fed.has(n) || (bad++, console.log(n, 'is a shader value that nobody feeds'))
console.log(bad ? bad + ' faults of names' : 'no name is declared twice')
