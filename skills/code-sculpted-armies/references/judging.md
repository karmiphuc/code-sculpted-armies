# Judging and climbing

## The bar has three parts

1. **Pictures** in `baseline/`, taken by `bench/shoot.mjs` with one camera, one sun and one lawn. The owner approved this look. This part weighs most.
2. **Numbers** in `bench/baseline.json`, checked by `bench/check.mjs`: points and joints of 245 figures in all their movements, how they hold and strike, triangles of men and buildings, light. They catch damage. They do not prove beauty.
3. **Recognition.** `kit/tools/troops/blind.mjs` and `kit/tools/town/blind.mjs` make sheets without names. A fresh critic names each one without the key. Aim: 81 percent for single soldiers. The kit itself once got 72 percent from a strict critic, so this is hard.

A new state becomes the bar only with the owner's yes. The steps are in `CONTRIBUTING.md` of the repository.

## The climb

1. Take the pictures. Write the single weakest thing in one sentence.
2. Pick one treatment from `treatments.md`.
3. Change it. Take the same pictures into a new folder with `bench/shoot.mjs`. Every man has a fixed number, so only what you changed differs.
4. Run `bench/check.mjs --shots` on that folder.
5. `pair.mjs old new` mixes left and right. A critic who built none of it chooses for each pair and says why.
6. Keep it if it wins at play distance and loses nothing that was praised. Otherwise take it back.
7. Write one line in the log: weak point, treatment, result.

Stop when two rounds in a row bring nothing, or when only faults remain that you name in the report.

## The critic

Give a fresh agent only the pictures, the list of classes and these questions: What is the weakest thing? What looks broken? Which is better, and why? Do not say which is new, what you changed or what you hope for. Give it only the folder `judge/` that `pair.mjs` writes: the key lies outside it.

Score 1 to 5, where 3 is "a good hobby project" and 5 is "could stand in a finished commercial strategy game": outline, proportions, pose, materials, colour, variety, belonging on the ground.

Movement and holds need more than one view. Make separate pairs from the front, front left, behind right, behind left and the side: a hold that won every pair from the front lost every pair from behind. Use a new critic for each round, and do not add up the marks of different critics.

## Be kind to the machine

One browser at a time. `kit/tools/gate.mjs` makes every tool wait for the screen, run at low priority and close Chrome. Do not go around it: several browsers drawing at once can bring down a graphics driver. Never measure speed while something else renders.

## Report

What changed, the numbers before and after, who judged, what still falls short. A self-given score is not evidence.
