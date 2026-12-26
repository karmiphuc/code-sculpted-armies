# What we learned about modern soldiers

Studied on 26 December 2026, before the second build of the squad. Only what a source shows or says is listed as fact. No picture from these sources is in this repository.

## Defilade

Isometric RTS by RBGames, a solo developer. Early Access on Steam since 15 December 2026.

Seen: the ten store screenshots at 1920 × 1080, the two-minute trailer at 1080p (48 moments and close crops), 41 public still frames from 14 YouTube videos, store text, reviews and forum topics. **Not seen:** the YouTube videos themselves (the site asked for a check that a person must pass), Reddit, and the game being played.

| What it does | What we took from it |
|---|---|
| Men wear field uniforms. The side shows only in small bands on arms and legs, and in the helmet | The army's colour is tape on arm and helmet, a square on each shoulder and panels on chest and back, no longer whole shirts |
| Factions differ in cloth: snow trousers under dark jackets, dark green, sand, civilian clothes | A print for each army (`rsField`), six to choose from |
| From the camera a man is a small dark shape, in most pictures 40 to 110 of 1080 pixels high, with a long shadow. Outline and pose carry him | One big shape for each role; the print loses its small pale flecks with distance |
| The ground tells the fight: craters with dark middles, tank traps, footprints, debris | Craters in three sizes, tank traps, ammunition boxes, spent brass |
| A rifle squad is nine men: a team leader and two fire teams; medics and marksmen join it. Medics use stretchers and drag the wounded | Medic with a folded stretcher; `rsSection` is nine men |
| Trenches with nets against FPV drones | A drone pilot |

Players praise the small-scale fights, the detail on zooming in and the soldiers who act for themselves. They complain about soldiers who leave cover or face the wrong way in big battles, and about speed. For us: behaviour and frame rate matter as much as looks.

## Real soldiers

Fourteen photographs from Wikimedia Commons (US Army and Marine Corps, public affairs and equipment pictures), looked at one by one.

| Seen or read | What we built |
|---|---|
| MultiCam has seven colours: cream B8A78B, dark brown 48352F, tan 967860, brown 6F573F, dark green 5A613F, olive 8C7D50, pale green 85755C. A brown-to-tan ground, a green gradient over it, small opaque brown and cream shapes on top [1] | `04zp-cloth.js` makes the print in this order with these values, for every pixel |
| On the swatch the shapes lie flat and ragged, wider than high | Noise stretched sideways, with a fine second noise at the edges |
| Shirt, vest, belt, pouches and helmet cover share one print but not one batch: some new, some washed pale. Plain green or coyote vests also occur | Three strengths of cloth, three vests |
| The combat shirt has a thin plain body and printed sleeves, for wear under a vest [2] | One group of men wears it; others wear the jacket over the belt line |
| Sleeves lie close to the arm; a pocket with a field of pile sits on the upper arm | Slimmer sleeves, pocket, patches |
| Boots are rough brown hide with a dark sole. Rifles are often coyote from butt to muzzle | `rsBoots`, a coyote rifle |
| Eye protection is part of the head system [3]. Skin is painted; helmets carry nets with cloth strips, pads of pile and a large mount on the brow | Glasses, neck cloth, face paint, stubble, by the man's number |
| Pistols are worn by some, at the hip | Only leader, marksman, medic and drone pilot have one |
| Ukrainian troops used yellow tape, later blue, also green; Russian troops white bands, later red [4] | Tape as the mark of the side |
| The Russian EMR print: black, brown and dark green pixels on light green; small spots that group into large ones [5] | Print 1. Its exact colours are ours: the source gives none |

## Tarkov

Twenty official store screenshots of Escape from Tarkov. Its men look real because gear lies in layers (shirt, vest, rig, pack), faces are half covered, colours are muted and few things are the same on two men. It is a first-person game with scanned gear: a goal for close pictures, not for a man 60 pixels high.

## Crews and other armies

Eighteen more photographs from Wikimedia Commons, found through the Wikipedia articles on the M224, mortars, the M777, the D-30, Ratnik and flight helmets.

| Seen | What we built |
|---|---|
| Two men kneel at a mortar, one lays with a hand at the tube, one holds the next bomb ready. When it fires both bend away, hands at their ears; smoke stands up from the mouth | Three men: one lays, one drops the bomb and ducks, one hands bombs up from the crate |
| Bombs: a drop-shaped body, rings of pale charge round the tail, fins | `rfBomb` |
| Howitzer: men in helmets and vests at the breech, the chief stands apart, shells wait nose up on a pallet. The fire is several metres wide, dust rises along the ground, the brake throws smoke to both sides | `rfHowitzer`, `rfPallet`, `rfReport` |
| The eastern print seen from two metres: small green and dark squares, hardly any brown, one green from afar | Print 1 made finer and greener |
| Eastern helmets reach over the ears; many carry goggles, bare or under a lump of green cloth | `rsHelmetEast`, `rsGoggleBag` |
| Tank crews of the east wear a padded, ribbed cap | `rsTankHead` |
| Aircrew: a glossy shell with a dark visor | `rsFlightHead` |

What irregulars and hired men wear is ours, from the trailer of Defilade and general knowledge, not from a counted source. The tank, the howitzer and the mortar are no real types.

## Not taken over

- The red cross: its use is protected by law. Our medic has a white cross on green, the sign for first aid.
- Badges, name tapes and flags of real units.
- Blood trails and severed limbs, which Defilade shows.

## Sources

1. https://en.wikipedia.org/wiki/MultiCam
2. https://en.wikipedia.org/wiki/Army_Combat_Shirt
3. https://en.wikipedia.org/wiki/Integrated_Head_Protection_System
4. https://en.wikipedia.org/wiki/Combat_identification
5. https://en.wikipedia.org/wiki/EMR_camouflage
6. https://store.steampowered.com/app/5246700/Defilade/ and its community pages
7. https://www.defilade.site/ (fan site: factions, squads, healing)
8. https://store.steampowered.com/app/3932890/
9. https://en.wikipedia.org/wiki/M224_mortar, /Mortar_(weapon), /M777_howitzer, /D-30_howitzer, /Ratnik_(program), /Flight_helmet (photographs)
