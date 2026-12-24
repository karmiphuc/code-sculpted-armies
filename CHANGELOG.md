# Changes

## 2.0.0, 25 December 2026

How the soldiers hold, move, strike, shoot and fall. Costumes, colours, materials, light, sizes and all buildings stay as they were.

- **Holds.** The edge of a blade leads the cut. Poles are held near the butt. No hand hangs empty beside a weapon. Every shot starts at the weapon it is fired from.
- **Thrusts and cuts** come from the whole body. A man with a polearm steps back to make room, and the iron ends on the shield or the shoulder it strikes.
- **The clash.** Men run at each other, leap, ram with the shoulder or brace. The kit has the poses and a stage for them, `clash.mjs`. Its rules do not start them by themselves.
- **Movement.** Walking, jogging and running follow the joint curves of real people. Blows are driven from the hips. There are six ways to fall.
- **Fit.** Shoulder plates, capes and furs follow a raised arm, and layers of cloth no longer flicker through each other. This touches the mesh of nearly every soldier, not his design.
- **Tools.** `edge.mjs`, `muzzle.mjs`, `anatomy.mjs`, `body.mjs`, `holds.mjs`, `duels.mjs`, `clash.mjs`, `film.mjs`, `reel.mjs`. The first and the third are part of the benchmark now, together with `arms.mjs`.
- **Benchmark.** New baseline pictures of the men, 72 numbers, model benchmark version 2. The `ready` pictures now show men on guard. In version 1 they showed men at rest, because the script asked for an action the game does not know. Results of version 1 stay in the table but are not comparable.

Not yet good:
- A blind critic preferred the new version in 15 of 18 pairs, the old one in 2, with one tie. Average marks were 2.7 and 2.1 of 5, and no picture got more than 3.5. An earlier critic had found the thrusts of pike and spear no better than before; they were rebuilt after that.
- Both lost pairs show a pikeman with a foe at arm's length, where he strikes with the butt. Swords and some spearheads still go into shields, and men struck by swords, axes and spears hardly react.
- The charge has about twice as much clipping as the other movements, mostly capes and scabbards that the legs swing through.
- The conquistador on horseback has his forearm across his body. Arrows fly flatter than before.
- The fault for each pose fell from 4.57 to 3.74 cm, but the number of faults over 10 cm rose from 754 to 981. More movements are measured now, among them three more falls and the charge, so the two counts cannot be compared directly.

## 1.0.0, 23 December 2026

First version.

- The skill, with the kit frozen as the owner approved it on this day.
- Benchmark: fixed pictures of eight cultures, 69 numbers, blind pairs.
- Model benchmark, version 1: four tasks, blind verdict, results table.
- The journey from the first models to the approved ones, in pictures.
- Installer, repository check, automatic checks on GitHub.
