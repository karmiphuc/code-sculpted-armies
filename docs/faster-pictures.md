# Faster pictures of the modern soldiers (optional)

Every picture from real Chrome begins with an empty Chrome, and an empty Chrome makes every graphics program (shader) anew. A small tool can hand the finished ones on from one run to the next. The skill does not need it and does not ask for it.

## Is it worth it?

Measured on one Windows PC with an AMD graphics card:

| Work | As always | With kept programs | |
|---|---|---|---|
| `film.mjs` of the modern layer, one still: time in Chrome | 23 to 25 s | 14 to 15 s | worth it when you take many |
| The medieval page until it stands (`man.mjs`, `shots.mjs`, `studio.mjs`) | 4.6 s | 4.0 s | leave it |

The still was the same file to the last byte both ways. The checks before the still run without a browser and do not get faster. Mac and Linux are not measured.

So: only for a day of many pictures with `eras/tools/film.mjs`. For shape, the tools without a browser are still quicker than any of this.

## How

1. Take `warm.mjs` from [fast-test-start](https://github.com/karmiphuc/webgamedev-bootstrap/tree/main/extras/fast-test-start) and put it in `tools/` of **your copy** of the kit.
2. In `tools/lab.mjs` of that copy, let `launch` give its settings away when asked, by changing its last line:

   ```js
   export async function launch(warm) {
     const { chromium } = await import('playwright-core')
     const where = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }
     const how = { ...where, args: [/* the list as it stands */] }
     return warm ? warm(chromium, how) : chromium.launch(how)
   }
   ```

3. In `open`, put this in the place of the four lines from `const browser` to `const page`:

   ```js
   const view = { offline: true, viewport: { width, height } }
   let browser, ctx, up = false
   if (process.env.KIT_WARM) {
     const warm = await import('./warm.mjs')
     const run = await launch((chromium, how) => warm.open(chromium, how, view, { name: 'kit' }))
     ctx = run.context
     browser = { newPage: async (v) => { const p = await ctx.newPage(); if (v?.viewport) await p.setViewportSize(v.viewport); return p }, close: () => run.close(up).finally(leave) }
   } else {
     browser = await launch()
     browser.on('disconnected', leave)
     ctx = await browser.newContext(view)
   }
   const page = await ctx.newPage()
   ```

   and after the line that waits for `veil`: `up = true`.
4. Set the environment variable `KIT_WARM` to 1 and run `film.mjs` twice. The first run fills the shelf, the second is the faster one. Without the variable everything is as before.

Compare one picture with and without it before you go on.

**Not for** `look/load.mjs`, `look/pace.mjs` and `town/speed.mjs`: they measure what a player gets, and a new player has no kept programs. Run them without `KIT_WARM`.
