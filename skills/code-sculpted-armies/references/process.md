# From a remark to a release

How the soldiers and towns of this kit were made, as a way of working you can use again. Numbers come from this one project, so take them as experience, not as proof.

## The way

1. **Read what the owner has already said,** in every place it was said. Write a table: wish, date, what it means (`kit/docs/OWNER.md` is ours). The newest word wins. Once an old wish was missed and "repaired" the wrong way round, and the owner had to decide it twice.
2. **Say in one sentence what you will do.** For a new look, show two or three really different samples beside the old state before you make the whole set.
3. **Turn the remark into a number with a limit.** It must fail on the present state. Then repair, and keep the check. Halberds, empty hands and shots from the belly were all seen by the owner before any tool knew them.
4. **Ask what else has the same fault:** every state (rest, guard, march, blows, falls), every kind that shares the pose, every side.
5. **Find the cause before you repair.** Look which points are really inside which part. The knights' fault seemed to be the pommel; it was the cross-guard in the cuff.
6. **Repair at the general place.** One step after the pose that moves the weapon out beats a hundred poses set by hand.
7. **Look, cheapest tool first:** `sketch.mjs`, then the gauges, then the real picture, then film. Pictures as small as the question allows, all in one opening of the browser.
8. **Run every gauge, not only the one for your change,** and run it on the old state too. Nineteen broken limits once looked like the fault of a change and were older than it.
9. **Let somebody judge who built none of it:** blind pairs, each side apart (`judging.md`). In one round the builder's favourite hold lost three times.
10. **Release** (`CONTRIBUTING.md` of the repository) and write down what is still weak, with its number.
11. **Take the lesson over, not only the code:** a row in `treatments.md`, a line in `kit/docs`, a rule in `OWNER.md` when the owner decided something.

## Weapons, shields and bodies

- Correct after the pose and before the arms are solved: find the overlap, turn the weapon out by the least angle, let the hands follow, ease every push (`kit/src/04zy-berth.js`).
- In falls everything that hangs on the man has to come along, and chest, neck and head count as well as belly and limbs.
- When a big object clips wherever it hangs, change the object or its place. A small shield on the rider's upper arm went from 5.9 to about 1 cm; no angle of the big one came near.
- Less clipping can look worse. A shield lifted clear of the horse stood behind the rider's head like a tower.
- The roll about the shaft matters as much as the slant: edge-on, a halberd reads as a spear.
- A flag steps aside as a whole. Turned like a pole it leaned by 45 degrees.
- A move set copied for another trade copies its new fields too. Spearmen got the halberdiers' second hold that way. Test each hold by itself and halfway between.
- Two gauges can disagree: `clip.mjs` measures the bare limb, `pierce.mjs` the drawn armour. A picture decides. Write the trade down.
- Details that were right in history can be invisible. Two swords at the waist were a glint until their sheaths stood out from the outline.

What it brought, depth of weapons and shields in the man's own body, clothes and horse, in cm for each pose:

| Version | Living | Falling |
|---|---|---|
| 2.0 | 0.55 | 2.5 |
| 3.0 | about 0.22 | 1.3 |
| 3.1 | 0.20 | 0.43 |
| 3.2 | 0.13 | 0.24 |

## Speed

- Give every man all his fields in one place and one order. Added later in another order they made poses 23 to 33 % dearer.
- No plain arrays in helpers that run for every man: one of them cost 27 %.
- `speed.mjs` measures the pose alone and once missed that loss, because nobody in it had an enemy. Confirm with `pace.mjs poses=1`, two versions taking turns in one browser, nothing else rendering.
- Set the limit for every zoom. A state that was fine at play height was 1.8 times slower close up.

## Many hands

- Give each builder a copy and clear borders. Two never change the same file.
- Join early, look at it after every join, and judge shared parts before anybody copies them.
- One browser at a time, long work in the background, the gauges side by side in separate processes.
- Send the owner a picture or an honest line often, missed targets included.
- Delete raw test pictures when a job is done. Keep the before-and-after sheets.

## What went wrong

| What | What prevents it |
|---|---|
| Coloured discs under the men passed every number: 79 of 80 roles named. The owner rejected them at first sight | Show one finished sample before the whole army |
| Building colours that measured as easier to read did not fit the rest | Numbers find damage, they do not choose the art. Hold a new colour against the whole town |
| A hold was repaired for blows and marches, never for standing at rest | List all states, set a limit for each |
| A gauge printed the bad grip and passed, because it had no limit | Every printed number gets a limit or goes |
| All tools looked at man 7 of each kind and missed half of the spearmen | Run a second man: `MAN=2`, `seed=2` |
| Two versions of one gauge were compared | Measure old and new with the same tool |
| The code came over to this repository, the guide to movement did not | Compare documents and tools as well as `src` |

## A brief to start from

```text
Improve [PART]. What matters most: [A, B, C]. It should feel like [TWO REFERENCES], never like [WHAT THE OWNER HATED].

Do not overwrite the original. First read all earlier feedback and list what was loved and hated. Prepare the checks: fixed cameras, speed at every zoom, a test that the rules of the game did not change.

Before building everything, make two or three truly different small samples, show them beside the original and wait for the choice. Then write one page of rules for the look, beginning with what is forbidden.

Take a picture, name the worst thing, repair it, repeat. Turn each complaint into a number that fails before and passes after. Give every result to a critic who built none of it. Report what is still weak.
```

For a small change steps 3, 4, 7 and 8 of the way are enough.
