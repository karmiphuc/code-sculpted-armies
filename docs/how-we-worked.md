# How we worked

Background for people who build something similar. Agents do not need it: what changes their work stands in the skill (`references/treatments.md`, `references/judging.md`, `kit/docs/MOTION.md`). The numbers were measured while the game was made; most of them cannot be measured again from this repository.

## From a remark to a release

1. **Collect what the owner has said,** wherever it was said, as a table: wish, date, meaning. The newest word wins. One old wish was missed and "repaired" the wrong way round, and the owner had to decide it twice.
2. **Turn a remark into a number with a limit,** see it fail, repair, keep the check. The owner saw flat halberds, empty hands and shots from the belly before any tool did.
3. **Find the cause first.** The knights' fault seemed to be the pommel; it was the cross-guard in the cuff.
4. **Repair at the general place.** One step after the pose that moves the weapon out beat a hundred poses set by hand.
5. **Let somebody judge who built none of it.** In one round the builder's favourite hold lost three times.
6. **Try the guide as well as the code.** Two AI critics read version 3.4.0 of this repository beside the version before. They found a command that did not exist, and that a page like this one did not belong in the skill.

## When several troops look like one person

In the [portrait study](../studio/README.md#reading-the-checkpoint), different mesh hashes hid similar faces. We compared the bare skin at the same scale, looked at the closest pair in profile and put the kit back on. A better side outline and a better match to the front picture turned out to be separate results. Keep both pictures with the measurements.

## Weapons out of bodies

Depth of weapons and shields in the man's own body, clothes and horse, in cm for each pose:

| Version | Living | Falling | What did it |
|---|---|---|---|
| 2.0 | 0.55 | 2.5 | |
| 3.0 | about 0.22 | 1.3 | weapons give way after the pose |
| 3.1 | 0.20 | 0.43 | a small shield on the rider's arm; falls know chest, neck and head |
| 3.2 | 0.13 | 0.24 | swords clear of the cuff, limbs as thick as they are drawn |

Less clipping can look worse: a shield lifted clear of the horse stood behind the rider's head like a tower. A flag has to step aside as a whole; turned like a pole it leaned by 45 degrees.

## What went wrong

| What | What prevents it |
|---|---|
| Coloured discs under the men passed every number: 79 of 80 roles named. The owner rejected them at first sight | Show one finished sample before the whole army |
| Building colours that measured as easier to read did not fit the rest | Numbers find damage, they do not choose the art |
| A hold was repaired for blows and marches, never for standing at rest | List all states, set a limit for each |
| Two versions of one gauge were compared | Measure old and new with the same tool |
| The code came over to this repository, the guide to it did not | Compare documents and tools as well as `src` |
| Checks called scenes clean that they had never played | [The check said clean](devblog/2026-12-27-the-check-said-clean.md): name what was skipped, plant the fault first, take silence for a fault |
