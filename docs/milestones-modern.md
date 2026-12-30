# Modern soldiers: milestones

Where the work on the modern layer (`skills/code-sculpted-armies/kit/eras`) stands on 30 December 2026, what brought it there, and what is still open. The aim: learn from the game Defilade and from real soldiers, and get as close to real as the kit allows.

## Checkpoints

Every checkpoint is a merged commit on `main`. To go back to one: `git checkout <commit>`.

| Commit | Pull request | What can be seen since then |
|---|---|---|
| `7de01ae` | #1 | Four armies, crews, mortar, howitzer, tank |
| `97d6bff`, `2c0d0b3` | #6, #10 | One stage for film and checks; a scene with a fault is not filmed |
| `6e925dd` | #5 | Scenes that make themselves, rounds that fight themselves, trench and street |
| `67b7db3`, `dff9d8b` | #12, #13 | Nobody strolls under fire: they rush, slide, dive and crawl |
| `b489f6b`, `794262d` | #15, #16 | Guns lie on sandbags, concrete and earth; the machine gun stands on its legs |
| `928e3bd` | #17 | The dead stay where they fell; the muzzle clears the cover |
| `b4828c9` | #18 | Asphalt, thick snow, worn ground, shell holes |
| `d9b3bec` | #19 | Livelier rounds: men look for somebody to shoot at |
| `0e56029`, `a23e7f6`, `2013db6` | #20, #21, #23 | The rescue: dragged out, laid down, treated, under enemy fire |
| `5c10395`, `d852deb` | #24, #25 | Two men drag a comrade through the snow |

## Measured

**What the men do in the seven fought rounds, share of their time** (before and after #19):

| | Before | After |
|---|---|---|
| Aiming | 9 % | 19 % |
| Hiding | 40 % | 31 % |
| Lying | 32 % | 26 % |
| Running | 7 % | 9 % |

**The full test at #25:** 69 scenes in which nobody goes through anything, 436 men without a lost limb, 68 of 68 planted faults caught. At #17 it was 67 scenes, 421 men, 65 faults.

**Blind comparison with Defilade.** Six pictures without names, three of ours, three of theirs, one AI agent as judge, marks from 1 to 10:

| Round | Ours | Defilade |
|---|---|---|
| 29 December, first, from afar | 5.5, 5, 5 | 6.5, 7, 7.5 |
| 29 December, second, from afar | 6, 5.5, 5.5 | 6.5, 7, 7.5 |
| 30 December, ours from nearer | 7, 6, 5.5 | 7, 7, 4.5 |

In the last round our trench (`dig2`) came first of six. Read it with care: one judge a round, and our pictures were taken from nearer, which favours our men. The rounds cannot be compared with each other. Their pictures were the same three each time, and one of them got at least 6.5 before and 4.5 now.

## What worked

- **Looking before believing a check.** A stone in the air over a trench, sand like lichen, a leg missing: the checks were clean, the pictures were not.
- **Real photographs.** One picture of a real drag corrected three things at once: two men, straight legs, a rifle in the outer hand.
- **A planted fault for every new rule.** A check that has never caught anything proves nothing.
- **The full test before every push.** It found that the rescue had taken the hands of the mortar crew away, by a name used twice. The scene itself was clean.
- **Mending a fight instead of throwing it away.** Fights with one bad leg used to be lost whole.

## What did not

- **Guessing at causes.** Several times the first explanation was wrong (leaning men, dull fights, the colour of sand), and measuring came late. Measure first.
- **Long waits.** A fought round takes from ten minutes to two hours, a full test about twenty minutes, a film up to fifty.
- **Research in bursts.** Trailer, still frames from 14 YouTube videos and Tarkov screenshots were studied at the start (`kit/docs/RESEARCH-MODERN.md`); later mostly the news of the game and a few photographs. Two sources could not be reached: the manual for care under fire and the search of Wikimedia.

## Open, most important first

1. **Drama.** Here Defilade is far ahead: 8 and 9 for its battles, 4.5 to 5 for ours. Bigger explosions, more men, more happening at once.
2. **From afar** we were behind on every picture. The last round did not test it again.
3. **Prints and tyre tracks look stamped:** all of one depth.
4. **Cover looks put down** on the ground and not sunk into it.
5. **Trench rounds** still show several men in nearly the same pose.
6. **Nobody rescues the wounded in a fought round.** The drag exists only in scenes written by hand.
7. **No check looks for loose stones** in the wrong place.
8. **The guides have not been audited** since version 3.4.1 (`docs/audit.md`). To be done before the next release.
