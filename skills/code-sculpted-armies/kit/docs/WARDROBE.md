# The wardrobe: how to dress a soldier

Eight artists can work at once: each realm has one file, `src/04xr-REALM.js`, and nobody else needs to touch it.
Looks follow `docs/ART.md`. This page says how to add a piece, how to see it, and what it may cost.

| File | What is in it | Who changes it |
| --- | --- | --- |
| `04xr-vale.js` ... `04xr-japan.js` | the book of one realm, and its own pieces | the artist of that realm |
| `04x-roster.js` | shared hats, suits, small pieces, and `knLook`, which turns a book entry into pieces | everybody may add, change with care |
| `04wz-gear.js` | gear that replaces older pieces when the page loads: shields, bards, crests, elephant cloth, shoes of each realm, bands sewn on coats | everybody may add, change with care |
| `04yzz-stance.js` | how a weapon is held at ease, so that it can be read | rarely |
| `04z-troops.js` | levels of detail, cutting in idle time, the fallen | rarely |
| `05s-shade.js` | the shadow each man throws is cut one level coarser | rarely |
| `03y-weave.js` | the woven, forged and painted surfaces, and the coats of arms | materials |
| `03z-clarity.js` | the shader: dye, dust, wear, light on metal | materials |
| `04uz-engines.js` | the nine siege engines: carpentry, what moves, how they break, see 7 | rarely |
| `04za-pare.js` | the middle level: takes a close shape and pares it down | rarely |
| `04u`, `04v`, `04w`, `04wh` | the pen, body parts and armour, weapons, horses | the owners of the skeletons |

## 1. The two rules that bite

1. **All files share one scope.** If you make `function knFist` and a later file has `var knFist`, yours is gone without a word.
   Put the pieces of your realm inside the `{ ... }` block of your file when only your book needs them. `wardrobe.mjs` reports `kn` names made in two files.
2. **A builder may read only what its key names.** All men with the same key share one shape. A builder gets `o`:
   `o.v` (which look, 0 to looks-1), `o.r` (row of the realm in the painted arms), `o.skin`, `o.c` (the costume from the game).
   Hats must say when they read `o.v`: `knHat(build, "none", { by: "v" })`. Reading `o.s` is reported as a fault.

## 2. A book

```js
{
  const H = knHats, P = knPot;                      // short names, only inside this block
  knDress("vale", {
    people: { skin: 0xd2a17b, hair: [0x4d3120], beard: [0, 1, 2], cut: [0, 1, 0, 2] },
    kit: {
      archer: {
        looks: 4,                                   // how many versions of the body (default 3)
        suit: (v, o) => ["tunic", { hem: 70 }],     // first layer: name of a suit and its options
        over: (p, o) => knBracer(p),                // more layers on the same body piece
        back: (p, o) => knCape(p, { hem: 70 }),     // cape or bundle: a piece of its own
        quiver: { hip: 1, hex: 0x7a4a2a },          // the drawing hand reaches where this says the quiver hangs
        hats: [H.hood("wool", 1, 1), H.kettle()],   // one is drawn by lot for each man
      },
    },
  });
}
```

Every unit in the realm's roster needs an entry with a `suit`. A missing one is reported when the page loads.

| Field of an entry | Meaning |
| --- | --- |
| `looks`, `suit`, `over`, `back`, `hats` | see above |
| `quiver` | options of `knQuiver`: `hip: 1` at the belt, else over the shoulder; `bolts: 1` for crossbows. Never build a quiver inside `back`: the archer would reach for the wrong place |
| `gloves` | `[material, colour]`, or `null` for bare hands. Default comes from the suit (`knGloves`) |
| `shield` | `(p, c, row) => ...` a shield only this unit carries |
| `weapon` | `(p, c, o) => ...` a weapon only this unit carries |
| `horse` | `{ cloth, long, trapper, half, bard, mat, tassels, seat, breed, dress }`, see 3 |

| Field of a book | Meaning |
| --- | --- |
| `people` | skin, hair colours, beards and hair cuts. The shader varies the tone from man to man |
| `worker(p, c, o)`, `workerHat(p, c, v)`, `workerHair(woman, v)` | the villagers |
| `weapons: { sword: (p, c, o) => ... }` | the realm's own version of a weapon, by its name in the game. `axe2` is the second axe. `o.far` is 1 for a spear with a pennon |
| `shields: { round: (p, c, row) => ... }` | the realm's own shield, by its shape |
| `standard(p, bone, row, japan)` | the herald's flag |
| `elephant(p, { tower, realm })` | the elephant and its dress |

## 3. Recipes

**A colour.** `p.use(material, colour, dye)`. Colour is a hex number or a name from `knPot`; 1 means white, for cloth that is dyed.
`dye` 1 is the army colour, 0 is undyed, and values between are faded cloth. Aim for a quarter to a third of the man in the army colour.
Never dye everything: undyed linen, leather and russet around it make a company of many men.
**No large undyed piece may look like the dye of another army.** Indigo in Japan read as the Vale, teal in Jade as Japan, madder in Rome as the Fjord. Such a colour is for stripes and tassels only. For a second tone of your own colour dye with 0.8 or 1.1 in place of 1.
Look at the back too: in play half of your men turn it to you. A cape, a hood, a hem band or a sash must carry the dye there.

**A hat.** `knHat((p) => { p.on(4).use("steel", P.steel); p.loft(...); }, "rim")`. Bone 4 is the head.
The last word says how much hair stays: `"all"`, `"rim"` or `"none"`. Add `{ plume: 1 }` when it has its own crest.
A skull reaches from about y 158 to 182; a loft row is `[y, half width, front, back, z]`, and 10.5, 11, 12.4 at y 168 sits close to the hair.

**A coat or an over-layer.** Call shared pieces in `over`, or write a function `(p, options)`. The number that matters is `off`, the distance from the body in cm:
shirt 0.5 to 1, tunic 1.4, mail 1.7 to 2.6, tabard 3.4, open coat 4.2, leather jerkin over a tunic 4.4, waistband 4.4 on a tunic and 5.4 on a coat, belt on a jerkin 5.2.
Cloth has folds, so two coats need 2.5 to 3 cm between them, and the outer one needs a little more `flare`. With less, the inner one shows through in patches.
Give an under-coat `under: hem` (the hem of the coat over it) and it is drawn in below that coat, so it does not show through.

**A band on a hem.** `knHemBand(p, hem, off, { wide, hex, dye, cuffs })` after the suit. It finds the coat with this hem and follows its very folds. For your own stripes and badges ask `knSewn(p, hem)`: `at(turn, height, out, o)` is a point on the cloth, and `lift(fn)` makes your piece sway with it.

**A hood over a jerkin or mail.** `knMantle(p, "wool", 1, 1, { over: 3 })`. Without `over` the shoulders of the layer below come through.

**Sleeves and plates.** `knSleeves` writes down how thick each sleeve is (`p.sleeves`). `knArmour`, `knPauldron` and `knMantle` read it and close round the thickest one, so always draw the sleeves first.
Under plates press the sleeve flat with `knPressed(off, all)` as its `off`. A sash drawn after `knPauldron` goes under the shoulder plate by itself.

**Cloth that waves.** `p.with({ flutter: 0.05 }, ...)`. With `thick` it gets a lining that waves along with it. Keep `flutter` below 0.5: larger values are kept for linings.

**A smith's apron.** `knApron(p, { low, hex })` has a bib. Under it use `["half", { tassets: 0, ... }]`, or the thigh plates stick out.

**Mail with a dyed skirt.** `["mail", { surcoat: 0, skirt: 12, under: 1, udye: 1 }]`: the quilted under-coat is dyed and shows 12 cm below the mail.

**Shoes.** `knFeet` reads the realm (`p.foot`) and gives it its own last: turned edges, fur and laces, curled toes, white soles, long toes, riding boots, open-work. The table is `knCobbler` in `04wz-gear.js`.

**A suit.** `knSuit.myname = function (p, o) { ... }` in your realm file, then `suit: () => ["myname", {...}]`. Copy `knSuit.tunic` to begin.
Start with hose and feet, then sleeves, then the coat, then the belt. Hands are added for you.

**A back piece.** `back: (p, o) => knCape(p, { hem: 58, realm: o.r, border: 1 })`. Capes hang on the cloak bones, bundles on the chest bone.

**A shield face.** `shields: { round: (p, c, row) => ... }`. Copy one from `knShield` in `04w-arms.js`. The painted badge is material `"arms"` with column and row of the atlas.
The badges are drawn in `03y-weave.js`: `badge.REALM(size, x, y)`, 8 columns for 8 realms. Column 7 is the flank of the horse, 212 by 137 cm.

**A weapon variant.** `weapons: { sword: (p, c, o) => knWeapon.sword(p, c, { len: 78, w: 3.4 }) }`. Bone 21 is the right fist, 22 the left. The blade points up along y.
Draw true sizes. The pen makes blades, shafts, feathers and birds thicker with distance by itself. Each corner knows where it goes when the piece is twice as thick (attribute `bold`), and the shader blends smoothly, so nothing jumps. A builder must therefore give the same number of corners at any thickness.

**A mount dress.** `horse: { trapper: 1, bard: 1, mat: "damask", dress: (p, q, at) => ... }`. `trapper` is the full cloth and `half: 1` its rear half; `bard` 1 is a steel face and chest, 2 adds neck and gold, 3 is lacquer.
`cloth: 1` is a saddle blanket, `long: 1` a longer one, `tassels: 1` a fringed breast strap. `seat` is 0 light, 1 war, 2 eastern, 3 Japanese saddle.
`neck: 0` leaves out the armour of the neck, for a horse with its own (`knCrinet` draws scales on any neck). `breed` is `courser`, `palfrey`, `destrier` or `steppe`; leave it out and the horse is chosen by the unit. `dress` adds what you like on top; `at.breed` says which horse, so pass it on to `knBard`, `knTassels` and friends.

**Materials.** linen, wool, damask, quilt, leather, fur, straw, wood, bone, mail, steel, lames, brig (studs show), brass, gild, kozane (laced scales), lacquer, painted and arms (heraldry), plume, skin, hair.

## 4. How to see it

```
node tools/look/wardrobe.mjs src vale archer --list     cut it without a browser: faults, triangles, time
node tools/look/inside.mjs [src] [realm] [kind]         without a browser: closed shapes that stand inside out (they come out dark)
node tools/look/man.mjs a:vale:archer,longbow:5:20      close study: name:realm:kinds:span:turn:act
node tools/look/stance.mjs NAME vale:guard:stands:3:1 turns=0/40/180   every way this trade stands, seen from several sides
node tools/look/strip.mjs vale guard shift1 0           a man who changes his way of standing, as a strip
node tools/look/sketch.mjs NAME vale:archer:stands 'vale:archer:shoot:*' turns=0/90/180   the same page without a browser: flat colours, 3 seconds
node tools/look/arms.mjs [REALMS] [KINDS]               how weapons are held, as numbers with limits (4b). Ends with an error when one is broken
node tools/look/company.mjs NAME japan:samurai:20 vale:longbow:20 away=1   whole companies marching up and standing, from the game's camera
node tools/look/shots.mjs TAG vale play,fight,march     the realm in play, in a fight, on the march
node tools/troops/blind.mjs TAG src 7                   forty strangers at play size: name them, then open the key
python tools/build.py out/game.html --debug             the whole game
node tools/look/levels.mjs src 1920x1080,2560x1440      how many men are drawn at which level on a screen
```

Look at span 21.4 first. That is the game. Then 13, then 8. Ask three questions: what is he, whose is he, is he a man.

A mistake never hides: a builder that throws draws a bright magenta post in the man's place, writes one line to the console and is kept in `knFaults`.
`wardrobe.mjs` cuts all pieces of all realms at all levels and ends with an error if there is any fault. Run it before each commit.

## 4b. How men stand

`04yzz-stance.js` holds three or four ways to stand for each trade and one way to march. `g` and `d` are the place and direction of the weapon, `o` and `n` the middle and the face of the shield, in cm from the ground between his feet, face to +z and shield hand to +x.
A man keeps one way for 22 to 42 seconds (`knLong`), then changes it one foot after the other; the weapon goes round the outside. After any change run `clip.mjs KIND stand,walk,run,hit` and look at `stance.mjs`: a strapped shield needs its middle about 35 cm in front of him, or the strap goes into the breast.

What the owner wants of the holds (docs/OWNER.md), and how it is built. `arms.mjs` measures all of it for every soldier; run it after any change to a pose. How a fight begins and ends is seen with the acts `alarm` and `calm` of `strip.mjs` and `sketch.mjs`.

- **Two hands on one weapon never cross the breast.** To level a shaft he turns his body, not the shaft: left foot and left shoulder forward (`edge`, `drawn`, `drive` in 04y-motion.js), the left fist on its own side in front, the right one behind at the right hip, half a metre of shaft between. At rest one hand holds the shaft and the other is free, or he stands half turned (`half`) and the shaft stands before his breast with one hand above the other. Limits: the left fist at most 18 cm from the left shoulder towards the right (20 in a blow; 17 is the middle of the breast), at least 30 cm between the fists on a pole or pike, the left forearm not flat across. The column `front` is the same reach as the enemy sees it.
- **A bow is level until he shoots.** It hangs by the grip in the long left arm like a pail, stave by the thigh, string outside, the D open to the sky. `ol` cants it: 0 upright, 1.57 level. It is canted while he takes an arrow and upright only from the nock to the loose; after the last shot it sinks in about a second. A rider lays it slanting over his thighs, neither end more than 50 cm to his left, and while he nocks it leans to his right.
- **A crossbow points to the ground until he aims**: slanting before the thighs in both hands, or by the tiller in the right hand beside the leg. So he marches, because there the cross is seen from behind too. The plane of stock and bow must not lie along the line of the camera (44 degrees), or the cross becomes a stick.
- **A champion has no flag** (`arms.mjs` looks at sixty of each realm), and 05q-standard.js never makes him standard bearer.
- **A javelin is held underhand**: arm down, hand at the middle, shaft level at the hip. Before the throw the elbow is as high as the shoulder, the forearm at a right angle to the upper arm, the hand level with the ear, the shaft level. Then the foot, the hips, the breast, the elbow and last the hand.

How men walk, strike, fall and bend their joints, and how to test it: `docs/MOTION.md`.

## 5. Budgets

Each piece is cut at four levels. You write it once; the pen leaves out what is too small to see, and `knPare` makes the middle level out of the close one by itself.
The level depends on the height of the world in the picture (the span), not on the pixels of the screen, so a large screen does not cost more shapes. Add `js=knNearForce=1` or `=2` to `man.mjs` to see the play or the close level at any distance; the two must match in colour and outline.
A sheet of cloth has two faces only in a close-up. In the coarse levels the pen keeps one and turns it outwards: for a man by itself, for tack on an animal wrap your builder in `knFacing(p, knBody(breed, p.far).f, () => ...)`. `man.mjs ... dbg=1` paints every wrong face magenta.

| Level | Used at | Man on foot, mean now | Rider, mean now | Try to stay under |
| --- | --- | --- | --- | --- |
| 0 far | span above 36, and shadows in play | 1127 | 2852 | 1500 / 3500 |
| 1 play | span 15 to 36, the usual game | 1730 | 3906 | 2000 / 4300 |
| 3 middle | span 9.8 to 15 | 6112 | 12878 | follows from the close level |
| 2 close | span below 9.8 | 13258 | 25003 | 13000 / 26000 |

- The middle level has number 3 because it came last; `p.level` never is 3, a builder is asked for the close shape and `knPare` drops hidden linings and every detail below half a pixel.
- All men together may draw 1.2, 2.6 or 5 million triangles (low, middle, high quality: `knBudget`). When a crowd wants more, the close level begins nearer to the lens (`knPress`), one man after the other. Only the close level gives way. On a slow card the middle one can, too, down to nearly nothing: `knNearAt` from 72 to 104. With 48 riders and 240 men at span 15 that saved 20 % of a picture (software renderer), and a blind judge did not see it; spans 10 to 15 were not judged. The far level must stay beyond span 36: at 24 the same judge missed the lilies on the horse cloths.
- Cutting is paced. A shape that is not there yet is lent from another level, and the shapes that most men ask for are cut first, 4 to 7 ms in each picture. So a picture never waits, and after a sudden zoom the men sharpen within a few seconds. In calm moments the next level is cut ahead.
- **A picture tool must switch the pacing off** (`knShape.budget = Infinity`, `studio.mjs` does it), or it photographs lent shapes and proves nothing.
- A close piece should take less than 10 ms to cut.
- Each look, hat and rank multiplies the shapes the graphics card must hold. 3 or 4 looks and 2 or 3 hats are enough, because dye, dust, tone and size already vary in the shader.
- `p.far` is true at levels 0 and 1. Use it to leave out rows of rivets or buckles, or to make the one sign of a class larger. `p.level` is 0, 1 or 2: keep the steps small, as the falcon does, so nobody sees the change.
- `p.seg(n, least)` gives the number of divisions for the present level. Use it instead of a plain number.
- Changed the shader? Change the name in `Y4.customProgramCacheKey` too.
- Speed against another version: `node tools/look/pace.mjs A=src B=OTHER/src span=21.4 n=600`. Two pages in one browser take turns, because other programs disturb the measurement. `where.mjs` says which part of a picture costs what.
- `load.mjs` measures the first seconds of a battle and a sudden zoom; `zoom.mjs` films a zoom and prints how far each picture jumps; `twins.mjs` shows two levels at the same moment and their difference.
- `node tools/names.mjs src` finds a name that two files declare, and a shader value that nobody feeds. Run it after every new top-level name.

## 6. Signs of the classes

Keep these. They are what a player reads at span 21.4.

| Class | Sign |
| --- | --- |
| falconer | a large bird with spread wings on a long glove |
| slinger | bag of stones at the hip, light tunic |
| champion | never a flag, a pennon or the guidon of his squad (the owner) |
| herald | tall pole and the largest flag; no other man on foot carries one like it |
| samurai | great gilded crest, laced skirts, flag on every back. Of the Japanese pikemen about one in three has one (3 to 12 in a company of 20), so that a wall of flags means samurai. Katana and wakizashi (`knDaisho`) in the army's lacquer and red, hilts before the belly; his naginata is 14 cm longer than other glaives. Elite (upgrade researched, `c.elite`): a second breastplate of gold-edged iron lames, sode 41 by 35 instead of 30 by 27 with gold frame and boss. See it with `knGa.elite=1` (sketch.mjs `js=`) |
| raider, berserker | an axe in each hand, fur on the shoulders |
| skirmisher, javelineer | one javelin level at the hip, a fan of broad-headed spare ones above the shoulder (`knDartFan` in 04wz-gear.js), small shield |
| militia | farm clothes, a tool or a plain spear, one scrap of the army colour |
| archer | bow level beside the thigh, hood or cap, quiver with pale feathers, no body armour |
| crossbow | kettle hat, short quilted coat, crossbow hanging nose down beside the right leg |
| vanguard | a crescent axe as tall as he is, no shield (`knArming` in 04x-roster.js) |
| axeman, mauler | the big axe head or the iron maul held up beside the head; the mauler of Vale and France wears a smith's apron |
| zweihander | a blade as long as a man, broad, with two hooks |
| pathfinder | bedroll and rope on the back (`knTrail`) |
| monk, abbot | long pale robe, cape in the army colour, staff |

Signs that belong to a class in every realm stand in `knArming` (what is in the hands) and `knClassBack` (what is on the back) in 04x-roster.js.

## 7. Siege engines

`engParts` in `04uz-engines.js` lists for each engine its parts: name, parent, place, builder. Names, pivots and heights are those the game moves (`qT`, `ZT`, `XT`), so keep them. One unit is 2.3 cm beside a man.
Timber is `engBeam(p, from, to, width, height)`: chamfered, with its own grain and tone. Iron is `engBand`, rope `engRope`, hides `engHide`, shields `engShield`, cloth `engValance`, wheels `engWheel`.
Whose engine it is must be plain from every side at span 21.4: the wheels, one board of each sill, the ridge or the merlons are painted, a flag flies above the crew, shields hang in the gap between the wheels.
What moves: the trunk of the ram hangs from slings and rises as it swings; the bridge of the tower falls by its own weight when it storms a wall and is hauled up again; the weight of the trebuchet hangs plumb; every flag flies down the one wind. In a wreck the load slides off and lies on the earth, however it is shaped.

| Engine | far | play | middle | close |
| --- | --- | --- | --- | --- |
| ram | 3430 | 4710 | 8550 | 16700 |
| siege tower | 3580 | 4550 | 7680 | 14400 |
| trebuchet | 3580 | 4550 | 7230 | 11500 |
| the six carts | 1770 to 2600 | 2240 to 3390 | 2920 to 5100 | 4070 to 7030 |

`node tools/look/engine.mjs OUT.png kinds=ram realms=vale turns=35,215 zoom=2` looks at them from near; `act=attack phase=0,0.1,0.2` films a blow, `fall=1 phase=0.4,1` the wreck.
