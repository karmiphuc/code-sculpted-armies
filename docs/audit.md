# The audit: does new guidance earn its place?

A skill is read again and again, so every line has a price. The first audit moved a whole page out of the skill and found a recommended option that did not exist. It is worth its cost when new guidance or a new tool comes in, not for corrections.

`npm run audit` says whether one is due: a new guide or tool, or 150 new words, since the last entry in `docs/audits.json`. Claude Code is reminded after a commit (`.claude/settings.json`), once for each state of the skill. The reminder stops nothing. Other agents see the same line at the end of `npm test`.

## The way

1. `npm run audit -- start` writes `out/audit/`: the last audited version (A), the present one (B), the difference and a brief.
2. Write four to six **real jobs** in the place of `{{TASKS}}`, each touching something that changed: "a new two-handed axe chop for the Fjord axeman: which data, which moment is the hit, which checks must pass?" One of them should be a job the change does not help with.
3. Give the folder and `BRIEF.md` to **two critics from different makers** that did not write the guidance. Do not tell them your opinion, the other's answer or the line in step 5. For example:
   - `codex exec -m MODEL -s workspace-write --skip-git-repo-check -C out/audit -o out/audit/answer-1.md - < out/audit/BRIEF.md`
   - a fresh Claude agent, told to read `BRIEF.md` in that folder. An agent started inside your session may see what the owner said there: note that, and count the outside one as the blind one.
4. **Check every finding against the code** before you act on it. Critics are wrong too.
5. Decide piece by piece. Both under 30 of 100: out of the skill, into `docs/` if people may want it, otherwise gone. Critics disagree: keep it, and cut the lines they name. Wrong claims are repaired whatever the score.
6. Try every command and example that is left, word for word as the guide says it.
7. Send the revision to the same critics once more. Two rounds are enough.
8. Commit, then `npm run audit -- record --critics "..." --result "..."`, and commit `docs/audits.json`. Say there what was not judged again.

It takes two models some minutes each and their tokens. Ask the owner first, unless they asked for it.
