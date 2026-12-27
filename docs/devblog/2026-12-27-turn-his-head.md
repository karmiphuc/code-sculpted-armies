# Turn his head a little

*Karmi’s devblog, 27 December 2026*

Hello, friends. Breakfast today was a sous vide egg with rice and cabbage soup, some mango and a nice kopi.

How am I feeling about the soldiers? Relieved we finally have a human-looking checkpoint.

Here’s what I told my agent a little earlier.

> Funny to see still 1 male face being reused hahahaha.

## Short version

- I could recognise the same fellow through a surprising amount of armour.
- We gave each head a person to follow, with a front and a side view.
- The side view got much closer. One of our other checks got worse. I’m keeping both results.

## He has quite a wardrobe

I asked for more detail on the troops. Their armour, the equipment each man carries, the weapons and the faces. I gave my agent a long list of games to look at, from Bannerlord and For Honor to Chivalry 2, Battle Brothers and The Witcher.

You can spend a lot of time here. There’s a little pin holding the head of an axe. There’s a cord on the radio. Turn a shield round and you can see how the hand holds it.

Then take the helmets off.

![Eight pairs of earlier and refitted troop portraits. Each pair keeps the same role and seed. The rifleman and samurai are in the top row.](early-and-refit.jpg)

*Read each little pair from left to right. The left side is an early attempt in this study. The right side is the refit. Look at the first face in each pair before looking at the second.*

My agent could give me different men by changing a number called a seed. That’s useful. Give it the same number tomorrow and you can get the same man back to mend his collar.

I asked for twenty random faces. I still thought they looked bad and too much alike. (At least we could get him back tomorrow.)

So I asked my agent to spend time on the hardest part. Just the faces.

## Give him somebody to look like

I asked Astra to generate people we might meet in these different periods. We ended up with 26 fictional adults, each seen from the front and the side. These portraits were generated for the exercise. Nobody is making a historical claim about the poor man’s haircut.

Here’s the iron monk.

![The generated front view, the sculpt from the front, bare clay at a turn, the sculpt in profile and the generated side view of the iron monk.](iron-monk.jpg)

*The outside two pictures are the studies. The three in the middle are the same 3D head.*

Look at the bag under his eye. From the front you can mark where it starts, how far it goes across his cheek and which side hangs lower. You can paint a dark line there very quickly.

Turn him sideways and that line has a problem. How far does the cheek come forward under it? Where does the lower lid sit against the eye?

My agent [measured the head in slices](https://github.com/karmiphuc/code-sculpted-armies/blob/e09a01af73324b61b5e419e29a0808e1ede3c98d/studio/fit/section.mjs#L51-L100). At the height of the eyes, for example, the front gives a width. The side gives the distance from the back of the skull to the face. Join the slices and you have somewhere to start cutting the sockets. The lid still has to follow the curve of an eyeball. You can see it best in the middle picture, when the skin colour and the eyebrows go away.

There’s a nice detail in the [code for the eyes](https://github.com/karmiphuc/code-sculpted-armies/blob/e09a01af73324b61b5e419e29a0808e1ede3c98d/studio/sculpt/life.js#L430-L469). The curve is tighter over the iris than over the white of the eye. And the [inside edge of the lid](https://github.com/karmiphuc/code-sculpted-armies/blob/e09a01af73324b61b5e419e29a0808e1ede3c98d/studio/sculpt/head.js#L474-L496) shares a rim with the eye. Turn him far enough to see along that edge. There’s nowhere for a little strip of daylight to get in.

## The nose was telling on us

Try following the outline from the forehead down to the tip of the nose. See where the bridge starts on the halberdier at the top left. Now look at the falconer beside him.

![Eight paired side views show the change of slope from brow to nose. Each generated study sits to the left of its fitted mesh.](brow-and-nose.jpg)

The side view gave my agent a fairly simple way to check the work. Draw a horizontal line across the picture. Mark where the background ends and the face starts. Do the same with the bare 3D head, using the same camera. Measure the gap. Move down a row and repeat.

The [profile check](https://github.com/karmiphuc/code-sculpted-armies/blob/e09a01af73324b61b5e419e29a0808e1ede3c98d/studio/tests/profile.mjs#L49-L84) gives a little more weight to big misses by squaring the gaps before averaging them, then taking the square root. Across the exposed outlines that error went from 2.25 mm at our first human-looking checkpoint to 1.14 mm after another pass. Those are millimetres on the model. We used the same pictures to fit and check it.

Now for the bit that would be quite easy to leave out.

When my agent asked a simple picture comparison to match a bare clay face with its own front study, it got the first choice right for **22 of 26** at the first checkpoint. After the changes it got **18 of 26**. Moving the light changed the result again. [Here are the results side by side](https://github.com/karmiphuc/code-sculpted-armies/blob/e09a01af73324b61b5e419e29a0808e1ede3c98d/studio/README.md#reading-the-checkpoint).

The finished portraits in these pictures also borrow fine variations in skin colour and contrast from the studies. That gives the picture comparison an extra clue. The [public viewer](https://github.com/karmiphuc/code-sculpted-armies/blob/e09a01af73324b61b5e419e29a0808e1ede3c98d/studio/README.md) makes its own skin detail instead. You can see the same shapes there, with a slightly different finish.

## One more angle, for a reason

[Epic’s guide to fitting a MetaHuman from a mesh](https://dev.epicgames.com/documentation/en-us/metahuman/from-mesh) gives a very particular use for an extra view. Start with the front. If a feature such as an ear or a nostril fits poorly, add a view that can show the missing detail. Epic makes the tool. We built these heads in JavaScript, but that little piece of advice is useful here too.

**Before adding a detail, turn the head until you can see the shape that would make it.**

## Steal this

1. Keep the same wearer and camera while you make a change.
2. Mark one place you can point to, such as the turn from brow to nose.
3. Take off the hair and colour. Look at the shape from the side and at a turn.
4. Move the light. Put the helmet back on. Keep the picture where the fit still bothers you.

## Back to the wardrobe

Some of the equipment needs fitting again. A strap used to go round a different jaw. I’d like to keep this checkpoint so we can come back to the very same man when we do that work.

This time I actually want him back. :)

Take care,

Karmi
