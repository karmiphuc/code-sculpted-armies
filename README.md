# Code-sculpted armies

Code-sculpted armies builds Crownvale’s soldiers, riders and historic towns in JavaScript with Three.js, without Blender or model files. The kit spans eight cultures, with layered armour, distinct troop silhouettes and towns that grow through four ages.

![Four Crownvale armies in formation at game distance](skills/code-sculpted-armies/baseline/army-13.jpg)

Follow the ranks from pikes at the back to cavalry at the front. Look at how banners, armour and horse trappings distinguish the four armies at game distance.

## How Crownvale changed

Crownvale began with chunky, toy-like models made by GPT-6.3 Astra in Codex, already full of character and detail. Asked to make soldiers easier to tell apart in battle, Claude Opus 5.6 simplified them, brightened the colours and added coloured discs and other shapes underfoot. The owner rejected that pass because it broke the immersion and lost detail.

Opus then gave the soldiers human proportions and real costume. That direction worked, but the figures were too dark to read from play height. Over many rounds of owner feedback, Opus kept the realism and brought back light, colour and clear outlines. This is the benchmark baseline.

![Six Vale troop types across the original, first Opus pass and current versions](skills/code-sculpted-armies/references/journey/soldiers.jpg)

Each column follows the same troop type, cropped and scaled to a similar size. Trace the archer’s outline and the knight’s armour down the rows.

![Original and current Vale town halls across four ages](skills/code-sculpted-armies/references/journey/vale-town-hall.jpg)

Astra’s original halls appear above the current versions. The originals were captured in older, darker lighting, so compare the rooflines, entrances and towers in each age.

![Eight scenes showing weapon holds and shots before and after version 2.0.0](skills/code-sculpted-armies/references/journey/holds.jpg)

In 2.0.0, soldiers grip poles nearer the butt, lead cuts with the blade edge and fire from the weapon. Each scene shows the earlier pose above and the new one below.

The [full journey](JOURNEY.md) follows four cultures.

## Troop portraits

[Build the portrait studio](studio/README.md) to inspect 26 measured heads and 54 more made from their features. In **Fieldbook**, press **H** to uncover the head, **V** to cycle through four wearers of the same kit and **D** to [compare the two skin finishes](studio/README.md#skin-detail) on any of the 80 faces. The two offline viewers build from this checkout. The study is separate from the installed skill.

[His nose was on his cheek](docs/devblog/2026-12-31-his-nose-was-on-his-cheek.md) follows a wrinkle from one face to another and shows how to spot a misplaced texture on a moving head. Both figures can be rebuilt from source.

![Original and studio troops at the same camera and pose](docs/studio-kit.jpg)

## Modern soldiers

![Six soldiers of a modern rifle squad, from the front](skills/code-sculpted-armies/references/modern/squad-front.jpg)

Version 3.6.0 rebuilds the rifle squad after a study of real loadouts and the game Defilade. The camouflage is computed for every pixel, and coloured tape and panels mark the side. Look for the machine gunner's barrel bag, the marksman's cape and the radio man's aerial: each role has one big shape to read from game distance.

![A squad fighting from cover at game distance](skills/code-sculpted-armies/references/modern/fight.jpg)

![Medic, grenadier, drone pilot, rocket man and two riflemen from behind](skills/code-sculpted-armies/references/modern/roles-back.jpg)

The medic carries a folded stretcher, the grenadier a short launcher and the drone pilot a quadrotor on the pack.

![Four armies: west, east, irregulars and hired men](skills/code-sculpted-armies/references/modern/armies.jpg)

Four armies share the bones and the movements. Each has its own cloth, helmets, vests and guns; the irregulars have ten sets of everyday clothes.

![Officer, tank crew, aircrew, shell handler, mortar crew and sapper, in the west and in the east](skills/code-sculpted-armies/references/modern/crews.jpg)

![Mortar, howitzer, stretcher, mine lane, command post and tank with their crews](skills/code-sculpted-armies/references/modern/at-work.jpg)

Behind the front, men serve a mortar and a howitzer, carry the wounded, clear a lane, plan and drive. The tank is still plainer than its crew.

![The same fight in a ruined village, in the snow and on grass](skills/code-sculpted-armies/references/modern/ruins.jpg)

Nobody and nothing goes through anything else: a check plays every scene against the real shape of each thing.

![Irregulars near: before and after the heads were sculpted anew](skills/code-sculpted-armies/references/modern/faces.jpg)

Above the old head, below the new one, sculpted in one piece.

![The first build on the left, the second on the right](skills/code-sculpted-armies/references/modern/before-after.jpg)

The squad of 3.3.0 is on the left, 3.6.0 on the right. Compare the cloth, the marks of the side and the ground.

Watch the [crews at work](film/modern-crews.mp4), [arms and hands near](film/modern-arms.mp4), the [east against irregulars](film/modern-armies.mp4), a [medic at work](film/modern-aid.mp4), the [new fight with sound](film/modern-fight.mp4) or the [longer film of the first build](film/modern-squad.mp4), or read [how they are built](skills/code-sculpted-armies/kit/eras/README.md).

## The skill

To build on the kit and judge new work at game distance, use the [skill for Claude Code and Codex](skills/code-sculpted-armies/SKILL.md). Version 3.0.0 keeps weapons out of bodies, clothes and horses, and has a new samurai with two swords and a richer elite. Version 3.1.0 straps a rider's shield to his shoulder, clears the faces of halberdiers and tidies the falls. Version 3.2.0 gives them a second hold for when their back is seen, stands swords clear of the cuff and cuts what was left of the clipping by four tenths. Version 2.0.0 revised how soldiers hold their weapons, move, strike, shoot and fall, and added poses for a charge.

![French halberdier before and after an agent used the skill](skills/code-sculpted-armies/references/example/halberdier-before-and-after.jpg)

An agent working from the skill alone made the redesign on the right. Look for the broader halberd blade and striped plume in the distant views.

To learn the way of working rather than the kit, read [how we worked](docs/how-we-worked.md). The devblog tells [how our checks said "clean" when they had not looked](docs/devblog/2026-12-27-the-check-said-clean.md). [How soldiers move and fight](skills/code-sculpted-armies/kit/docs/MOTION.md) explains the animation.

## Try it

You’ll need Node.js 20 or newer, Python 3 and Google Chrome.

```sh
git clone https://github.com/karmiphuc/code-sculpted-armies
cd code-sculpted-armies
npm install
npm run install-skill
```

Ask your agent to use the skill to design a new unit or building. To render the Japanese foot soldiers and town yourself, run `npm run bench:shoot -- out/look --realms japan --only men,town`. The [gallery](GALLERY.md) shows all eight cultures.

## The benchmark

New work uses the baseline camera and lighting for blind side-by-side review. Model comparisons use the same starting kit and four fixed tasks. See the [model benchmark guide](skills/code-sculpted-armies/bench/models/README.md) and the [results so far](skills/code-sculpted-armies/bench/models/RESULTS.md).

See the [contribution guide](CONTRIBUTING.md) for checks and baseline changes. The project uses the [MIT licence](LICENSE). Bundled components are listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
