# His nose was on his cheek

*Karmi's devblog, 31 December 2026*

Hello cả nhà. Hello everyone.

Today I told my agent we might be ready to open-source this.

A funny thing to say on GitHub. You can already read the code here. But if we take away all the pictures we used to make the heads, how much of what you see can you make on your own machine?

You can even see where the renderer tried to put an extra nostril. :)

## Short version

- I asked my agent to finish the other sixty faces and leave the heads, helmets and weapons exactly where they were.
- A wrinkle needs an address. Halfway along this man's lower eyelid is a useful one. Column 240 of another man's picture is a gamble.
- Even with the right address, a moving head can leave part of its skin behind. The giveaway was a little crescent on a cheek.
- You can build both sides of the comparison below from source. The original studies and the materials measured from them stay private.

![The third iron monk and the third archer, each before and after the procedural skin pass](skin-from-code.jpg)

*Look at the lower lids on the monk and the edge of the archer's lower lip. Both sides are live renders of the same head, with the same lens and light.*

## Four people share a kit

The [roll call](../../studio/catalog.mjs) has nineteen soldiers and a villager. Each has four possible faces. We'd finished the first person in every row.

Six of the remaining sixty had their own front and side studies. The other 54 were [assembled from the features of those 26 people](../../studio/fit/variants.mjs). You could have one person's eye spacing, another person's mouth and a third person's hairline. Each head already had its kit.

That last bit matters. Changing a cheek to suit a picture is quite an expensive way to move a chin strap.

## What can travel from one face to another?

A picture of a cheek includes pores, freckles and perhaps the shadow of a nose. Copy the lot and you get a face which brought its own light to work.

The [measurement code](../../studio/fit/dermis.mjs) keeps two numbers per point. How light or dark is this spot compared with its neighbours? How much red is there relative to green and blue, again compared with nearby skin?

Say you double the light across a cheek. On a log scale that adds the same number to every point. Take the average over a small patch and subtract the average over a larger one. The extra light cancels out. In practice we add a small offset to protect the dark areas, so the cancellation is approximate.

To do that quickly, store the sum of everything above and to the left of each corner in a grid. Four lookups give you the sum inside any rectangle. With this summed-area table a wide patch of forehead costs about as much to average as a tiny one.

That still leaves shadows with sharp edges. [Yuxuan Han and colleagues' WildCap work at CVPR 2026](https://yxuhan.github.io/WildCap/index.html) tackles the harder problem of estimating the colour a face would have without the light in a phone video. Our much simpler filter can keep a sharp shadow along with a crease. That's one reason to put the light on the other side and look again.

In the public build the starting point is [repeatable grain](../../studio/fit/grain.mjs). The [skin code](../../studio/fit/complexion.mjs) follows that person's brow, lid edges, cheek folds and lip borders. The same seed gives the same speckles every time. In the studio we can also supply the measured maps. The two editions share the shape and the renderer. Their pictures differ.

## Halfway along whose eyelid?

Imagine you want the point a quarter of the way from the inside corner of an eye to the outside corner. Start with the head you're dressing. Look up that fraction on the other head.

```js
const u = (px - t.start) / t.span
const x = s.start + u * s.span
```

Here `t` is the target eye and `s` is the source. Take the third archer in the picture. His eye on our left runs from 243.23 to 173.32 in the front view. The [machine gunner who supplied that eye](../../studio/fit/casting.mjs) goes from 238 to 159.9. A quarter of the way along, the archer's 225.75 maps to the gunner's 218.48. Keeping the sign of the span makes this work on both sides.

The more interesting question is how far up to go. There are seven measured points between the corners on each lid. A smooth curve through them gives an upper edge and a lower edge. Between those edges we keep the fraction of the opening. Above the upper lid we measure towards the brow. Below the lower one we keep the distance in centimetres. A wide eye can have a narrow fold.

The [mouth uses a different rule](../../studio/fit/transfer.mjs). Start at the line where the lips meet. Work out which side you're on, then scale by the thickness of that lip at that point. The archer's mouth came from the rocket gunner. His moustache is in the way. So we keep the shape and borrow the skin detail from the machine gunner again. The archer gets to keep his own moustache.

The renderer wraps the skin round a curved head. So we find the right row on the other skull, use its width at that height and turn the distance across the face back into an angle. Sample between the nearest four points. Blend the two numbers first. Then the [texture builder](../../studio/stage.js) compares each point with the points above, below, left and right to get the little changes in surface direction that catch the light.

My agent ran the [coordinate test](../../studio/tests/transfer.mjs) two ways. How far would we miss a known landmark by reading the same place in both maps? Then how far would we miss after doing the work above?

| Distance at the 95th percentile | Same place in both maps | Matched feature |
| --- | ---: | ---: |
| Eyelids | 5.39 mm | Under 0.01 mm |
| Line between the lips | 6.71 mm | Under 0.01 mm |

A small warning about that last column. We gave the curves those very landmarks. We're testing the round trip through the maths. The skin map itself has about two samples per millimetre. You can't claim to have measured a pore to a hundredth of a millimetre with it.

## A test the squad leader failed

One of the marksmen had a little dark crescent on his cheek. My agent switched off the front of the skin map. The crescent stayed. Switching off the small patch for the side of the nose made it disappear.

Narrowing that patch seemed to fix the marksman. Then the fourth squad leader turned his head.

![The fourth squad leader at the same angle. Orange shows where the side of the nose contributes to the material, first on the cheek and then on the nose](nose-sampling.jpg)

*Orange shows where the renderer is using the side view of the nose. You can draw this picture with no portrait files at all.*

The pose code had already moved the vertices. The shader, the little program that colours the surface, still had the coordinates of the nose on a head at rest. On this pose a piece of cheek was standing exactly where the shader expected a nose.

The fix was to run the movement backwards for the lookup. Take the [head bone's transform](../../studio/stage.js), invert it and send it to the [vertex shader](../../studio/finish.mjs) as `studioToHead`.

```glsl
vObj = (studioToHead * vec4(position, 1.)).xyz;
studioSlope = abs((mat3(studioToHead) * normal).x);
```

The first line undoes both rotation and translation for the point. The second undoes only the rotation for the direction the skin faces, then takes the size of its sideways component. That's how we decide how much of the side view to use. The shader still draws the original posed point.

This also explains why looking at an isolated head could give such a reassuring answer. It was already sitting in the right coordinates.

Later, on the second rifleman and the third radio operator, we saw what looked like the same mistake. A dark line just below each nostril. Both men got their noses from the rocket gunner. This time switching off the side view did absolutely nothing. Switching off the front cleared the line.

The front picture had brought its own shadow. The sculpt could already cast that shadow. We let the wearer's own grain show through under each wing of the nose, fading back to the measured detail towards the centre and out onto the cheek. To test the boundary we fed the code a ridiculous solid band of colour and contrast. Then we checked where it got through.

**If a detail looks wrong, draw where the program thinks it belongs.**

## Steal this

1. Freeze the camera and switch materials on a single actor. Try A, B, then A again. Read the texture back from the graphics card. We reused two slots for 80 people. The third read should match the first.
2. Count the pictures you expect to stay the same. In each build the first twenty wearers supplied 240 of those. Clay, game close-up and the original kit supplied another 180. The other 540 views changed.
3. Hide only skin. Some of our glasses and cloth share the face mesh. Keep those and the shadows visible. In 320 dressed views per build, every remaining pixel matched. That test would have happily passed the man with the extra nostril.
4. Turn the person sideways. The fourth legionary had acquired somebody else's sideburn. From the front it was very discreet. (He keeps his head shaved.) We eased back to his own grain above the ear.

## Try it

From a [source checkout](../../studio/README.md#build-the-two-viewers) with Node and Chrome, leave the optional material and reference settings unset.

```sh
npm ci --ignore-scripts
npm run studio:build
node studio/tests/transfer.mjs
node studio/review/skin.mjs
```

Open `Fieldbook.html`. Select the squad leader. Press **H** to uncover his head, **V** to change wearer and **D** to switch finishes. Drag to turn him. The figures for this post are in `out/skin-study/`. The [shader test](../../studio/tests/frame.mjs) also reads the matrix that reached WebGL and checks the points against the original sculpt in four poses.

## What's next

I can hand you the code and you can make those pictures. That's the part of the open-source question I wanted to answer today.

How quickly can you pick the same person out again with a helmet on and half the face in shadow? The numbers above have very little to say about that. I'd start there.

Thanks for reading.

Karmi
