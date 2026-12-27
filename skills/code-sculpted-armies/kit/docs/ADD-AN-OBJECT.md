# How to add an object

For the modern layer (`eras/`). Two worked examples:

- **The exploder**, `eras/tools/faults/exploder.js`: one box, one man, both hands on a bar. It is the smallest complete object, every line it needs in twenty-five. Copy it to begin.
- **The mortar**, `eras/src/04zw1-heavy.js`: three men, a wheel, a sight, bombs that pass from hand to hand.

The code on this page is quoted from those files, and `contract.mjs` fails when a quote no longer fits.

**Before you draw, answer four questions:** Where does each man stand? What does each hand hold? What moves? What goes into it? Build the wheel where the hand is, never the man to the wheel afterwards.

**Where things go**

| What | File |
|---|---|
| The shape, its contract, its plans and hands | a new file `eras/src/04zw5-NAME.js`. All files are joined in the order of their names, and yours must come after `04zw0-contact.js`. Each name exists once in the whole program |
| The scene | `eras/tools/scenes.mjs` |
| A fault you have planted | the list in `eras/tools/contract.mjs`, under `spoil` |

## 1. Build the shape and mark its grips in the same line

Work in centimetres. The object stands at its own origin on the ground and looks along +z; +x is to its left. A bar and its marks are drawn together, so the grip moves when the bar does:

```js
p.tube([[-16, T.bar, 0], [16, T.bar, 0]], 1.6, { seg: n, cap: "bt" });
rfMark(p, "barL", [9, T.bar, 0], { bar: [-1, 0, 0], from: [0, 0.5, -1], r: 1.6 })
```

- the place is the middle of the closed fist, in the middle of the bar
- `bar`: the way the thumb points along it
- `from`: the side the arm comes from
- `r`: how thick it is

A fist needs 9 cm of the bar for itself, with nothing else running through it: not the shaft, not the other fist. The grips that work today: for a kneeling man 50 to 75 cm above the ground and 31 to 43 cm before him, for a standing man 99 to 106 cm above it and 38 before him. His arm is 60 cm long.

What moves gets a bone of its own (`p.on(1)`), and `rfPropMoves` turns or shifts it. A mark hangs on the bone that is on when it is made. A hole is really hollow, as deep as anybody can look.

```js
rfPropMoves.rfExploder = (B, t) => { B[12 + 7] = -rfExploderAt.down * knSmooth(rfExploderAt.press, rfExploderAt.press + 0.3, t); };
```

(`B` holds twelve numbers for each bone; bone 1 begins at 12, and 3, 7 and 11 of the twelve are its shift along x, y and z.)

Look at it, seconds after every change: `node eras/tools/thing.mjs OUT rfExploder`. Yellow is the bar in the fist with the thumb at the thick end, blue the side the arm comes from, red an opening or a place.

## 2. Write the contract

```js
rfObject("rfExploder", {
grips: { barL: { hand: "L" }, barR: { hand: "R" } }, openings: "none",
moves: { plunger: { bone: 1, how: "6 cm down when he fires" } },
stands: { firer: { at: [8, -34], faces: 0, role: "mortar", plan: "exploderFire", left: "barL", right: "barR", works: [1.0, 5.0], hands: ["grip", "grip"] } },
```

- `at` and `faces`: where he stands in the object's own centimetres, and which way he looks. 0 looks along +z, as the object does; 90 looks towards +x
- `left` and `right`: **each hand is spoken for.** A grip by its name, `"carries"` (what he brings), or `"free"` (nothing of this thing). A hand that hangs in the air beside the thing for a reason says it: `idle: "he lifts his hands off the wheels before the shot"`
- `works`: the seconds during which both hands must stay on their grips
- `role`: what he wears, and whether his rifle hangs on his back. Who needs both hands takes `mortar` (his rifle hangs on his back) or `loader` (no rifle); `officer` wears a pistol
- `beside`: what always stands with it, like the crate of the mortar:

```js
beside: { crate: { thing: "rfBombCrate", at: [-95, -28], faces: 90 } },
```

`touch`, `grips`, `stands`, `openings` and `moves` must all be there. What it has none of is said: `"none"`. The object stands on the ground and hangs together, and says so when it does not: `rests: "hands"`, `digs`, `loose`. The full list stands above `rfObject` in `eras/src/04zw0-contact.js`. Never put a new name into `rfOwed`.

Check it: `node eras/tools/contract.mjs`

## 3. Write the plan and the hands with names, not numbers

**The plan** says what the man does, and when. His stand comes first, then his posture, then one table for each hand. Rows go up in time, here and in the tables: one that comes too early is skipped or takes his hands off, so the contract refuses it.

```js
rfPlans.exploderFire = [[0, "duty", "rfExploder.firer", [], []], [0, "post", "kneel"], [0.02, "hand", "blast"], [0.02, "right", "blast"], [6, "end"]];
```

| Row | Means |
|---|---|
| `"duty"` | his stand, then the ways of what he carries, then the seconds of the shots |
| `"post"` | a posture from `rfMoves`: `kneel`, `rise`, or one you write |
| `"hand"`, `"right"` | from here on his left or right hand follows this table |
| `"look"` | he turns his head, in radians |

**A table** says where a hand is, second by second, counted from the row that began it:

```js
L.blast = [rfFrom(0), [0.5, 8, "barL", 9], [0.8, 8, "barL"], [6, 8, "barL"]]
rfStays.add("blast");
```

- `rfFrom(0)` for the left, `rfFrom(1)` for the right: from wherever the hand hangs
- `8` is a grip of the object. A number after the name means: so many centimetres before it, with the hand still open. First 9 before it, then on it
- `10` is a grip of what he carries: `[c + 1.80, 10, "body", i, [-0.5, 0, 0.85]]`
- `2` is a place in his own centimetres. Only for a hand that is on its way or shields an ear, never for one that works
- `rfStays`: the hand stays where the last row left it. Without it, it goes back to the rifle

What is carried leads and the hands follow. It has a way through named places: out of the crate, to the place where both men reach it, over the mouth, in along the tube. Let nobody start a movement before he has ended the last one: a man who bent down while he was still kneeling down hung with his knee in the air.

## 4. Put it into a scene

One line in `eras/tools/scenes.mjs`. Name the object and its place; men, plans and what stands beside it come from the contract.

```js
crew: ['rfMortar', 0, 0, -60]
```

That is: to the side and ahead in tiles (153 cm), and its turn in degrees. A scene also says `secs`, `from` (the second it begins), `span` (tiles across the picture; 0.95 is one kneeling man, 2.1 a crew), `up` (how high the camera looks) and `pitch` (0.3 is low, 0.9 from above). Copy the line of the mortar.

## 5. Check, look, film

| Command | Answers |
|---|---|
| `node eras/tools/ready.mjs mortar` | May it be filmed? Every check below, for this scene |
| `node eras/tools/contract.mjs` | The shape: on the ground, whole, grips a fist can close round, every hand spoken for |
| `node eras/tools/touch.mjs scenes=mortar` | Hands on their grips; nobody goes through a thing or another man |
| `node eras/tools/body.mjs scenes=mortar` | The man himself: arms, legs, the rifle on his back, eyes, idle hands, jumps |
| `node eras/tools/weight.mjs scenes=mortar` | Does the ground carry him? |
| `node eras/tools/contract.mjs vary` | Does it hold for other men, other armies, turned about? |
| `node eras/tools/film.mjs OUT scenes=mortar stills=1.3,3.4,5` | The real picture |
| `node eras/tools/film.mjs OUT scenes=mortar stills=3.4 close=rfMortar` | The crew close up from four sides, without the grass. `close=mortar2` for one man, `span=0.6` to go nearer |

The film refuses a scene with a fault, in every second it is asked to show, and it refuses when its actors stand otherwise than in the checks. To look at a fault add `anyway=1`: the picture gets a red bar and FAULTY in its name.

When a hand is not on its grip, the message says whether he could reach it. **Out of reach**: let him stand nearer, bow or turn, or build the grip nearer. **He could reach it**: look at the row of his hand at that second and at `from`. A press or a wheel that moves can take a grip out of reach later than it began.

**Then look at close-ups from four sides, whatever the checks say.** They do not know whether:

- a pose is natural, or a man works the way people do
- the object looks right, has the right size, or stands in the right light
- a thumb lies on the usual side: an underhand grip on a round bar passes
- a hand lies on the thing where no grip is

## 6. Prove the check

Plant the fault your object could have and see it caught. One line in the list of `contract.mjs spoil`: what is wrong, how it is done, who must see it, a word of the answer, and the scene.

```js
['nobody says what a hand does', "rfObject('rfX',{build:rfMortar,touch:'solid',grips:'none',stands:{a:{at:[0,0],faces:0,role:'mortar',plan:'mortarLay',left:'free'}},openings:'none',moves:'none'})", 'load', 'what does his right hand do'],
```

`load` is the contract itself, `mesh` the check of the shape, `touch` the played scene. A check that has never failed has not been tested. `node eras/tools/faults.mjs` does the same on a larger scale: it breaks the exploder in some forty ways and asks whether the film would have been refused.

## What went wrong before

| Fault | Why no check saw it | Now |
|---|---|---|
| Hands beside wheel and sight | They were measured against typed numbers, not the object | Grips are marked in the shape |
| The bomb went in through the side of the tube | Nobody looked at what is carried | It must enter by the mouth |
| The bomb crossed a disc hidden in the tube | Ten looks a second | Crews are looked at sixty times a second |
| A knee 10 cm in the air | Only hands and limbs were asked | `weight.mjs` asks what carries each man |
| Two men stood in each other in a scene without objects | Such scenes were never played | Every scene is played, as the film plays it |
| Two hands worked in the empty air | The contract said nothing about them, and nothing was asked | Every hand is spoken for |
| An object hovered 30 cm above the grass | Only its grips were measured | It stands on the ground, in one piece |
| Arms through each other, a rifle through the pack, a shin through the other knee | A man was asked about others, never about himself | `body.mjs` |
