// Puts the filmed shots together: node trailer/cut.mjs TAG [book=vienna.json] [sound=FILE.wav]     from out/trailer/TAG/SHOT.mp4 to out/trailer/TAG/trailer.mp4. Needs ffmpeg
// "use": [from, to] on a shot keeps those seconds only; "card" is a line of text (from NAME.png); "fade": [in, out] in seconds. The name of the game comes up over the last shot
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)), [tag, ...rest] = process.argv.slice(2), o = Object.fromEntries(rest.map((a) => a.split('='))), dir = path.join(here, '../out/trailer', tag || 'draft')
if (!/^[\w-][\w.-]*$/.test(tag || 'draft')) { console.error('TAG is a plain folder name'); process.exit(1) }
const book = JSON.parse(fs.readFileSync(path.resolve(here, o.book || 'shots.json'), 'utf8')), shots = book.shots, names = book.cut || Object.keys(shots)
const file = (n) => shots[n].card ? path.join(here, n + '.png') : path.join(dir, n + '.mp4'), missing = names.filter((n) => !fs.existsSync(file(n))); if (missing.length) { console.error('Not filmed yet: ' + missing.join(', ')); process.exit(1) }
const long = (n) => shots[n].use ? shots[n].use[1] - shots[n].use[0] : shots[n].secs, all = names.reduce((s, n) => s + long(n), 0), last = names.length - 1, t = long(names[last]), late = o.title ? +o.title : 0.5, rise = +(o.rise || 1.1), end = +(o.end || 0.9), dim = +(o.dim || 0)
const size = o.size || '1280:544', fades = (n) => { const f = shots[n].fade || []; return (f[0] ? `,fade=in:st=0:d=${f[0]}` : '') + (f[1] ? `,fade=out:st=${long(n) - f[1]}:d=${f[1]}` : '') }
const pic = (n, i) => shots[n].card ? `[${i}:v]scale=${size},format=yuv420p,setsar=1,fade=in:0:9,fade=out:st=${shots[n].secs - 0.4}:d=0.4` : `[${i}:v]${shots[n].use ? `trim=${shots[n].use[0]}:${shots[n].use[1]},` : ''}setpts=PTS-STARTPTS,scale=${size}${fades(n)},setsar=1,format=yuv420p`
// "name": another picture than title.png
// "dim": how much darker the last picture grows behind the name
const graph = names.map((n, i) => i === last ? `${pic(n, i)}${dim ? `[lit];color=black@${dim}:s=${size.replace(':', 'x')}:r=24:d=${t},format=rgba,fade=in:st=${late}:d=${rise}:alpha=1[dark];[lit][dark]overlay=shortest=1` : ''}[raw];[${names.length}:v]format=rgba,fade=in:st=${late}:d=${rise}:alpha=1[name];[name][raw]scale2ref[big][under];[under][big]overlay=shortest=1,format=yuv420p,setsar=1[v${i}]` : `${pic(n, i)}[v${i}]`).join(';') + ';' + names.map((_, i) => `[v${i}]`).join('') + `concat=n=${names.length}:v=1:a=0,fade=in:0:20,fade=out:st=${all - end}:d=${end}[out]`
const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...names.flatMap((n) => shots[n].card ? ['-loop', '1', '-framerate', '24', '-t', String(shots[n].secs), '-i', file(n)] : ['-i', file(n)]), '-loop', '1', '-framerate', '24', '-t', String(t), '-i', path.join(here, o.name || 'title.png'), ...(o.sound ? ['-i', o.sound] : []), '-filter_complex', graph, '-map', '[out]', ...(o.sound ? ['-map', `${names.length + 1}:a`, '-c:a', 'aac', '-b:a', '224k', '-shortest'] : []), '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(dir, 'trailer.mp4')], { encoding: 'utf8' })
if (r.status !== 0) { console.error(r.stderr || r.error?.message || 'ffmpeg failed'); process.exit(1) } // without ffmpeg the status is null
console.log(path.join(dir, 'trailer.mp4'), all.toFixed(2) + ' s')
