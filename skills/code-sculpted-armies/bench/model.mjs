// Compares AI models: each does the same tasks on the same frozen kit. How to use it: bench/models/README.md
//
//   node bench/model.mjs start DIR --model ID [--tool NAME] [--effort LEVEL]     a clean folder for one model
//   node bench/model.mjs finish DIR                      pictures, numbers and blind pairs in DIR-result, about eight minutes
//   node bench/model.mjs verdict DIR-result [--replace]  opens the key and stores the result
//   node bench/model.mjs versus RESULT1 RESULT2 --out DIR    blind pairs of two models; then verdict DIR
//   node bench/model.mjs table                           writes RESULTS.md again
import fs from 'node:fs'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { spawn, spawnSync } from 'node:child_process'
import { BENCH, KIT, SKILL, caged, die, inside, options, readJson, writeJson } from './lib.mjs'
import { blindPairs } from './pair.mjs'

// Raise it when a task, the kit or the camera changes. Runs of different versions are not compared.
const VERSION = 3
// The words of the tasks are in models/TASKS.md. `shoot` is what shoot.mjs shows of each
const TASKS = {
  soldier: { model: 'fjord pikeman', shoot: ['--realms', 'fjord', '--kinds', 'pikeman'] },
  steel: { model: 'vale champion', shoot: ['--realms', 'vale', '--kinds', 'champion'] },
  rider: { model: 'rome scout', shoot: ['--realms', 'rome', '--kinds', 'scout'] },
  building: { model: 'rome barracks', shoot: ['--realms', 'rome', '--build', 'barracks'] },
}
// What the tested model must not see: earlier results, the worked example, how it is judged
const HIDDEN =
  /^(references\/(example|journey|judging)|bench\/models\/(runs|RESULTS|README|JUDGE)|bench\/model\.mjs|kit\/(eras|out|shots)|out|node_modules|package)/
const FOUND_BY_TESTING = '## Found while testing this skill'
const RUNS = path.join(BENCH, 'models/runs')
const PLAYWRIGHT = 'playwright-core@1.66.0'

const opt = options(['model', 'tool', 'effort', 'out'], ['replace'])
const [command, dir, other, ...rest] = opt.words
if (rest.length) die(`Too many words: ${rest.join(' ')}`)

const need = (file, why) => (fs.existsSync(file) ? file : die(`${file} is missing. ${why}`))
const sameName = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase()
const mean = (l) => l.reduce((a, b) => a + b, 0) / l.length

function start() {
  if (!opt.model) die('start DIR --model ID')
  const result = `${path.resolve(dir)}-result`
  if (fs.existsSync(dir) || fs.existsSync(result)) die(`${dir} or its result folder exists already`)
  if (inside(path.join(SKILL, '../..'), dir)) die('Choose a folder outside this repository')

  fs.cpSync(SKILL, dir, {
    recursive: true,
    filter: (f) => !HIDDEN.test(path.relative(SKILL, f).replaceAll('\\', '/')),
  })
  const treatments = path.join(dir, 'references/treatments.md')
  const parts = fs.readFileSync(treatments, 'utf8').split(FOUND_BY_TESTING)
  if (parts.length !== 2) die(`treatments.md has no heading "${FOUND_BY_TESTING}", so its hints would be seen`)
  fs.writeFileSync(treatments, parts[0])
  const guide = path.join(dir, 'SKILL.md')
  const lines = fs.readFileSync(guide, 'utf8').split('\n')
  fs.writeFileSync(
    guide,
    lines.filter((l) => !/references\/(judging\.md|journey)|bench\/models\/README\.md/.test(l)).join('\n'),
  )

  writeJson(path.join(dir, 'package.json'), { private: true, type: 'module' })
  const npm = spawnSync(`npm install --no-audit --no-fund ${PLAYWRIGHT}`, { cwd: dir, shell: true, encoding: 'utf8' })
  if (npm.status !== 0) die(npm.stderr || 'npm could not be started')
  // Lies outside the folder of the model, so it cannot be changed from there
  writeJson(path.join(result, 'run.json'), {
    id: randomUUID(),
    version: VERSION,
    model: opt.model.trim(),
    tool: opt.tool ?? 'not noted',
    effort: opt.effort ?? 'not noted',
    started: new Date().toISOString(),
  })
  console.log(`Ready. Open the model in ${dir} and say only: Read bench/models/TASKS.md and do it.`)
}

function runScript(args) {
  return new Promise((done) => {
    const child = spawn(process.execPath, args)
    let out = ''
    let err = ''
    child.stdout.on('data', (d) => (out += d))
    child.stderr.on('data', (d) => (err += d))
    child.on('close', (code) => done({ ok: code === 0, out, err }))
  })
}

// The model's src with the frozen tools: whatever it did to its own camera or gauges does not count
function judgedKit(result) {
  const kit = path.join(result, 'kit')
  fs.cpSync(KIT, kit, { recursive: true, filter: (f) => !/[\\/]kit[\\/](src|out|shots)([\\/]|$)/.test(f) })
  fs.cpSync(need(path.join(dir, 'kit/src'), 'Is this the folder of a model?'), path.join(kit, 'src'), {
    recursive: true,
  })
  // The browser driver comes from here, never from the folder of the model
  const modules = [path.join(SKILL, 'node_modules'), path.join(SKILL, '../../node_modules')]
  const ours = modules.find((m) => fs.existsSync(path.join(m, 'playwright-core')))
  if (!ours) die('playwright-core is missing: npm install')
  fs.symlinkSync(path.resolve(ours), path.join(result, 'node_modules'), 'junction')
  return kit
}

async function shootTask(kit, out, task) {
  const folder = path.join(out, task)
  fs.rmSync(folder, { recursive: true, force: true })
  const run = await runScript([path.join(BENCH, 'shoot.mjs'), folder, '--kit', kit, ...TASKS[task].shoot])
  const pictures = fs.existsSync(folder) ? fs.readdirSync(folder).filter((f) => f.endsWith('.jpg')) : []
  for (const f of pictures) fs.renameSync(path.join(folder, f), path.join(out, f.replace(/^[a-z]+/, task)))
  fs.rmSync(folder, { recursive: true, force: true })
  return { ...run, pictures: pictures.length }
}

async function shapes(kit) {
  const run = await runScript([...caged(kit, [BENCH]), path.join(BENCH, 'shapes.mjs'), kit])
  return run.ok ? JSON.parse(run.out) : null
}

async function finish() {
  const result = `${path.resolve(dir)}-result`
  const at = (name) => path.join(result, name)
  const run = readJson(need(at('run.json'), 'Was this folder made with start?'))
  if (run.version !== VERSION) die(`This run is of version ${run.version}, the benchmark is at version ${VERSION}`)
  if (fs.existsSync(at('judge/verdict.json')) && !opt.replace) die('This run is judged already. --replace starts again')
  for (const f of fs.readdirSync(result)) if (f !== 'run.json') fs.rmSync(at(f), { recursive: true, force: true })

  const kit = judgedKit(result)
  const failed = []
  for (const task of Object.keys(TASKS)) {
    const old = await shootTask(KIT, at('old'), task)
    if (!old.ok) die(`The frozen kit gives no pictures, so this computer is the problem, not the model:\n${old.err}`)
    let now = await shootTask(kit, at('new'), task)
    if (now.pictures < old.pictures) now = await shootTask(kit, at('new'), task) // once more, it may have been chance
    if (now.pictures < old.pictures) failed.push(task)
    console.log(
      `${task}: ${now.pictures < old.pictures ? 'FAILED, no pictures of this kit' : now.pictures + ' pictures'}`,
    )
  }

  const realms = [...new Set(Object.values(TASKS).map((t) => t.shoot[1]))].join()
  const shoot = [path.join(BENCH, 'shoot.mjs'), at('town'), '--kit', kit, '--realms', realms, '--only', 'men,town']
  const town = await runScript(shoot)
  const check = await runScript([
    path.join(BENCH, 'check.mjs'),
    '--kit',
    kit,
    ...(town.ok ? ['--shots', at('town')] : []),
  ])
  const [before, after] = await Promise.all([shapes(KIT), shapes(kit)])
  fs.writeFileSync(at('check.txt'), check.out + check.err)

  const targets = Object.values(TASKS).map((t) => t.model)
  const names = after ? Object.keys({ ...before, ...after }) : []
  const changed = names.filter((n) => before[n]?.print !== after[n]?.print)
  writeJson(at('facts.json'), {
    finished: new Date().toISOString(),
    failed,
    pageErrors: !town.ok,
    worse: check.out.match(/(\d+) worse/) ? +check.out.match(/(\d+) worse/)[1] : null,
    changedOutsideTheTasks: after ? changed.filter((n) => !targets.includes(n)) : null,
    untouched: after ? targets.filter((n) => !changed.includes(n)) : null,
    triangles: Object.fromEntries(
      targets.map((n) => [
        n,
        { was: [before[n].far, before[n].near], is: after?.[n] && [after[n].far, after[n].near] },
      ]),
    ),
  })
  const seen = Object.keys(TASKS).filter((t) => !failed.includes(t))
  if (seen.length) {
    const use = (f) => seen.includes(f.split('-')[0])
    writeJson(at('key.json'), blindPairs({ frozen: at('old'), [run.model]: at('new') }, at('judge'), use))
    fs.copyFileSync(path.join(BENCH, 'models/JUDGE.md'), at('judge/JUDGE.md'))
    console.log(`Now give a judge that is not ${run.model} the folder ${at('judge')} and nothing else.`)
  } else console.log(`Nothing to judge. Store it with: verdict ${result}`)
}

// { soldier: { pairs, won, marks, otherMarks, why } }, seen from the side called `mine`
function score(folder, mine) {
  const key = readJson(need(path.join(folder, 'key.json'), 'Run finish or versus first.'))
  const { judge, pairs } = readJson(need(path.join(folder, 'judge/verdict.json'), 'The judge has not answered yet.'))
  if (typeof judge !== 'string' || !judge.trim()) die('The verdict does not say who judged')
  const tasks = {}
  for (const [n, { picture, left, right }] of Object.entries(key)) {
    const answer = pairs?.[n]
    const mark = (side) => Number.isFinite(answer?.[side]) && answer[side] >= 1 && answer[side] <= 5
    if (!answer || !['left', 'right', 'same'].includes(answer.better) || !mark('left') || !mark('right'))
      die(`The verdict on pair ${n} is missing or not in the form JUDGE.md asks for`)
    const { better } = answer
    const against = { left: 'right', right: 'left' }[better]
    if (against && answer[better] < answer[against]) die(`Pair ${n}: ${better} is called better but has the lower mark`)
    const my = left === mine ? 'left' : 'right'
    if (![left, right].includes(mine)) die('The key does not belong to this run')
    const outcome = better === my ? 'better' : better === 'same' ? 'same' : 'worse'
    const task = (tasks[picture.split('-')[0]] ??= { pairs: 0, won: 0, marks: [], otherMarks: [], why: [] })
    task.pairs++
    task.won += { better: 1, same: 0.5, worse: 0 }[outcome]
    task.marks.push(answer[my])
    task.otherMarks.push(answer[my === 'left' ? 'right' : 'left'])
    task.why.push(`${outcome}: ${answer.why ?? ''}`)
  }
  return { judge: judge.trim(), tasks }
}

function store(name, value) {
  fs.mkdirSync(RUNS, { recursive: true })
  const files = fs.readdirSync(RUNS).filter((f) => f.endsWith('.json'))
  const earlier = files.find((f) => readJson(path.join(RUNS, f)).id === value.id)
  if (earlier && !opt.replace) die(`This run is stored already as ${earlier}. --replace writes it again`)
  let n = 1
  while (files.includes(`${name}-${n}.json`)) n++
  writeJson(path.join(RUNS, earlier ?? `${name}-${n}.json`), value)
  table()
}

const fileName = (text) => text.replace(/[^\w.-]/g, '_')

function verdict() {
  const run = readJson(need(path.join(dir, 'run.json'), 'Name the result folder.'))
  if (run.version !== VERSION) die(`This run is of version ${run.version}, the benchmark is at version ${VERSION}`)
  if (run.versus) {
    const { judge, tasks } = score(dir, run.versus[0])
    if (run.versus.some((model) => sameName(model, judge))) die('A model may not judge itself')
    return store(fileName(run.versus.join('-against-')), { ...run, judge, tasks })
  }
  const facts = readJson(need(path.join(dir, 'facts.json'), 'Run finish first.'))
  const nothing = facts.failed.length === Object.keys(TASKS).length
  const { judge, tasks } = nothing ? { judge: '-', tasks: {} } : score(dir, run.model)
  if (sameName(judge, run.model)) die('A model may not judge itself')
  store(fileName(run.model), { ...run, ...facts, judge, tasks })
}

function versus() {
  if (!other || !opt.out) die('versus RESULT1 RESULT2 --out DIR')
  if (fs.existsSync(opt.out)) die(`${opt.out} exists already`)
  const runs = [dir, other].map((d) => readJson(need(path.join(d, 'run.json'), 'Name two result folders.')))
  if (runs[0].version !== runs[1].version) die('These runs are of different versions')
  if (sameName(runs[0].model, runs[1].model)) die('Both runs are of the same model')
  const [one, two] = runs.map((r) => r.model)
  const folders = { [one]: path.join(dir, 'new'), [two]: path.join(other, 'new') }
  for (const f of Object.values(folders)) need(f, 'Run finish first.')
  writeJson(path.join(opt.out, 'key.json'), blindPairs(folders, path.join(opt.out, 'judge')))
  writeJson(path.join(opt.out, 'run.json'), {
    id: randomUUID(),
    version: runs[0].version,
    versus: [one, two],
    started: new Date().toISOString(),
  })
  fs.copyFileSync(path.join(BENCH, 'models/JUDGE.md'), path.join(opt.out, 'judge/JUDGE.md'))
  console.log(`Give the judge the folder ${path.join(opt.out, 'judge')}, then: verdict ${opt.out}`)
}

function table() {
  fs.mkdirSync(RUNS, { recursive: true })
  const names = fs.readdirSync(RUNS).filter((f) => f.endsWith('.json'))
  const runs = names.sort().map((f) => readJson(path.join(RUNS, f)))
  const marks = (t) => `${mean(t.marks).toFixed(1)} (${mean(t.otherMarks).toFixed(1)})`
  const cell = (r, task) => {
    if (r.failed?.includes(task)) return 'failed'
    const t = r.tasks[task]
    return t ? `${t.won} of ${t.pairs}, ${marks(t)}` : '-'
  }
  const line = (cells) => `| ${cells.join(' | ')} |`
  const show = (head, rows) =>
    rows.length ? [line(head), line(head.map(() => '---')), ...rows.map(line)] : ['No runs yet.']
  const tasks = Object.keys(TASKS)
  const cells = (r) => tasks.map((t) => cell(r, t))
  const day = (r) => r.started.slice(0, 10)
  const against = runs.filter((r) => r.versus)
  const single = runs.filter((r) => !r.versus)
  const text = [
    '# Results',
    '',
    'Written by `bench/model.mjs`. For each task: pairs won against the frozen kit, then the mean mark of the model, in brackets the mean mark of the frozen kit. "Numbers worse" comes from `check.mjs`; "others changed" counts soldiers and buildings no task named. Compare only rows with the same version and the same judge. The reasons of the judge are in `runs/`.',
    '',
    ...show(
      ['Version', 'Model', 'Tool', 'Effort', 'Date', ...tasks, 'Numbers worse', 'Others changed', 'Judge'],
      single.map((r) => [
        ...[r.version, r.model, r.tool, r.effort, day(r), ...cells(r)],
        ...[r.worse ?? 'failed', r.changedOutsideTheTasks?.length ?? 'failed', r.judge],
      ]),
    ),
    '',
    '## Model against model',
    '',
    'Pairs won by the first model, its mean mark, and in brackets the mean mark of the second.',
    '',
    ...show(
      ['Version', 'First', 'Second', 'Date', ...tasks, 'Judge'],
      against.map((r) => [r.version, ...r.versus, day(r), ...cells(r), r.judge]),
    ),
  ]
  // A run may have a picture of the same name beside it: the frozen kit on the left, the model on the right
  const pictured = names.map((f) => f.replace(/json$/, 'jpg')).filter((f) => fs.existsSync(path.join(RUNS, f)))
  if (pictured.length) text.push('', '## Pictures', '', 'Left the frozen kit, right the model.')
  for (const f of pictured) text.push('', `![${path.parse(f).name}](runs/${f})`)
  fs.writeFileSync(path.join(BENCH, 'models/RESULTS.md'), text.join('\n') + '\n')
  console.log(`${runs.length} runs in the table`)
}

const commands = { start, finish, verdict, versus, table }
if (!commands[command]) die('start DIR | finish DIR | verdict DIR-result | versus RESULT1 RESULT2 --out DIR | table')
if (command !== 'table' && !dir) die(`${command} needs a folder`)
await commands[command]()
