# Troop portrait studio

Open a head in clay, turn it under the light, then check the same wearer in a helmet. This is a close-up study for the 3.6 kit. The roster covers 19 soldiers and one villager. Each role keeps its loadout as you cycle through four wearers.

![Clay and live sculpt in the offline face viewer](../docs/studio-faces.jpg)

## Build the two viewers

Start at the repository root with Node.js 20 or newer and Google Chrome installed. Chrome needs WebGL 2. Set `CHROME_PATH` if your executable is elsewhere. The build uses the kit’s browser helper to render the preview images locally.

```sh
npm ci --ignore-scripts
npm run studio:build
```

Open **Faces.html** or **Fieldbook.html** directly in Chrome. Each page contains its own renderer, meshes built by code, controls and previews. No server is needed. The pages and everything in `out/` are disposable outputs.

| Try this | What to look for |
| --- | --- |
| **Faces** · Select the iron monk, then use **1**, **2**, **3** | The front and profile stops line up with the left plate. The middle stop gives a three-quarter view. |
| **W**, **S**, **L** | Drag the divider, switch the live head to clay, or put the key light on the other side. Watch the fold below the eye and the line from the brow to the nose. |
| **D** in either viewer | Switch the skin on the live head. Try the third iron monk's lower lids, then the second longbowman's cheeks. The camera and pose stay put. |
| **Fieldbook** · **H**, **V**, **C** | Uncover the head, cycle the wearer, then compare the kit and studio cuts at the same pose. Watch the chin strap when the jaw changes. |
| **W**, **[**, **]**, **K** in Fieldbook | Inspect a mounted item, step through the rack or turn to the back. Try the Roman shield grip, the radio pack and the helmet linings. |
| **R** in either page | Reset the camera. Drag to turn, use Shift and drag to pan, and scroll or pinch to zoom. |

![Equipment at matched poses in the kit and studio builds](../docs/studio-kit.jpg)

## Where the shape comes from

- [Measurements](fit/readings.mjs) describe 26 fictional adults studied from the front and side. [Sections](fit/section.mjs) map both views into the centimetres of the rig. [The face cutter](sculpt/life.js) builds the sockets, lids, nose and underlying surface. [The mouth](sculpt/mouth.js) and [hair](sculpt/hair.js) have their own geometry.
- [Casting](fit/casting.mjs) and [variants](fit/variants.mjs) combine those measurements into 54 more heads. These are related designs. The 80 slots are not 80 independent references. [The sitter](sculpt/sitter.js) gets a local mesh so that editing one wearer cannot repaint the next.
- By default [procedural skin](fit/grain.mjs) makes grain, pigment variation, brow shadows and fine lines from the sitter’s measurements. [The preview renderer](review/thumbs.mjs) builds the left plate in neutral clay. This shows where the surface sits under the finish. It cannot tell you whether a model matches a reference.
- [The build](build.mjs) copies the kit to `out/candidate/`, checks every text hook and adds the inspection code there. A changed hook stops the build. The studio does not install into the skill or change the approved source, benchmark or baseline. Its portrait cuts are expensive and intended for one wearer at a time.

### Skin detail

All 80 wearers get two finishes in **Portrait** and **Head study**. Open **Fieldbook**, press **H** to uncover a face, cycle through the four wearers with **V** and compare the earlier and detailed skin with **D** or the button under **?**. The separate **Original / Split / Studio** control compares the underlying kit and studio models. **Clay head** and **Game close-up** keep their existing materials. In **Faces**, choose **Before** or **After** below any of the 26 measured heads. The other 54 are available in **Fieldbook**.

The default [finish](fit/complexion.mjs) builds on seeded grain. It traces each upper and lower lid separately, follows the cheek and forehead folds and puts fine lines inside that wearer's lip borders. Each extra wearer gets their own grain. Contrast and pigment go into a copy of the chart so another face can still use the original. Switching finishes swaps textures on the existing actor. No points, rig assignments or equipment transforms move.

Leave `STUDIO_SKIN` and `STUDIO_REFERENCES` unset to build everything above from source. To use an optional [material pack](fit/primary.mjs), point `STUDIO_SKIN` at its directory. Keep both resulting pages with the pack. The measured maps are private.

| Pack | Detailed finish |
| --- | --- |
| None | Procedural on all 80 |
| Original, no format field | The original 20 maps and procedural skin on the remaining 60 |
| `"format": "cast-v1"` | 26 registered maps including six second wearers, plus 54 transfers made on demand |

Each `<sitter>.skin.gz` holds a 704 × 790 chart of interleaved contrast and pigment bytes. The `skin.json` manifest supplies `width`, `height` and `faces` keyed by sitter. Each entry holds SHA-256 digests of the uncompressed bytes (`sha256`) and the JSON-encoded measurements (`landmarks`). Missing, extra, malformed and mismatched entries stop the build. The [transfer](fit/transfer.mjs) locates each eyelid and lip in the donor chart using the same landmarks that define the recipient. It blends the two channels before the renderer takes surface gradients. Run `node studio/tests/transfer.mjs` for the coordinate checks and a full transfer test with generated maps.

After a source-only build, `node studio/review/skin.mjs` writes two small comparisons to `out/skin-study/`. The orange overlay shows where the profile measurement reaches a posed head. This diagnostic also checks that the corrected patch reaches the nose and leaves the cheek. It runs on a separate copy of the viewer.

### Optional reference fitting

The calibration run used a matched JPEG pair for each measured head. Each file contains both views in one 3:2 image, front on the left. These images are not distributed in the source checkout. A different portrait needs new landmarks and camera stops.

Setting `STUDIO_REFERENCES` to a directory of registered pairs opts into [measuring local skin contrast](fit/dermis.mjs). This separate calibration mode uses all 26 pairs, disables the finish switch and cannot be combined with `STUDIO_SKIN`. In that mode **Faces** places the supplied images beside the live head. **Both output pages contain material derived from the supplied files.** Keep those pages, caches and review sheets with their source material. The default build ignores old reference folders and stored calibration data.

## Reading the checkpoint

These are measurements from the original study, before the port to 3.6. The later pass changed the bridge, ears and casting. The generated studies informed both the fitting and the comparisons.

| Check | First human checkpoint | Revised checkpoint |
| --- | ---: | ---: |
| [Profile error](tests/profile.mjs) over 8,687 exposed rows | 2.247 mm | 1.140 mm |
| Bridge region alone, 2,179 rows | 3.678 mm | 0.404 mm |
| [First match in 26 front crops](review/resemblance.mjs), finished | 26 | 26 |
| Same ranking with the 3D head in bare clay | 22 | 18 |
| Clay with the light reversed | 23 | 22 |
| [Depth difference](tests/faces.mjs), Iron monk II and Samurai II | 1.774 mm | 7.657 mm |

Profile error is the root mean square distance between the exposed outline in a side study and the edge of the projected bare triangles. Where facial hair hides the jaw, the comparison stops above it. Matching uses local tones and edges in a fixed front crop. A lower profile error coexisted with fewer first matches in clay. None of these checks measures recognition by a person.

For separation, sample the front skin every 2.5 mm. At common points subtract the mean depth offset, then take the root mean square of the differences. Hair, eyes, ears, clothes and colour are excluded. In the revised cast the closest of 3,160 pairs by that measure is Villager II and Legionary I at 2.079 mm. The median is 5.599 mm. The public geometry test repeats that calculation, writes `out/logs/faces.json` and [renders that pair](review/nearest.mjs) in clay and colour at `out/nearest.jpg`. Its thresholds guard this particular cast against regressions.

## Checks and review

| From the root | Scope |
| --- | --- |
| `npm run studio:check` | No browser. Verify the hooks, lower detail buffers, measurements, deterministic skin, eyelids, mouth, ears, neck, hair, cache isolation and the 39 equipment fits at both close detail levels. |
| `npm run studio:test` | Run those checks, build both pages, compare all wearers, exercise desktop and touch controls, inspect both copies of each rack item and run the short pose suite. |
| `npm run studio:review` | Render the comparison sheets, four faces per role and equipment detail in `Review/`. |
| `npm run studio:verify` | Longer checks for simulation parity, motion, planted faults, 49 role plans, head contacts and shoulder seams. |
| `npm run studio:roster` | Check the three lighter assemblies for 245 roster entries at four seeds. |
| `npm run studio:equipment` | Check the 39 pairs across four outfit seeds at 12 and 48 phases, then check the stock, guard, quiver and shield in other poses. Repeat at both close detail levels and both timings of the kit’s alternating weapon check. |
| `npm run studio:compare` | Run the same serial clip tool on both copies. Fail if any motion gets worse in any of the five categories. |
| `npm run studio:calibrate` | With `STUDIO_REFERENCES` set, check the external profiles, rank front crops and render the paired studies. |

### How the equipment fits changed

Kit 3.6 covers 245 roles and loadouts. The [serial comparison](tests/compare.mjs) measures 5,485 motions at 12 phases each, or 65,820 poses. Each row below compares a studio build with the same kit. The kit reports a motion’s total to the nearest 0.1 cm.

| Standard detail, seed 7 | Clipping per pose | Motions improved | Motions worse |
| --- | ---: | ---: | ---: |
| Kit 3.6 | 0.2304 cm | — | — |
| Portrait checkpoint `e09a01a` | 0.1863 cm | 171 | 39 |
| Equipment refit | 0.1465 cm | 268 | 0 |

The [equipment test](tests/equipment.mjs) follows the original pair in each of the 39 motions at standard and portrait detail. It also checks the militia’s other three weapons and a second swordsman outfit. The [fittings](sculpt/clearance.js) change stock shapes, guards, straps and the path of the hands. The moves use the head and chest as reference frames. The fitter leaves the facial meshes and the head and neck transforms intact.

The 39 reported pairs all clear. Across those motions, the sum of the sampled overlaps fell from 1,266.0 to 303.7 cm. The gauge now finds no clipping in 24 motions. In the other 15 it still finds 26 separate contacts that were present at the portrait checkpoint.

Read the individual pair and the whole motion together. At phase 2 of `fjord/archer/shoot`, the arrow used to go 2.4 cm into the head envelope. The refit clears the pair and brings the whole motion from 20.1 cm to zero. In `spain/pathfinder/take1` the [pack straps](sculpt/trail.js) now clear the upper arm. The motion drops from 75.5 to 18.6 cm because the scabbard still presses into the right thigh.

After `npm run studio:compare`, see `out/logs/comparison.json` for totals and `out/logs/portrait-serial.json` for individual contacts. Grip scores match for every motion. The gauge samples particular poses and uses padded body regions. Inspect the dressed wearer from the side and through the turn as well.

Two crossings fell between the sampled poses. The Spanish bowstring caught a raised panel of the sleeve as it returned. The Roman arbalester’s stock grazed the stitching on his sash one tick before the last pictured pose. The equipment test now traces the moving edges through all 13 ticks of each return stroke.

The four usual Japanese militia outfits wear headbands or wraps. Seed 3 puts a wide reed hat over the same sword stroke. Moving the hand far enough to clear the old brim stretched a sleeve during a rush. The revised weave turns up on the sword side, and the hand travels in a slightly wider arc. The extended test traces the weapon and the hand under both reed hats with the short sword, club, axe and mace. It also checks the French guard’s cloak against five other helmet and face combinations.

On the Dune mounted archer, moving the quiver out of the hand’s path put the resting string through the feathers. The quiver stays at the hip. A second arm solve carries the draw around the headwrap and blends back into the original reach after release. The test checks the string through all 228 ticks of the second idle pose and compares the reach with the checkpoint at 48 phases. The hand reaches the feathers a phase later on some portrait outfits, so each cut has its own reference readings.

The first four mounted archers all wear long sleeves. Seed 23 has a short quilt over a full shirt. When the draw changed, the quilt pulled across the elbow. The new hem ends just above the bend and the padding is 4 mm thinner. At phase 2 of `shoot`, the greatest stretch at the right elbow in the standard mesh fell from 5.03 to 3.91 cm. The test exercises both shooting motions and the high tool stroke on the French work shirt.

The Jade worker only needs a wider stroke in the conical hat. Routing the same motion through a cloth wrap strained the sleeve on seed 28. The two wraps now retain the original pose at every measured phase.

The halberd’s butt crosses the breastplate for only part of the turn. A permanent change of grip made the left elbow snap on another outfit. During the close turn the support hand now slides up the shaft. The usual solve still records the wrist’s motion. At phase 36 of 48 both arms and the weapon follow the original motion again.

On the Dune pathfinder, moving the strap off the upper arm exposed a second problem during recoil. The waist strap now runs higher and narrows beside the elbow. The hand carries the axe slightly forward at the bottom of the arc. The extended test checks both pack styles against the arms and chin.

The Dune coat compresses where the leather crosses the shoulder, leaving the stitched strap and both buckles visible. The veil needs room under the cheekbones as well as in front of the beard. Its upper fold follows the head while the sides settle against the shoulders. The extended test traces the edges of the face and cloth against each other, then checks for stretched seams through four head turns.
