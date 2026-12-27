# How to add an object

For the modern layer (`eras/`). The mortar is the worked example; its code is in `eras/src/04zw1-heavy.js`. The code on this page is quoted from the source, and `contract.mjs` fails when a quote no longer fits.

**Before you draw, answer four questions:** Where does each man stand? What does each hand hold? What moves? What goes into it? Build the wheel where the hand is, never the man to the wheel afterwards.

## 1. Build the shape and mark its grips in the same line

Work in centimetres. The object stands at its own origin on the ground and looks along +z; +x is to its left. The handle of the mortar's wheel is drawn and marked together, so the grip moves when the handle does:

```js
rfMark(p, "wheel", [x, y + 6, z + 5.8], { bar: [0, 0, -1], from: [1, 0.35, 0], r: 1.7 });
```

- the place is the middle of the closed fist
- `bar`: the way the thumb points along the handle
- `from`: the side the arm comes from
- `r`: how thick the handle is. A fist needs about 9 cm of its length

What moves gets a bone of its own (`p.on(2)`), and `rfPropMoves` turns it. A hole is really hollow, as deep as anybody can look.

Look at it: `node eras/tools/thing.mjs OUT rfMortar`

## 2. Write the contract

```js
rfObject("rfMortar", {
grips: { wheel: { hand: "L" }, sight: { hand: "R" } }, openings: { mouth: { takes: "rfBomb", deep: 60 } },
layer: { at: [46, 37], faces: -90, role: "mortar", plan: "mortarLay", left: "wheel", right: "sight", works: [0.8, 4.5], hands: ["grip", "grip"] },
beside: { crate: { thing: "rfBombCrate", at: [-95, -28], faces: 90 } },
```

`touch`, `grips`, `stands`, `openings` and `moves` must all be there. What it has none of is said: `"none"`. The full list stands above `rfObject` in `eras/src/04zw0-contact.js`. Never put a new name into `rfOwed`.

Check it: `node eras/tools/contract.mjs`

## 3. Write the plans with names, not numbers

A plan begins with the man's stand. After that a hand goes to a grip by its name: `8` is a grip of the object, `10` a grip of what he carries.

```js
[0, "duty", "rfMortar.layer", [], shots]
[back, 8, "wheel"], [c + 1.45, 8, "wheel"]
[c + 1.80, 10, "body", i, [-0.5, 0, 0.85]]
```

What is carried leads and the hands follow. It has a way through named places: out of the crate, to the place where both men reach it, over the mouth, in along the tube. Let nobody start a movement before he has ended the last one: a man who bent down while he was still kneeling down hung with his knee in the air.

## 4. Put it into a scene

Name the object and its place. Men, plans and what stands beside it come from the contract.

```js
crew: ['rfMortar', 0, 0, -60]
```

## 5. Check, look, film

| Command | Answers |
|---|---|
| `node eras/tools/ready.mjs mortar` | May it be filmed? Contracts, contact, weight and limbs of this scene |
| `node eras/tools/hands.mjs look OUT "mortar\|west\|mortarLay\|3.6"` | Hands and arms close up |
| `node eras/tools/contract.mjs vary` | Does it hold for other men, other armies, turned about? |
| `node eras/tools/film.mjs OUT scenes=mortar stills=1.3,3.4,5` | The real picture |

The film refuses a scene with a fault, in every second it is asked to show, and it refuses when its actors stand otherwise than in the checks. To look at a fault add `anyway=1`: the picture gets a red bar and FAULTY in its name.

Then look at close-ups from several sides. The checks do not see whether a pose is natural, nor whether a thing looks right.

## 6. Prove the check

Plant the fault your object could have in the list of `contract.mjs spoil` and see it caught. A check that has never failed has not been tested.

## What went wrong with the mortar

| Fault | Why no check saw it | Now |
|---|---|---|
| Hands beside wheel and sight | They were measured against typed numbers, not the object | Grips are marked in the shape |
| The bomb went in through the side of the tube | Nobody looked at what is carried | It must enter by the mouth |
| The bomb crossed a disc hidden in the tube | Ten looks a second | Crews are looked at sixty times a second |
| A knee 10 cm in the air | Only hands and limbs were asked | `weight.mjs` asks what carries each man |
| Two men stood in each other in a scene without objects | Such scenes were never played | Every scene is played, as the film plays it |
