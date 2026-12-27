---
name: code-sculpted-armies
description: Sculpt realistic people, medieval and modern soldiers, riders, siege engines and historic towns in plain JavaScript (Three.js, no Blender, no model files) at the quality of the approved Crownvale kit, and hold new work to that bar. Use when creating or improving characters, troops, armour, weapons, poses, houses, castles or towns for a strategy game in the style of Age of Empires II, when such models look flat, toy-like, cloned or hard to tell apart, or when asked to benchmark, compare or hillclimb game art made by code.
---

# Code-sculpted armies

`kit/` is the real thing the owner loved: 245 soldiers, monks and villagers of eight cultures and their towns in four ages, all made by code. **Start from it. Never start from an empty file or a simplified copy:** that was tried while making this skill, and the owner called the result ugly.

`baseline/` shows the approved state. **That is the bar.** Open two or three of its pictures before you write a line.

`references/journey/` shows the way there, the same men in four versions: chunky first models, a simplified attempt with coloured discs that the owner rejected, realistic men that were too dark, and the bar. Do not walk back.

## Pick the way in

| Task | Way |
|---|---|
| New soldier, culture, armour, weapon | `kit/docs/WARDROBE.md`: an entry in a realm's book, `kit/src/04xr-REALM.js` |
| Modern or future soldier, gun, gear, rifle pose, fall | `kit/eras/README.md`: four finished armies, a rifle section of nine roles, crews for mortar, howitzer and tank, medics, officer, sapper, camouflage in six prints, weapons, reactions, sounds and battlefield |
| New building, age or culture | `kit/docs/ARCHITECTURE.md`, then `ARCHITECTURE-SHARED.md`: a book in `kit/src/04tr-REALM.js` |
| Change how men stand, walk, strike or fall | `kit/docs/MOTION.md`, then "Hands, edges, muzzles" in `kit/docs/ART.md` |
| Improve something that looks weak | `references/treatments.md`: weak point, treatment, check |
| Use the kit in another project | `references/reuse.md` |
| Judge, compare, hillclimb | `references/judging.md` |
| Compare AI models on the same tasks | `bench/models/README.md` |

Always read `kit/docs/OWNER.md` (the owner's decisions) and `kit/docs/ART.md` first. For one new feature on a building, `04tr-REALM.js` and sections 3 to 6 of `ARCHITECTURE.md` are enough.

**May I redesign?** OWNER.md freezes the approved costumes. That protects them from changes nobody asked for. When the owner asks for a new or better design, do it, in the copy, and only on what they named. A new culture or class is always open. Where an older line in `kit/docs` disagrees with OWNER.md or this file, the older line is out of date.

`kit/tools/README.md` lists every tool. Realm books have very long lines: search for the unit's name (`halberdier`) instead of reading from the top.

## Work

1. Copy `kit/` into the project or a scratch folder. **Never edit `kit/` or `baseline/` in the skill itself** unless the owner approved a new state.
2. Find the nearest existing soldier or building and read its code. Copy its way of building, not only its look.
3. Take a "before" picture. Change one thing. Look at it, inside the copy, cheapest tool first:
   - `node tools/look/sketch.mjs NAME france:halberdier:stands turns=0/90/180`: about a second, no browser; writes `out/look/sketch/NAME.png`. Shape and pose only.
   - `node tools/look/wardrobe.mjs src france halberdier --list`: faults and triangles.
   - `node tools/look/edge.mjs`: edges, grips, empty hands and muzzles of every soldier, 25 seconds, no browser. After every new weapon or pose.
   - `node tools/look/man.mjs name:japan:guard,archer:5`: the real picture, `shots/look/tmp/`. The camera comes no nearer than about 4.8; crop for more.
   - `node tools/town/look.mjs TAG '{"realm":"japan","kinds":["house"]}'`: buildings, `shots/town/TAG/`. `node tools/town/sizes.mjs japan` lists their triangles.
4. Compare with the baseline picture at the same distance (`REALM-men`, `-men2` and so on hold every fighter and monk on foot; villagers are only measured). Name the weakest thing. Repeat.
5. Run the bench.

```
node bench/shoot.mjs out/new --kit COPY --realms japan --only men,town     first: the same pictures as baseline/, same men, same dress
node bench/check.mjs --kit COPY --shots out/new                            then: numbers against the baseline, about 90 s
node bench/shoot.mjs out/one --kit COPY --realms france --kinds halberdier  one kind, at rest, ready and from behind
node bench/pair.mjs baseline out/new            a blind A/B page in out/pair/judge, sides shuffled, the key outside it
```

Without `--shots`, light and buildings are not measured, and check.mjs says so.

```
node bench/shoot.mjs out/new --kit COPY         everything, before you call a new state finished
```

Needs Node 20, Python 3, Chrome and `playwright-core` 1.66.0 (`npm install` in the repository, or its installer, sees to it). Paths are seen from the skill's folder; COPY is your copy of `kit/`. `CHROME_PATH` names another Chrome.

## Rules that are never traded away

1. Judge at play distance first (24 units high for towns, 21.4 for armies), then at 13 and 8.
2. The class reads from weapon, hold, shield, headgear and outline. Nothing is painted on the ground.
3. Sturdy bodies, 6.5 to 7 heads tall. No small heads, no thin men.
4. Armour in layers with a rhythm of light and dark; real materials; no plastic.
5. Owner's colour on a quarter to a third of a man, and on buildings by rank: great roofs whole, trade and military at ridge and eaves, homes hardly.
6. Cultures differ in form, not only in colour.
7. Idle bow flat, idle crossbow nose down, never crossed arms on a two-handed weapon, no flags on champions.
8. No clones, no pure chance: variation from a seed.
9. The edge leads the cut, a pole is held near its butt, no hand hangs empty beside a weapon, a shot leaves the weapon.
10. Far and near share outline and colour. Speed is part of the look.
11. Compare with the praised picture, not only with the last round.

## Modern soldiers

`kit/eras/` is a rifle squad on the same bones and cloth: rifleman in three looks, machine gunner, marksman, radio man, leader, rocket man, medic, grenadier, drone pilot. Beside it stand officer, tank crew, aircrew, shell handler, mortar crew, sapper and stretcher bearers, and all of them in four armies (`rsArmies`). They aim, kneel, lie, reload, take cover, throw, fall back and fall. Pictures: `references/modern/`. It lies beside the approved men and changes none of them; `node eras/tools/same.mjs` proves it after every change.

- Start from it for anything with a rifle, also for future soldiers. Do not begin with a bare figure.
- Cloth is a material, not paint on the mesh: `rsField` picks the print, `rsCam` and `rsWeb` stand in for colours. The side shows in tape, squares and panels (`rsLivery`). `kit/docs/RESEARCH-MODERN.md` says what real kit and Defilade taught us.
- **A new object: `kit/docs/ADD-AN-OBJECT.md`,** one page, with a small object to copy and the mortar as examples. Every hand is spoken for in its contract. `film.mjs` refuses a scene with a fault.
- **Every new object is solid, and somebody uses it. Before you draw it, answer three questions: where does he stand, what do his hands hold, how does he get there and away?** Build wheels, grips, sights and hatches to where a man's hands and eyes are (rfHowLayer), never the man to them afterwards. A hatch is a hole. Then `node eras/tools/touch.mjs`: it plays every scene and fails when a limb or gun goes through a thing or another man, or a hand is not on its work. `place=1` finds a free place. `npm test` runs it. A thing with a crew has a contract (`rfObject` and `rfMark`, `eras/src/04zw0-contact.js`; the mortar is the example): `node eras/tools/contract.mjs` first.
- **After every pose, gun or tool: `node eras/tools/hands.mjs look` first, then `measure`.** Hands, wrists and elbows are what an owner sees first and what other tools miss. Repair them before you add anything.
- Its state is not frozen. `kit/eras/README.md` ends with what is still weak; improving that is welcome.
- `bench/` knows only the medieval men and towns. For rifles use `rifle.mjs gauge`, `clip.mjs`, strips of pictures and film with sound.
- The rules of the game do not know the squad. It lives in staged films so far.

## What the bar does not cover

Since version 3 weapons and slung shields give way to bodies, clothes and horses (`kit/src/04zy-berth.js`; measure with `node tools/look/pierce.mjs japan samurai`). Since version 3.2 halberds, bills and glaives have two holds at rest, one for the front and one for the back. The bar covers how men hold their weapons, walk, strike, shoot and fall. Its weakest point is a pikeman with a foe at arm's length. `kit/docs/ART.md`, "Hands, edges, muzzles", says how it is done and lists what is still weak. The kit has the poses for a charge, but its rules do not start one: `node tools/look/clash.mjs` stages it. Skirts still stretch and plumes sink into the ground in falls.

## The weakest points of the bar itself

A critic who built none of it named these. Beat them: steel seen from the front is a dark flat lump; most men at rest share one stiff front pose; hoods are smooth like plastic; the army colour has nearly one tone on every man; towns stand on bare lawn without lanes or worn earth; the French keep has a large empty roof.

## Done means

`check.mjs` shows nothing worse, or the report says why. The new work stood beside the baseline in a blind A/B, judged by someone who did not build it. The report names what still falls short.
