# The check said clean

*27 December 2026. How the modern soldiers got a film tool that can say no, and what that taught us about trusting a check.*

The owner kept finding the same kind of fault by eye. A loader stood in the trail of the howitzer. Hands closed on the air beside the poles of a stretcher. A tank crew stuck in the roof of its own tank. Our checks had not said a word.

So the task was not one more repair. Clipping and missed grips had to be stopped when an object is made, not found later by the owner.

## Build the wheel where the hand is

We used to shape an object first and pose a man against it afterwards, with numbers typed by hand. Move the wheel, and his hand stayed where it was.

Now the line that draws a handle also marks where the fist goes. The object carries a contract: who stands where, which hand holds what, what moves, what goes into it. The man's hand follows the mark. When we ran the new checks on the old mortar, they found 16 faults.

That took care of the mortar. It did not explain how a check can say "clean" about a scene that is not. We found four ways, and none of them has much to do with soldiers.

## Clean, because nobody looked

The contact check played 14 scenes. There were 53.

It skipped every scene that had no object in it, which sounded sensible: no object, nothing to walk into. But men can walk into each other. In `game`, one of the two scenes the film tool shows when you name none, two pairs of soldiers ran along inside one another.

![Left: one pair put back in its old places, two men in one body. Right: the same moment after the repair](game-before-after.webp)

The check had never opened those scenes, and it had never said so.

There were two more blind spots of the same kind. Nobody looked at the seconds before and after a scene's usual length, although the film tool would show them on request; there a soldier ran through a fallen man. And a shell in a man's arms was tested against his neighbours only in some crews.

**A check should say what it left out.** "14 scenes clean, 39 not played" would have told us at once.

## Clean, because it looked at someone else

Film and checks each worked out for themselves who stood where. The copies drifted apart. A medic knelt 116 cm from the place where he was measured, because the check had given him another man's gait. In the film the howitzer stood dead at its own shot, while the check, with its own list of shots, saw it kick.

Now one piece of code sets the stage, and film and checks both call it. Before drawing, the film also reads every joint back from its actors and compares it with what the checks saw.

Moving that code was the riskiest part, so we recorded the old film first: every place, turn and bone, at four moments in each scene. It paid off within the hour. In one scene the rebuilt version put a man 65 metres from where he belonged, because the new code had forgotten that some scenes hand out their roles themselves. In the end 52 scenes matched, to a hundredth of a centimetre. The 53rd could not be compared, because the old tool crashed on it.

## Clean, because it was broken

The film now runs the checks first and refuses a scene with a fault. It passed its tests. Before merging we read the code once more, and found two holes in the refusal itself.

- A check that died without printing a word counted as passed. The code collected the lines of complaint and found none.
- A broken number, `NaN`, vanished in the comparison between film and checks. The next good number simply took its place.

We made the same mistake by hand. Under one refusal our own test printed `exit 0`, and we noticed only later. The zero came from `tail`, at the end of the pipe, not from the film.

**Silence is not a pass.** Only a check that finished and said yes counts as yes.

## Break it on purpose

A green line does not show that a check works. Plant the fault it is meant to catch, and watch it turn red.

Of our first 25 planted faults five slipped through, and two of those were real gaps in the checks. The list has 38 today and runs with the other tests.

Planting has traps of its own:

- **A crash is not a catch.** One spoiled copy fell over before it reached the comparison. The film stopped, but for the wrong reason, so the comparison was still unproven. We planted a gentler fault.
- **Sometimes the plant is harmless.** We pushed a man towards a shell and nothing was reported. The check was right. The shell passed 2 cm in front of his arm. So measure before you repair the check.

## Clean, and still wrong

One repair moved seven men apart so that they no longer stood in each other. Every number was good. In the picture, two heads were cut off at the top edge, in the one scene that exists to show faces. The next try had whole faces and a tree in front of them. The third was right.

No check found that. We saw it in the picture.

## What we do now

1. Play everything, and name what was skipped.
2. Let the check and the product run the same code. A copy proves only the copy.
3. Record the old behaviour before rebuilding, and compare.
4. Plant the fault first. See it caught, for the right reason.
5. Treat silence, a crash and a number that is no number as a fault.
6. Then open the picture, from more than one side.

The checks still cannot tell whether a pose looks natural or a mortar looks like a mortar. And 24 smaller objects had no contract yet on the day this was written.

To add an object yourself, follow [the page with the mortar](../../skills/code-sculpted-armies/kit/docs/ADD-AN-OBJECT.md). For the older lessons, read [how we worked](../how-we-worked.md).
