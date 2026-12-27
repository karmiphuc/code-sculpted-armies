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
| **Fieldbook** · **H**, **V**, **C** | Uncover the head, cycle the wearer, then compare the kit and studio cuts at the same pose. Watch the chin strap when the jaw changes. |
| **W**, **[**, **]**, **K** in Fieldbook | Inspect a mounted item, step through the rack or turn to the back. Try the Roman shield grip, the radio pack and the helmet linings. |
| **R** in either page | Reset the camera. Drag to turn, use Shift and drag to pan, and scroll or pinch to zoom. |

![Equipment at matched poses in the kit and studio builds](../docs/studio-kit.jpg)

## Where the shape comes from

- [Measurements](fit/readings.mjs) describe 26 fictional adults studied from the front and side. [Sections](fit/section.mjs) map both views into the centimetres of the rig. [The face cutter](sculpt/life.js) builds the sockets, lids, nose and underlying surface. [The mouth](sculpt/mouth.js) and [hair](sculpt/hair.js) have their own geometry.
- [Casting](fit/casting.mjs) and [variants](fit/variants.mjs) combine those measurements into 54 more heads. These are related designs. The 80 slots are not 80 independent references. [The sitter](sculpt/sitter.js) gets a local mesh so that editing one wearer cannot repaint the next.
- By default [procedural skin](fit/grain.mjs) makes grain, pigment variation, brow shadows and fine lines from the sitter’s measurements. [The preview renderer](review/thumbs.mjs) builds the left plate in neutral clay. This shows where the surface sits under the finish. It cannot tell you whether a model matches a reference.
- [The build](build.mjs) copies the kit to `out/candidate/`, checks every text hook and adds the inspection code there. A changed hook stops the build. The studio does not install into the skill or change the approved source, benchmark or baseline. Its portrait cuts are expensive and intended for one wearer at a time.

### Optional reference fitting

The calibration run used a matched JPEG pair for each measured head. Each file contains both views in one 3:2 image, front on the left. These images are not distributed in the source checkout. A different portrait needs new landmarks and camera stops.

Setting `STUDIO_REFERENCES` to a directory of registered pairs opts into [measuring local skin contrast](fit/dermis.mjs). In that mode **Faces** places the supplied images beside the live head. **Both output pages contain material derived from the supplied files.** Keep those pages, caches and review sheets with their source material. The default build ignores old reference folders and stored calibration data.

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
| `npm run studio:check` | No browser. Verify the hooks, lower detail buffers, measurements, deterministic skin, eyelids, mouth, ears, neck, hair and cache isolation. |
| `npm run studio:test` | Run those checks, build both pages, compare all wearers, exercise desktop and touch controls, inspect both copies of each rack item and run the short pose suite. |
| `npm run studio:review` | Render the comparison sheets, four faces per role and equipment detail in `Review/`. |
| `npm run studio:verify` | Longer checks for simulation parity, motion, planted faults, 49 role plans, head contacts and shoulder seams. |
| `npm run studio:roster` | Check the three lighter assemblies for 245 roster entries at four seeds. |
| `npm run studio:compare` | Compare contact totals with the same serial clip tool on both copies. |
| `npm run studio:calibrate` | With `STUDIO_REFERENCES` set, check the external profiles, rank front crops and render the paired studies. |

### What still needs fitting

The [serial comparison](tests/compare.mjs) on kit 3.6 sampled 5,485 motions at 12 phases each, for 65,820 poses across 245 roster entries. Measured clipping fell from 0.2304 to 0.1863 cm per pose on average. Grip totals matched for each motion. Clipping improved in 171 motions and **increased in 39**. The kit rounds each motion’s total over its 12 phases to 0.1 cm before comparison.

For the next fitting pass, run `npm run studio:compare` and look up `changes.clipping.increases` in `out/logs/comparison.json`. Start with `fjord/archer/shoot`. At phase 2, look at the arrow and string against the head. The archer’s extra 5.7 cm is the sum across the sampled poses. Then check the back gear against the right upper arm of the Spanish and Vale pathfinders in `take1`.

The equipment test checks which mesh is mounted and whether the indices still match. It cannot certify a good fit for every helmet, collar or strap on every jaw. Keep the full outfit and a turned view in the next fitting review.
