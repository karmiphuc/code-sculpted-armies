// Does new guidance earn its place in the skill? The way: docs/audit.md
//   node scripts/audit.mjs status          what changed since the last audit
//   node scripts/audit.mjs start           out/audit/: old and new version, the difference, a brief for the critics
//   node scripts/audit.mjs record --critics "A, B" --result "what stayed, what went"
//   node scripts/audit.mjs hook            called by .claude/settings.json after a commit; only ever reminds
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const log = path.join(root, 'docs/audits.json')
const out = path.join(root, 'out/audit')
const WORDS = 150 // fewer new words than this are a correction, not new guidance
const GUIDES = ['skills/**/*.md', 'skills/**/tools/**/*.mjs', 'skills/**/bench/*.mjs'].map((p) => `:(glob)${p}`)
const LEAVE_OUT = [':(exclude,glob)skills/*/baseline/**', ':(exclude,glob)**/LICENSE', ':(exclude,glob)**/THIRD-PARTY*']

function die(text) {
  console.error(text)
  process.exit(1)
}
function git(...args) {
  const run = spawnSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28 })
  return run.status === 0 ? run.stdout : null
}
const lines = (text) => (text ?? '').split('\n').filter(Boolean)
const last = () => JSON.parse(fs.readFileSync(log, 'utf8')).at(-1)

// New files and new words of guidance between the last audited commit and `to` (nothing: the files as they lie here).
// null when git or that commit is missing, as in a ZIP or a shallow copy.
function changes(to) {
  const from = last().commit
  if (git('cat-file', '-e', `${from}^{commit}`) === null) return null
  const range = to ? [from, to] : [from]
  const added = lines(git('diff', '--name-only', '--diff-filter=A', ...range, '--', ...GUIDES))
  if (!to) added.push(...lines(git('ls-files', '-o', '--exclude-standard', '--', ...GUIDES)))
  const touched = lines(git('diff', '--name-only', '--diff-filter=MR', ...range, '--', ...GUIDES))
  const diff = lines(git('diff', '--word-diff=porcelain', '--diff-filter=MR', '-U0', ...range, '--', GUIDES[0]))
  const fresh = diff.filter((l) => l.startsWith('+') && !l.startsWith('+++'))
  const words = fresh.join(' ').split(/\s+/).filter(Boolean).length
  return { from, added, touched, words, due: added.length > 0 || words >= WORDS }
}

function sentence(c) {
  const what = [c.added.length && `new files: ${c.added.join(', ')}`, `${c.words} new words in existing guides`]
  return `Guidance changed since the audit of ${last().version} (${what.filter(Boolean).join('; ')}).`
}

function status() {
  const c = changes()
  if (!c) return console.log('audit: the last audited commit is not in this copy, nothing to compare')
  if (!c.due) return console.log(`audit: not due (${c.words} new words since ${last().version}, due from ${WORDS})`)
  console.log(`audit: ${sentence(c)} Worth an audit before the release: docs/audit.md`)
}

function start() {
  const c = changes()
  if (!c) die('the last audited commit is not in this copy: fetch the whole history first')
  if (!c.added.length && !c.touched.length) die('no guidance changed since the last audit')
  fs.rmSync(out, { recursive: true, force: true })
  for (const side of ['A', 'B']) fs.mkdirSync(path.join(out, side), { recursive: true })
  // Only the skill goes to the critics. The change log and docs/ would tell them the line below which a piece leaves.
  const skill = ['skills', ...LEAVE_OUT]
  if (git('archive', '-o', 'out/audit/A.tar', c.from, '--', ...skill) === null) die('git archive failed')
  const tar = spawnSync('tar', ['-xf', 'A.tar', '-C', 'A'], { cwd: out, encoding: 'utf8' })
  if (tar.status !== 0) die(`tar failed: ${tar.stderr}`)
  fs.rmSync(path.join(out, 'A.tar'))
  for (const f of lines(git('ls-files', '-co', '--exclude-standard', '--', ...skill))) {
    if (!fs.existsSync(path.join(root, f))) continue
    fs.mkdirSync(path.dirname(path.join(out, 'B', f)), { recursive: true })
    fs.copyFileSync(path.join(root, f), path.join(out, 'B', f))
  }
  const diff = spawnSync('git', ['diff', '--no-index', 'A', 'B'], { cwd: out, encoding: 'utf8', maxBuffer: 1 << 28 })
  fs.writeFileSync(path.join(out, 'changes.diff'), diff.stdout)
  const pieces = [...c.added.map((f) => `${f} (new)`), ...c.touched].map((f, i) => `- P${i + 1}: ${f}`)
  const brief = fs.readFileSync(path.join(root, 'docs/audit-brief.md'), 'utf8')
  fs.writeFileSync(path.join(out, 'BRIEF.md'), brief.replace('{{PIECES}}', pieces.join('\n')))
  console.log(
    `out/audit/ is ready: A (${last().version}), B (now), changes.diff, BRIEF.md with ${pieces.length} pieces`,
  )
  console.log('Next: replace {{TASKS}} in out/audit/BRIEF.md by four to six real jobs, then follow docs/audit.md')
}

function record() {
  const value = (name) => {
    const at = process.argv.indexOf(`--${name}`)
    const found = at > 0 ? process.argv[at + 1] : undefined
    return found && !found.startsWith('--') ? found : die(`--${name} "..." is missing`)
  }
  const entry = { critics: value('critics'), result: value('result') }
  if (git('status', '--porcelain', '--', ...GUIDES) !== '')
    die('commit the guidance first: the audit is tied to a commit')
  const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
  const date = new Date().toISOString().slice(0, 10)
  const all = JSON.parse(fs.readFileSync(log, 'utf8'))
  all.push({ version, date, commit: git('rev-parse', 'HEAD').trim(), ...entry })
  fs.writeFileSync(log, JSON.stringify(all, null, 1) + '\n')
  console.log(`audit of ${version} recorded in docs/audits.json: commit that file`)
}

// Reminds once for each state of the guidance. Whatever goes wrong here must never disturb the work.
function hook() {
  try {
    const call = JSON.parse(fs.readFileSync(0, 'utf8'))
    if (!/\bgit\b[^\n;|&]*\bcommit\b/.test(call.tool_input?.command ?? '')) return
    const c = changes('HEAD')
    if (!c?.due) return
    const state = crypto
      .createHash('sha256')
      .update(git('ls-tree', '-r', 'HEAD', '--', 'skills'))
      .digest('hex')
    const seen = path.resolve(root, git('rev-parse', '--git-path', 'audit-reminded').trim())
    if (fs.existsSync(seen) && fs.readFileSync(seen, 'utf8') === state) return
    fs.writeFileSync(seen, state)
    const additionalContext = `${sentence(c)} This is a reminder, not an order: finish what you are doing. Before the next release, consider the audit in docs/audit.md (node scripts/audit.mjs start), or tell the owner why it is not worth it. It uses other models, so ask the owner before starting it unless they already asked for it.`
    console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext } }))
  } catch {}
}

const command = { status, start, record, hook }[process.argv[2] ?? 'status']
if (!command) die('use: status, start, record or hook')
command()
