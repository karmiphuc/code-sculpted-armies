# Crownvale on film

This folder films Crownvale's own soldiers, towns and battle rules through a cinema camera. It places the camera among the men at golden hour, plays the battle, and saves it frame by frame as video.

The kit in `skills/` is never changed. Each run makes a temporary copy of it under `out/trailer`, adapts that copy for filming, and removes it when the run ends.

Two films are defined here:

- **The game trailer**, in `shots.json`, follows an attack on a castle from the first approach to the last charge.
- **Winged Hussars, Vienna 1683**, in `battlefilm.py`, tells the story of the siege and the relief of Vienna in 28 shots, cut to the beats of a song.

The Vienna film is shot inside one continuous battle. The same battle can also be opened as a page in the browser, to watch it from any place or to command the hussars. [The battle of Vienna](#the-battle-of-vienna) explains how.

The finished videos and the song are not part of this repository.

## Getting started

You need Node 20 or newer, Python 3, Chrome and ffmpeg. `sound.py` also needs the Python package `numpy`, and `check.py` needs `pillow`. If Chrome is not found by itself, set `CHROME_PATH` to its program file.

Run all commands from the top folder of the repository. Install the one dependency first, then take a few still pictures to see that everything works:

```
npm install
node trailer/shoot.mjs still board shots=ride,clash
```

The word after `still` is a name of your choice for this take. The pictures appear in `out/trailer/board`.

When the stills look right, film the shots and join them:

```
node trailer/shoot.mjs film take1 w=1920
node trailer/cut.mjs take1 size=1920:816
```

The first command films every shot at 24 frames a second. Add `shots=ride,clash` to film only some of them. The second command joins the shots, lays the title over the last one, and writes `out/trailer/take1/trailer.mp4`.

Filming is slow. Without a graphics card, a shot of a few seconds at 1280 pixels took between 5 and 13 minutes, so a whole film takes hours.

## How the pieces fit together

| File | Purpose |
|---|---|
| `shoot.mjs` | Sets the stage for each shot, plays the battle and saves the pictures. |
| `film.js` | Provides the lens and the light: soft focus, motion blur, glow, haze, colour and grain. |
| `moves.js` | Leads each man along the path of his unit, so that nobody slides, jumps or turns on the spot. |
| `shots.json` | Describes the shots of the game trailer. |
| `battle.js` | Plays the battle of Vienna: who stands where, who is given which order, who loses heart and who falls. |
| `battle-check.mjs` | Plays that battle without pictures and checks that it stays believable. |
| `battle-view.js` | Shows the battle with the soldiers of the game. |
| `battlefilm.py` | Places the cameras of the Vienna film inside the battle and writes them to `battle.json`. |
| `live.js` | Turns the battle into a page with a free camera, a map and orders for the hussars. |
| `vienna.py` | Describes the older version of the Vienna film, staged shot by shot, and holds the places both versions use. |
| `vienna.js` | Provides the costumes and props for Vienna, such as the hussars' wings, the war horn and the tents. |
| `terrain.py` | Fetches the true heights around Vienna and the photographs of the ground. |
| `land.js` | Builds the land of the Vienna film: hills, meadow, vineyards and woods. |
| `endcard.py` | Draws the last frame, which thanks three.js. |
| `sound.py` | Creates cannon, muskets, hooves, steel and the horn, and mixes them under a song. |
| `cut.mjs` | Joins the filmed shots, adds the title and lays the sound underneath. |
| `check.py` | Reports men who slide, jump, spin or stand inside each other. |

`title.png` and the `card` pictures hold the title and the captions of the game trailer. They are set in the typeface Cinzel.

## Describing a shot

A shot is one entry in the shot list. It says who stands where, where the camera is, and how the light falls. The settings under `look` at the top of the list apply to all shots, and each shot can override them.

### Places and the camera

Places are given as `[right, down]` in tiles, measured from the middle of the field as the player sees it. The camera adds a height as a third number. `eye` is the position of the camera and `to` is the point it looks at. With `eye2` and `to2`, the camera travels to a second position during the shot.

`secs` is the length of the shot and `pre` the seconds of battle played before the camera starts. `slow: 0.5` plays the shot at half speed. `follow` ties the camera to a unit, `shake` makes it tremble as if carried on horseback, and `jolt` shakes it once, as an explosion would.

In `look`, `sun` is the direction of the sun, with 0 behind the army, and `up` is its height in degrees. `fov` is the angle of the lens. `rush` lowers the lances and blurs the picture for a charge.

`like` copies another shot, so that a second camera angle needs only the lines that differ.

### Soldiers

`men` is a list of units. Each one has a `realm`, a `kind`, a number of `files` and `ranks`, a place `at` and a direction `turn`. Zero degrees faces the camera of the game.

There are three ways to move a unit, and they suit different scenes:

1. **Marching.** `speed` moves a unit straight ahead, in tiles a second. A horse walks below 1.35, trots up to 2.65 and gallops from about 3.4. While filming, the script compares the legs with the ground and refuses the shot if they drift more than 3 cm in a frame.
2. **Fighting by the rules of the game.** With `rules: 1`, a unit attacks the unit named in `hits`. It can also `storm` a building, `post` itself on a wall, `wait` for some seconds, or `go` to a place.
3. **Following a path.** `path` is a list of `[second, right, down]`. The unit moves along it and keeps its ranks, while the game decides only the blows and shots. The Vienna film works this way.

Older shots use a few more staged movements. `keep` holds men near their place in the ranks, `charge` rides down the units it names, `glide` keeps a unit moving while it shoots, and `pour` sends a unit through a gap and lets it spread out behind.

### Buildings and events

`town` places houses, `walls` builds a stretch of wall with its gates, and `fort` places single buildings that can carry a `tag`. `square: 1` lines the shot up with the squares of the map, which walls need. `clear` removes trees from a strip of land.

`cues` are events at a given second. `fall` brings down the building with that tag, `rush` sends a unit at the nearest enemy, and `loose` makes a group of archers hold its arrows and release them together. `blaze` lets damaged buildings burn for a while before the shot begins.

### Other kinds of picture

`game` shows the real game with its own screen, in one of its ready-made battles. `card` shows a line of text on black. Both appear in the game trailer.

## The Vienna film

The film is written in `battlefilm.py`. After every change, run the script again, because the other tools read the `battle.json` it writes. You supply the song yourself.

```
python3 trailer/terrain.py
python3 trailer/battlefilm.py
node trailer/shoot.mjs film vienna w=1920 book=battle.json
python3 trailer/sound.py trailer/battle.json SONG.mp3 out/trailer/vienna.wav
node trailer/cut.mjs vienna book=battle.json sound=out/trailer/vienna.wav size=1920:816 name=title-three.png title=1.96 rise=.3 end=.35 dim=.45
```

The song belongs to its owners. Showing the film in public needs their permission.

The first version of the film staged every shot by itself. The armies therefore changed in number and place from one shot to the next. That version is still in `vienna.py`, and the sections on leading units and on deciding who falls describe how it works. In the present version the battle decides both.

### Cameras inside the battle

Each line in `battlefilm.py` names a shot, the beat of the song on which it begins, and the second of the battle at that moment. The script stops with an error if a shot would show an earlier moment than the one before it. A shot without a second continues where the last one ended, so film and battle run at the same speed.

### Cutting to the music

The cut list names each shot and the beat on which it begins. In `battle.json`, `cut` holds the order and `use` the seconds kept from each shot. `before` is the quiet time ahead of the song, `rise` the time in which the song swells to full strength, and `heard` the list of sounds laid under it. A different song needs its own beat length and cut list.

### Leading the units

A unit on a path can be given a character. `holds` keeps defenders on their ground, so they strike at whoever comes and never take a step. `pokes` makes riders come up, strike and race away again. `skein` lets the sides of a unit trail behind its middle, like geese in flight. `faces` turns men who stand still, and `level` keeps pikes lowered on the march.

`mix` replaces a share of a unit with other soldiers. In the film it adds allied knights and riders with sabres to the hussars. `elite: 2` gives a unit the highest rank of the game, `hp` sets how much it can take, and `top` limits its speed.

`cheer` and `horn` are given as `[from, to]` in seconds. The first raises the weapons, the second lifts the war horn to the lips.

### Deciding who falls

`ram` lists the units that riders can knock down, and `reach` is the distance in tiles at which they hit. Units that are not in the list stand unharmed in the middle of a charge, so the list has to be complete.

`doom` is a list of `[from, to, share]` and lets that share of a unit fall between two seconds. It is meant for musket fire and for men who should already lie on the ground, not for hand-to-hand combat, where every fall should have a visible cause.

### The true land

The battlefield lies in the real landscape around Vienna. The axis of the film, from the crest of the hill to the city, is the line from the Kahlenberg to St Stephen's Cathedral, and one tile stands for about 38 metres of land. `terrain.py` reads the heights from open elevation data and writes two small pictures: `terrain.png` holds the hills around the field, and `skyline.png` holds the outline of the mountains farther away, including the Alps.

Two liberties are taken. The hills stand a third higher than in truth and the distant skyline about three times higher, because a wide lens flattens them. The slope on which the armies fight also keeps the shape it was staged on, so that nobody hangs in the air. Only the heights are real: the roads, houses and river banks of today are not shown.

The rules for the ground cover come from the skill `living-terrain` in the repository [webgamedev-bootstrap](https://github.com/karmiphuc/webgamedev-bootstrap). Water decides where the land is green: the script lets rain run down the true heights, so hollows are lush and dry backs turn to straw. The ground and every blade of grass ask one function for their colour, which hides the place where the last blade stands. No blade is drawn thinner than a dot of the picture, because it would glitter.

`terrain` in the shot list switches this land on. The game trailer does not use it and keeps the land of the game.

### The battlefield

`land: "grand"` uses the widest map of the game. `hill` raises the ground behind the camp, and the living, the fallen, the smoke and the dust all rest on the slope.

`guns` sets how far hand guns reach and `battery` how far cannon reach. Musketeers posted on a wall choose their own targets and keep firing for as long as the shot sets `guns`.

Among the cues, `blow` sets off a mine under the walls with that tag. Adding `hush` shows the damage without the explosion. `burst` lets a cannonball strike at a place.

Some realms of the game stand in for others in this film. `noflag` lists the realms whose own banners must therefore not appear. `against` names the realm that all the others fight, and `dress` the file with the costumes.

## The battle of Vienna

`battle.js` plays the whole battle, about two and a half minutes long, with 1,981 men. It knows nothing about pictures and also runs in Node. The same `seed` always gives the same battle.

### What happens

| Second | Event |
|---|---|
| 0 | Six bombards fire at the wall in turn. The relief is on its way to the hill. |
| 19 | The besiegers see the relief. Four hundred mounted Janissaries ride up against it. |
| 30 | A mine opens the wall, and the storm begins. |
| 76 | The hussars and the allied knights ride up the back of the hill. |
| 98 | They come over the crest at a trot. |
| 100 | The horn is blown, and the trot becomes a gallop. The lances come down. |
| 121 | The besiegers run, and Vienna is saved. |

Only the opening follows the clock. After that, orders and events depend on what has happened.

### Fear

Every man has a nerve of his own, and fear works against it. He hears the hooves before he sees the riders, he sees comrades fall, and he sees others run. First he wavers, then he turns and flees. Tired men break sooner than rested ones, and the picked defenders in the breach hold longest. For this reason the horsemen on the hill break first, then the camp, and last the army before the city.

### Checking it

```
node trailer/battle-check.mjs seeds=1 until=140
```

This plays the battle in about 15 seconds. It confirms that nobody appears, vanishes, jumps, stands inside the wall or rises from the dead, that fear spreads in the right order, and that Vienna is saved. The film uses seed 1683. With some other seeds slightly fewer than half of the defenders in the breach survive, which the check reports as a fault.

### The battle as a page

```
node trailer/shoot.mjs page demo book=battle.json shots=battle
```

This writes `out/trailer/demo/battle.html`, a single file of about 12 MB that needs no server and no internet connection. It offers two ways to take part:

- **Watch.** The battle plays by itself. Drag to look around, use W, A, S and D to fly, Q and E to change height, and Shift to go faster. Buttons lead to six places, and a slider leads to any second of the battle. Going back loads the page again, because the battle has to be played anew up to that point. The world is built only after the choice on the start screen, so that the page opens at once.
- **Command the hussars.** Choose banners and an order, then click on the map or on the ground. The hussars can be commanded after 72 seconds, when they are near the crest. If they charge at once, the Janissaries are still rested and cost them dearly. If they wait too long, the defenders tire and Vienna falls. In the tests a charge at second 145 still saved the city, and one at second 160 came too late.

The page aims at sixty pictures a second and works differently from the film for that reason. It leaves out the depth of field and the motion blur. It draws only the trees in view, in three levels of detail. The army is parted into three groups that take turns in getting new poses, and in every picture the graphics card blends each man between his last two, with his horse and his flag. A soldier is made of five or six pieces, and every piece needs an order of its own to be drawn. Distant soldiers are therefore joined into one piece each, which cuts these orders to about a tenth. The battle and the grass are worked out in small slices between the pictures.

The page begins with every dot of the screen, up to the number that a screen of 2560 x 1440 has. If the pictures come too slowly, it tries fewer dots, but never less than four fifths of them. If that does not make it at least 7 % faster, the dots were not the trouble, and they all come back. A player looks down on the meadow, which the film never does. The ground therefore takes the light of the grass that stands on it, because bright blades on dark earth look like coarse grain from above. The small lines at the top left show the pictures a second, the longest wait for a picture, the time that the processor and the graphics card need, and the sharpness in use. Adding `&quality=1` to the address fixes the sharpness at its highest.

## Before a film is finished

These habits come from mistakes made on the Vienna film, and they save far more time than they cost.

**Agree on the story before filming.** Draw each scene as a simple wireframe that shows who stands where, how far apart the armies are, and who knows what. A wrong idea is changed in minutes on a sketch and in hours on film.

**Begin with the music.** Place the scenes on the beats of the song first, and then stage each scene to fit its time.

**Test the battle without the camera.** `node trailer/shoot.mjs check test1 shots=clash` plays a shot quickly and records how everyone moves. `python3 trailer/check.py out/trailer/test1` then lists men who slide, jump or stand inside each other.

**Look at every scene in motion.** One good picture proves little. Men who float, slip between the riders or survive a charge untouched only show in a row of consecutive frames.

**Look again after a repair.** Film the scene once more and check the same spot before calling it fixed.

**Treat a reference film as a mood.** It shows a feeling to aim for. It is neither a historical source nor a plan to copy.

## Known limitations

Banners and cloth show jagged edges close to the lens. Only the movement of the camera is blurred, not that of arms and horses. In low sun, the grain of painted shields appears as stripes.

The Vienna film is not an accurate picture of 1683. The city has the tall medieval walls of the game instead of low bastions, and its defenders wear the Spanish dress of the game.

In these films the realm of Skeld sails under a longship instead of the rune it carries in the game. Seen from far away, that rune on red could be mistaken for a symbol it has nothing to do with.

The scripts adapt their copy of the kit by replacing exact lines of its code. If one of those lines changes in the kit, filming stops with a message that names the file, and the replacement in `shoot.mjs` has to be updated.

The land of the Vienna film was built for filming. Without a graphics card a single picture takes several seconds, and the page of the battle is then far too slow to play.

## Credits

The film look in `film.js` is adapted from [threejs-cinematic-skill-for-agents](https://github.com/michaelheina/threejs-cinematic-skill-for-agents) by Michael Heina. It is used under the MIT licence, which is included as `LICENSE-cinematic-skill`. The typeface Cinzel is published under the SIL Open Font License.

The heights come from [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) by Mapzen, which combine several open sources. For Austria the source is the digital terrain model of [data.gv.at](https://www.data.gv.at/). The photographs of the ground are published by [Poly Haven](https://polyhaven.com/) under CC0. The mark on the end frame belongs to [three.js](https://threejs.org/).
