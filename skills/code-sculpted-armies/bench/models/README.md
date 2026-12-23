# Comparing AI models

Every model gets the same four tasks and the same frozen kit, so a new model can be set against old ones years later. Run the commands in the root of the repository.

## 1. Let the model work

```
npm run model -- start DIR --model MODEL-ID --tool "Claude Code" --effort high
```

This makes a clean copy in DIR, which must lie outside the repository, and a folder `DIR-result` beside it for the benchmark's own notes. Open the model in DIR with one line, *Read bench/models/TASKS.md and do it*, and nothing else. Say nothing about earlier results.

If the skill is installed for that tool (`~/.claude/skills`, `~/.codex/skills`), move it away first or use a clean profile. The installed copy holds earlier results and the worked example.

## 2. Take the pictures and numbers

```
npm run model -- finish DIR
```

This takes about eight minutes. It uses the model's `kit/src` with the frozen tools, photographs the frozen kit and the model's kit in the same way, runs the numbers, and compares all 397 soldiers and buildings to see what was changed beyond the tasks. A kit that gives no pictures counts as failed and stays in the table.

The code of the model runs on your computer here. The pages run in a browser without a network, and with Node 22.13 or newer the measurements may read only the kit and write only its `out` folder. That is a fence, not a safe: for a model you do not trust, use a separate machine.

## 3. Let somebody else judge

Give the judge the folder `DIR-result/judge` and nothing else. `JUDGE.md` in it is the brief. The judge is a person, or one and the same model for every run, and never the model that did the work. The answer goes into `verdict.json` in that folder. Then:

```
npm run model -- verdict DIR-result
```

This opens the key, stores the run in `bench/models/runs/` and writes `RESULTS.md` again.

## Two models directly

```
npm run model -- versus DIR1-result DIR2-result --out DIR3
```

Have `DIR3/judge` judged in the same way, then run `verdict DIR3`. This is the fairest comparison of two models, because the judge sees both at once.

## What keeps it fair

- Tasks, kit, camera, light and each man's number are fixed. If one of them changes, raise `VERSION` in `model.mjs`. Runs of different versions are not compared.
- `start` leaves out earlier results, the worked example, the hints that came from it, and how the work is judged.
- One verdict is shaky where the two sides are close. The first stored run was judged twice by the same judge model. Pikeman, champion and barracks won both times, but the scout got 0 of 3 pairs the first time and 2.5 of 3 the second. (The first verdict was thrown out before the second was asked for, because by chance the frozen kit had stood on the left in every pair. Now each side gets half.) Trust a task only when several judges agree.
- One run is luck. Make three for each model before you say that one is better.
- This repository is public, so a later model may have seen it in training. Then a strong result proves less. Add a new, unseen task when it matters.
- A model that beats the kit becomes a candidate. The bar itself moves only when the owner says so.
