// Copies the skill to where Claude Code and Codex look for skills, and installs its one dependency there.
// node scripts/install.mjs [--to DIR]     Without --to: ~/.claude/skills and ~/.codex/skills, when that tool is present.
// The new copy is made ready beside the old one and then takes its place. Results in bench/models/runs are kept.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { die, inside, options } from '../skills/code-sculpted-armies/bench/lib.mjs'

const NAME = 'code-sculpted-armies'
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = path.join(root, 'skills', NAME)
const { version, dependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))

const opt = options(['to'])
if (opt.words.length) die(`I do not know what to do with: ${opt.words.join(' ')}. Name a folder with --to DIR.`)
const tools = ['.claude', '.codex'].map((d) => path.join(os.homedir(), d)).filter((d) => fs.existsSync(d))
const folders = opt.to ? [path.resolve(opt.to)] : tools.map((d) => path.join(d, 'skills'))
if (!folders.length) die('Found neither ~/.claude nor ~/.codex. Name a folder with --to DIR.')

// The real place of a path, also when its last parts do not exist yet
const real = (p) => (fs.existsSync(p) ? fs.realpathSync(p) : path.join(real(path.dirname(p)), path.basename(p)))
const isSkill = (folder) => {
  const guide = path.join(folder, 'SKILL.md')
  return fs.existsSync(guide) && fs.readFileSync(guide, 'utf8').includes(`name: ${NAME}`)
}

// Everything is checked before anything is touched
const targets = folders.map((folder) => path.join(folder, NAME))
for (const target of targets) {
  if (inside(real(root), real(target))) die(`${target} lies in this repository. Choose a folder outside it.`)
  if (fs.existsSync(target) && !isSkill(target)) die(`${target} exists and is not this skill. Nothing changed.`)
}

for (const target of targets) {
  const fresh = `${target}.new`
  const old = `${target}.old`
  if (fs.existsSync(old)) die(`${old} is left from an installation that broke off. Look at it, then move it away.`)
  fs.rmSync(fresh, { recursive: true, force: true })
  fs.cpSync(source, fresh, { recursive: true, filter: (f) => !/[\\/]kit[\\/](out|shots)([\\/]|$)/.test(f) })
  fs.writeFileSync(
    path.join(fresh, 'package.json'),
    JSON.stringify({ name: NAME, version, private: true, type: 'module', dependencies }, null, 2) + '\n',
  )
  const npm = spawnSync('npm install --no-audit --no-fund', { cwd: fresh, shell: true, encoding: 'utf8' })
  if (npm.status !== 0) {
    fs.rmSync(fresh, { recursive: true, force: true })
    die(`npm failed, nothing changed in ${target}\n${npm.stderr ?? ''}`)
  }
  if (fs.existsSync(target)) {
    const runs = path.join(target, 'bench/models/runs')
    if (fs.existsSync(runs)) fs.cpSync(runs, path.join(fresh, 'bench/models/runs'), { recursive: true, force: false })
    fs.renameSync(target, old)
  }
  fs.renameSync(fresh, target)
  fs.rmSync(old, { recursive: true, force: true })
  console.log(`${NAME} ${version} installed in ${target}`)
}
