# Working on this repository

## Before every commit

```
npm run format       formats bench/, scripts/ and studio/
npm test             repository check, then the measured bar (about a minute, no browser)
```

GitHub runs the same checks only on pull requests that touch code or the skill, and by hand (`gh workflow run ci.yml`). A push to `main` starts nothing, to save runner minutes: so `npm test` before the push is the check.

For changes to the [portrait studio](studio/README.md), also run `npm run studio:test` locally. The browser checks exercise the two offline viewers and the equipment rack. Leave the rendered pages, calibration files and full sheets out of the commit.

## What is frozen

`kit/src`, `baseline/` and `bench/baseline.json` are the approved state. `scripts/validate.mjs` compares each file with its fingerprint in `bench/kit.sha256.json` and fails when one differs.

They change only when the owner has seen the new state beside the old one and said yes. Then, in one commit:

1. Copy the new files into `kit/src`.
2. `npm run bench:shoot -- skills/code-sculpted-armies/baseline` and look at every picture.
3. `npm run bench:check -- --save`
4. `npm run validate -- --freeze`
5. Raise `VERSION` in `bench/model.mjs`: model results before and after are not comparable.
6. Raise the version in `package.json` and write a line in `CHANGELOG.md`.

## Taking work over from the game

The kit is a frozen part of a larger game that goes on changing. When a state is approved there:

1. Compare `src`, `docs` **and** `tools` of both. The code of the new movements came with version 2, the guide to them was missing until 3.4.
2. Take only what belongs to soldiers and buildings. The rules of the war stay out.
3. Replace names and private words by "the owner", and take out paths, branches and names of files that are not here.
4. Look up every function a guide names in `kit/src`, and start every new tool once inside the kit.
5. Try every command and option a guide names. Unknown options are ignored without a word.
6. Write what was learned into `references/treatments.md` when it changes what an agent does, otherwise into `docs/how-we-worked.md`.

## New guidance

A new guide, a new tool or a long addition is tried by two outside critics before a release: `docs/audit.md`. `npm run audit` says whether that is due.

## Versions

Main number: the bar or the tasks changed. Middle: new tools or guidance. Last: corrections.

## Rules

- One browser at a time. Every tool goes through `kit/tools/gate.mjs`; new tools start Chrome with `open()` or `launch()` from `kit/tools/lab.mjs`.
- No outside models, pictures, fonts or sounds in the kit. If a licence is unclear, leave the thing out.
- No paths or names from your own computer.
- A new tool gets a line in `kit/tools/README.md`. A tool nobody names is removed.
