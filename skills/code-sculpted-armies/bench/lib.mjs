// What the benchmark scripts share: options, folders, files.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const BENCH = path.dirname(fileURLToPath(import.meta.url))
export const SKILL = path.join(BENCH, '..')
export const KIT = path.join(SKILL, 'kit')
export const REALMS = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome']

// Is child the same folder as parent, or inside it?
export function inside(parent, child) {
  const way = path.relative(path.resolve(parent), path.resolve(child))
  return !way.startsWith('..') && !path.isAbsolute(way)
}

// Options that let Node read only this kit and write only its out folder. A kit is a program, and may come from a stranger.
export function caged(kit, alsoRead = []) {
  if (!process.allowedNodeEnvironmentFlags.has('--permission')) return []
  const reads = [kit, ...alsoRead].map((d) => `--allow-fs-read=${path.resolve(d)}`)
  return ['--permission', ...reads, `--allow-fs-write=${path.resolve(kit, 'out')}`, '--allow-worker', '--no-warnings']
}

export function die(text) {
  console.error(text)
  process.exit(1)
}

// Splits "a b --kit DIR --save" into { words: ['a', 'b'], kit: 'DIR', save: true }. `values` take a value, `flags` do not.
export function options(values, flags = []) {
  const found = { words: [] }
  const args = process.argv.slice(2)
  while (args.length) {
    const arg = args.shift()
    const name = arg.startsWith('--') ? arg.slice(2) : null
    if (!name) found.words.push(arg)
    else if (flags.includes(name)) found[name] = true
    else if (!values.includes(name)) die(`unknown option ${arg}`)
    else if (!args.length || args[0].startsWith('--')) die(`${arg} needs a value`)
    else found[name] = args.shift()
  }
  return found
}

export const list = (text) => (text ?? '').split(',').filter(Boolean)
export const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))
export function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify(value, null, 1) + '\n')
}
