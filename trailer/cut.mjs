// Puts the filmed shots together: node trailer/cut.mjs TAG     from out/trailer/TAG/SHOT.mp4 to out/trailer/TAG/trailer.mp4. Needs ffmpeg
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)), dir = path.join(here, '../out/trailer', process.argv[2] || 'draft'), { shots } = JSON.parse(fs.readFileSync(path.join(here, 'shots.json'), 'utf8')), names = Object.keys(shots)
const file = (n) => shots[n].card ? path.join(here, n + '.png') : path.join(dir, n + '.mp4'), missing = names.filter((n) => !fs.existsSync(file(n))); if (missing.length) { console.error('Not filmed yet: ' + missing.join(', ')); process.exit(1) }
const all = names.reduce((n, k) => n + shots[k].secs, 0), last = names.length - 1, t = shots.title.secs
const graph = names.map((n, i) => i === last ? `[${i}:v]setpts=PTS-STARTPTS,scale=1280:544[raw];[${names.length}:v]format=rgba,fade=in:st=0.5:d=1.1:alpha=1[name];[name][raw]scale2ref[big][under];[under][big]overlay=shortest=1,format=yuv420p,setsar=1[v${i}]` : shots[n].card ? `[${i}:v]scale=1280:544,format=yuv420p,setsar=1,fade=in:0:9,fade=out:st=${shots[n].secs - 0.4}:d=0.4[v${i}]` : `[${i}:v]setpts=PTS-STARTPTS,scale=1280:544,setsar=1,format=yuv420p[v${i}]`).join(';') + ';' + names.map((_, i) => `[v${i}]`).join('') + `concat=n=${names.length}:v=1:a=0,fade=in:0:20,fade=out:st=${all - 0.8}:d=0.8[out]`
const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...names.flatMap((n) => shots[n].card ? ['-loop', '1', '-framerate', '24', '-t', String(shots[n].secs), '-i', file(n)] : ['-i', file(n)]), '-loop', '1', '-framerate', '24', '-t', String(t), '-i', path.join(here, 'title.png'), '-filter_complex', graph, '-map', '[out]', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(dir, 'trailer.mp4')], { encoding: 'utf8' })
if (r.status) { console.error(r.stderr || r.error); process.exit(1) }
console.log(path.join(dir, 'trailer.mp4'), all + ' s')
