// Is the repository whole? Quick checks without a browser: node scripts/validate.mjs [--freeze]
// --freeze writes the fingerprint of kit/src and the baseline again. Only when the owner has approved a new state.
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const skill = path.join(root, 'skills/code-sculpted-armies')
const freeze = path.join(skill, 'bench/kit.sha256.json')
const problems = []
const fail = (text) => problems.push(text)
const read = (file) => fs.readFileSync(file, 'utf8')

// Without git (a downloaded ZIP) every file counts, except the folders git would leave out
function allFiles() {
  const left = /(^|\/)(\.git|node_modules|out|shots)(\/|$)/
  const every = fs.readdirSync(root, { recursive: true }).map((f) => f.replaceAll('\\', '/'))
  return every.filter((f) => !left.test(f) && fs.statSync(path.join(root, f)).isFile())
}
const git = spawnSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: root, encoding: 'utf8' })
const tracked = git.status === 0 && fs.existsSync(path.join(root, '.git')) ? git.stdout.split('\n') : allFiles()
const files = tracked.filter((f) => f && fs.existsSync(path.join(root, f)))

// 1. Kit and baseline are frozen: every file has the fingerprint it had when the owner approved it
function hash(file) {
  const bytes = fs.readFileSync(file)
  const content = file.endsWith('.jpg') ? bytes : bytes.toString('utf8').replaceAll('\r\n', '\n')
  return crypto.createHash('sha256').update(content).digest('hex')
}
const inFolder = (folder) => fs.readdirSync(path.join(skill, folder)).map((f) => `${folder}/${f}`)
const approved = [...inFolder('kit/src'), ...inFolder('baseline'), 'bench/baseline.json'].sort()
const now = Object.fromEntries(approved.map((f) => [f, hash(path.join(skill, f))]))
if (process.argv.includes('--freeze')) {
  fs.writeFileSync(freeze, JSON.stringify(now, null, 1) + '\n')
  console.log(`fingerprint of ${approved.length} files written`)
}
const frozen = JSON.parse(read(freeze))
for (const f of new Set([...Object.keys(frozen), ...approved]))
  if (frozen[f] !== now[f]) fail(`${f} is not in its approved state`)

// 2. Every script can be parsed
for (const f of files.filter((f) => /\.(mjs|js)$/.test(f) && !f.includes('/kit/src/'))) {
  const run = spawnSync(process.execPath, ['--check', path.join(root, f)], { encoding: 'utf8' })
  if (run.status) fail(`${f} cannot be parsed: ${run.stderr.split('\n').slice(0, 3).join(' ')}`)
}

// 3. Files that the documents and tools name are there
const pattern =
  /(?:^|[\s`'"(])((?:docs|tools|bench|references|baseline|scripts|kit|src)\/[\w./-]+\.(?:md|mjs|json|js|py|jpg|webp|html))(?![\w])/g
for (const f of files.filter((f) => /\.(md|mjs|py)$/.test(f))) {
  const bases = [root, path.dirname(path.join(root, f)), skill, path.join(skill, 'kit')]
  for (const [, name] of read(path.join(root, f)).matchAll(pattern)) {
    if (/REALM|NAME|TAG|\/runs\//.test(name)) continue
    if (!bases.some((b) => fs.existsSync(path.join(b, name)))) fail(`${f} names ${name}, which does not exist`)
  }
}

for (const f of files.filter((f) => f.endsWith('.mjs')))
  for (const [, name] of read(path.join(root, f)).matchAll(/^(?:import|export) [^'\n]*'(\.[^']+)'/gm))
    if (!fs.existsSync(path.join(root, path.dirname(f), name))) fail(`${f} imports ${name}, which does not exist`)
const listed = read(path.join(skill, 'kit/tools/README.md'))
for (const f of files.filter((f) => /\/kit\/tools\/.+\.(mjs|py)$/.test(f))) {
  const name = f.split('/kit/tools/')[1]
  if (!listed.includes(`\`${name}\``)) fail(`kit/tools/README.md does not list ${name}`)
}

// 4. The skill has a proper head
const head = read(path.join(skill, 'SKILL.md')).match(/^---\nname: (.+)\ndescription: (.+)\n---\n/)
if (!head) fail('SKILL.md has no proper head')
else if (head[1] !== path.basename(skill) || head[2].length > 1024) fail('SKILL.md: wrong name or description too long')
// 5. Nothing from somebody's own computer, and no embedded sounds or fonts
for (const f of files.filter((f) => /\.(md|mjs|js|py|json|html|yml)$/.test(f))) {
  const text = read(path.join(root, f))
  if (/[A-Z]:[\\/]{1,2}Users[\\/]{1,2}\w|\/c\/Users\/\w|\/home\/\w+\/|\/Users\/\w+\//.test(text))
    fail(`${f} holds a path of somebody's computer`)
  // Each system calls Python by another name, and a tool that does not find it may stay silent
  if (/\.mjs$/.test(f) && /(?:spawn|exec\w*)(?:Sync)?\(\s*['"`]python/.test(text))
    fail(`${f} calls Python by name: take \`python\` from kit/tools/lab.mjs`)
  if (/T2dnUw[A-Za-z0-9+/]{100}|d09GM[A-Za-z0-9+/]{100}/.test(text)) fail(`${f} holds an embedded sound or font`)
}

// 6. The skill carries the same licence texts as the repository
for (const f of ['LICENSE', 'THIRD-PARTY-NOTICES.md'])
  if (read(path.join(root, f)) !== read(path.join(skill, f))) fail(`${f} differs between the repository and the skill`)

for (const p of problems) console.error('✗', p)
console.log(problems.length ? `${problems.length} problems` : `${files.length} files checked, all good`)
process.exit(problems.length ? 1 : 0)
